/*
 * The band under the hero on assemblyof.faith follows the church's Facebook
 * page. This worker is the part that watches the page.
 *
 * A schedule wakes it, it reads the page's recent posts through the Graph API,
 * picks the one the band should carry, and writes it to KV. The website reads
 * that one small JSON document. Nothing on the website talks to Facebook, so a
 * visitor is never handed to Meta just for loading the homepage, and a Graph
 * outage cannot take the band down: the last good answer stays in KV.
 */

const CAMPAIGN_KEY = 'campaign:current';

/* The caption the church writes looks like
 *     "Let's end the year in prayer." - Pastor Paul Bachew
 * so the quotation and the person who said it come apart cleanly. Anything
 * that does not match is used whole, with nobody named, rather than guessed at.
 */
const ATTRIBUTED = /^\s*[“"']([\s\S]+?)[”"']\s*[-–—]\s*(.{2,60}?)\s*$/;

function splitCaption(message) {
  const m = ATTRIBUTED.exec(message);
  if (m) return { text: '“' + m[1].trim() + '”', by: m[2].trim() };
  return { text: message.trim(), by: null };
}

function corsHeaders(request, env) {
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  const origin = request.headers.get('Origin');
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Vary': 'Origin' };
  if (origin && allowed.includes(origin)) headers['Access-Control-Allow-Origin'] = origin;
  return headers;
}

async function graph(env, path, params) {
  const version = env.GRAPH_VERSION || 'v27.0';
  const url = new URL('https://graph.facebook.com/' + version + '/' + path);
  for (const [k, v] of Object.entries(params || {})) url.searchParams.set(k, v);
  const res = await fetch(url, {
    // The token travels in the header, not the query string, so it stays out
    // of any log or error message that happens to repeat the URL back.
    headers: { Authorization: 'Bearer ' + env.FB_PAGE_TOKEN },
    signal: AbortSignal.timeout(10000),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body || body.error) {
    const err = body && body.error;
    throw new Error('Graph ' + res.status + ': ' + (err ? err.type + ' ' + err.code + ' ' + err.message : 'unreadable reply'));
  }
  return body;
}

/* The Graph API has no notion of the Featured strip on a page, so the worker
 * cannot simply read whatever is featured there. Two rules stand in for it,
 * in order: a post carrying the marker tag wins, and failing that the newest
 * post with words in it does. Set CAMPAIGN_TAG and the church decides which
 * post the website carries by typing the tag; leave it empty and the website
 * simply follows the latest post.
 */
function choose(posts, tag) {
  const usable = posts.filter(p => p.is_published !== false && (p.message || '').trim());
  if (tag) {
    const marked = usable.find(p => p.message.toLowerCase().includes(tag.toLowerCase()));
    if (marked) return marked;
  }
  return usable[0] || null;
}

async function resolvePageId(env) {
  if (env.FB_PAGE_ID) return env.FB_PAGE_ID;
  const page = await graph(env, encodeURIComponent(env.FB_PAGE), { fields: 'id' });
  return page.id;
}

async function refresh(env) {
  const pageId = await resolvePageId(env);
  const feed = await graph(env, pageId + '/feed', {
    fields: 'id,message,created_time,permalink_url,is_published',
    limit: '25',
  });
  const post = choose(feed.data || [], env.CAMPAIGN_TAG);
  if (!post) throw new Error('No published post with a caption in the last 25');

  const tag = (env.CAMPAIGN_TAG || '').trim();
  const caption = tag
    // The marker is an instruction to the worker, not words for the website
    ? post.message.replace(new RegExp(tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'ig'), '').trim()
    : post.message;

  const { text, by } = splitCaption(caption);
  const campaign = {
    text,
    by,
    date: post.created_time,
    link: post.permalink_url,
    postId: post.id,
    fetchedAt: new Date().toISOString(),
  };
  await env.CAMPAIGN.put(CAMPAIGN_KEY, JSON.stringify(campaign));
  return campaign;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = corsHeaders(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: { ...headers, 'Access-Control-Allow-Methods': 'GET, OPTIONS', 'Access-Control-Max-Age': '86400' },
      });
    }

    if (url.pathname === '/campaign' && request.method === 'GET') {
      const stored = await env.CAMPAIGN.get(CAMPAIGN_KEY);
      if (!stored) {
        // The website ships with the right words already, so saying "nothing
        // here" is a complete answer: it simply keeps what it was given.
        return new Response(JSON.stringify({ campaign: null }), { status: 404, headers });
      }
      return new Response(stored, {
        headers: { ...headers, 'Cache-Control': 'public, max-age=300, stale-while-revalidate=86400' },
      });
    }

    // A way to pull the page in now rather than at the next tick of the clock
    if (url.pathname === '/refresh' && request.method === 'POST') {
      if (!env.REFRESH_SECRET || request.headers.get('X-Refresh-Secret') !== env.REFRESH_SECRET) {
        return new Response(JSON.stringify({ error: 'unauthorised' }), { status: 401, headers });
      }
      try {
        return new Response(JSON.stringify({ ok: true, campaign: await refresh(env) }), { headers });
      } catch (err) {
        return new Response(JSON.stringify({ ok: false, error: String(err.message || err) }), { status: 502, headers });
      }
    }

    return new Response(JSON.stringify({ error: 'not found' }), { status: 404, headers });
  },

  async scheduled(event, env, ctx) {
    // A failure here is deliberately quiet. The previous answer stays in KV and
    // the website keeps showing it, which is better than an empty band.
    ctx.waitUntil(refresh(env).catch(err => console.error('refresh failed:', err.message)));
  },
};

// Exported so test.mjs can reach them; the worker itself uses them directly.
export { splitCaption, choose };
