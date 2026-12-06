/* node worker/test.mjs — no network, no Cloudflare, just the logic. */
import worker, { splitCaption, choose } from './src/index.js';

let failures = 0;
const is = (got, want, what) => {
  const a = JSON.stringify(got), b = JSON.stringify(want);
  if (a !== b) { failures++; console.log('FAIL ' + what + '\n  got  ' + a + '\n  want ' + b); }
  else console.log('ok   ' + what);
};

// --- the caption the church actually writes -------------------------------
is(splitCaption('"Let’s end the year in prayer." - Pastor Paul Bachew'),
   { text: '“Let’s end the year in prayer.”', by: 'Pastor Paul Bachew' },
   'straight quotes and a hyphen come apart');
is(splitCaption('“Let’s end the year in prayer.” — Pastor Paul Bachew'),
   { text: '“Let’s end the year in prayer.”', by: 'Pastor Paul Bachew' },
   'curly quotes and an em dash come apart');
is(splitCaption('Service is at 8:30 on Sunday'),
   { text: 'Service is at 8:30 on Sunday', by: null },
   'an ordinary caption is used whole, nobody invented');
is(splitCaption('"A quote" - ' + 'x'.repeat(80)).by, null,
   'an absurdly long name is not treated as a name');

// --- choosing which post the website carries ------------------------------
const posts = [
  { id: '3', message: 'Newest, no tag', is_published: true },
  { id: '2', message: 'Tagged one #onsite', is_published: true },
  { id: '1', message: 'Older', is_published: true },
];
is(choose(posts, '').id, '3', 'no tag: the newest post wins');
is(choose(posts, '#onsite').id, '2', 'with a tag: the tagged post wins');
is(choose(posts, '#missing').id, '3', 'tag set but unused: falls back to newest');
is(choose([{ id: 'u', message: 'hi', is_published: false }, posts[2]], '').id, '1',
   'an unpublished post is skipped');
is(choose([{ id: 'e', message: '   ', is_published: true }, posts[2]], '').id, '1',
   'a post with no words is skipped');
is(choose([], ''), null, 'nothing usable gives nothing');

// --- the HTTP surface ------------------------------------------------------
const store = new Map();
const env = {
  CAMPAIGN: { get: k => store.get(k) ?? null, put: async (k, v) => void store.set(k, v) },
  ALLOWED_ORIGINS: 'https://assemblyof.faith',
  REFRESH_SECRET: 's3cret',
};
const call = (path, init = {}) => worker.fetch(new Request('https://w.dev' + path, init), env);

let r = await call('/campaign');
is(r.status, 404, 'empty KV answers 404, so the page keeps its own words');

store.set('campaign:current', '{"text":"hi"}');
r = await call('/campaign');
is([r.status, (await r.json()).text], [200, 'hi'], 'stored campaign is served');
is(r.headers.get('Access-Control-Allow-Origin'), null, 'no Origin, no CORS header');

r = await call('/campaign', { headers: { Origin: 'https://assemblyof.faith' } });
is(r.headers.get('Access-Control-Allow-Origin'), 'https://assemblyof.faith', 'the site is allowed');
r = await call('/campaign', { headers: { Origin: 'https://not-the-church.example' } });
is(r.headers.get('Access-Control-Allow-Origin'), null, 'anybody else is not');
is(r.headers.get('Vary'), 'Origin', 'the answer varies by Origin, so caches stay honest');

is((await call('/refresh', { method: 'POST' })).status, 401, 'refresh needs the secret');
is((await call('/refresh', { method: 'POST', headers: { 'X-Refresh-Secret': 'wrong' } })).status, 401,
   'the wrong secret is refused');
is((await call('/refresh', { method: 'GET' })).status, 404, 'refresh is POST only');
is((await call('/nope')).status, 404, 'anything else is 404');
is((await call('/campaign', { method: 'OPTIONS' })).status, 200, 'preflight answers');

console.log(failures ? '\n' + failures + ' FAILED' : '\nall good');
process.exit(failures ? 1 : 0);
