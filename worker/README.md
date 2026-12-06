# The band that follows Facebook

The first band under the hero on [assemblyof.faith](https://assemblyof.faith/)
carries whatever the church is saying this month. This worker is the part that
watches the Facebook page so the band does not have to be edited by hand.

```
Facebook page --(Graph API, every 30 min)--> worker --> KV --> /campaign --> the website
```

Two things the design is deliberate about:

- **The website never talks to Facebook.** It reads one small JSON document
  from this worker. Nobody loading the homepage is handed to Meta.
- **The website is already correct without it.** The band ships with the real
  wording in the HTML. The worker only moves it on. If the worker is down, the
  token has died, or Graph is having a bad day, the band keeps the last thing
  it was given — it never empties, and it never shows a spinner.

## What it cannot do

The Graph API has **no field for the Featured strip** on a page. There is no
`is_pinned`, and nothing that says "this is the one we featured". So the worker
cannot read what is featured; it has to be told which post matters. Two rules
stand in, in order:

1. If `CAMPAIGN_TAG` is set, the newest post whose caption contains that tag
   wins. The tag is stripped before the words reach the website, so a caption
   of `"Let's end the year in prayer." - Pastor Paul Bachew #onsite` shows
   without the `#onsite`.
2. Otherwise, the newest published post that has a caption.

Rule 1 is worth the small discipline: typing one tag decides what the website
carries, and an ordinary post cannot take the top of the homepage by accident.

The worker also reads the caption's shape. `"Some words." - A Name` comes apart
into the quotation and the person. Anything else is shown whole, with nobody
named, rather than guessed at.

## Setting it up

### 1. On Meta's side — this part is yours, it needs the church's account

1. Create an app at [developers.facebook.com](https://developers.facebook.com/apps/)
   — type **Business**.
2. Get a **Page access token** for `faithassemblyintl` with the
   **`pages_read_engagement`** permission. Two routes:
   - **A system user** (Business settings → Users → System users). Assign the
     app and the page as assets, then generate a token with
     `pages_read_engagement`. Meta offers **Never** as the expiry, which is
     what you want: nothing to renew.
   - **A long-lived user token**, then the page token derived from it. These
     come back with `expires_at: 0`, but they stop working if the person who
     granted it loses access to the page. The system user is the steadier one.
3. Check what you got:
   `https://graph.facebook.com/debug_token?input_token=<token>&access_token=<token>`
   — you want `"expires_at": 0` and `"is_valid": true`.

One thing to confirm while you are in there: whether Meta asks for App Review
for `pages_read_engagement` on this app. Reading a page you administer with a
token you hold normally works without it, but the requirement has moved before,
and the error you would get (`#10`) says so plainly.

### 2. On Cloudflare's side — I can do this part once the token exists

```
cd worker
npx wrangler kv namespace create CAMPAIGN     # paste the id into wrangler.jsonc
npx wrangler secret put FB_PAGE_TOKEN         # the token from step 1
npx wrangler secret put REFRESH_SECRET        # any long random string
npx wrangler deploy
npx wrangler tail                             # watch the first scheduled run
```

Force a run rather than waiting for the clock:

```
curl -X POST https://<worker>/refresh -H "X-Refresh-Secret: <REFRESH_SECRET>"
```

### 3. Giving the worker a hostname

`assemblyof.faith` is served straight from GitHub Pages and its DNS record is
**not proxied**, so a route on `assemblyof.faith/*` would never fire. Don't
change that record — give the worker its own name instead:

> Workers → `assemblyof-faith-campaign` → Settings → Domains & Routes →
> **Custom Domain** → `api.assemblyof.faith`

That creates a proxied record for the subdomain alone and leaves the website's
own record exactly as it is.

### 4. Switching the website on

One attribute, on the `html` element of `index.html` and `es/visita.html`:

```html
<html lang="en" data-campaign-endpoint="https://api.assemblyof.faith/campaign">
```

Until that attribute is there, the page fetches nothing at all. That is the
safety catch: the worker can be deployed, tested and watched for a week before
the live site depends on it.

## What the website is handed

```json
{
  "text": "“Let's end the year in prayer.”",
  "by": "Pastor Paul Bachew",
  "date": "2026-11-25T14:48:00+0000",
  "link": "https://www.facebook.com/reel/1721564349398313",
  "postId": "...",
  "fetchedAt": "2026-12-06T09:00:00.000Z"
}
```

The page checks it before using it. A caption over 300 characters is ignored
and the committed wording stays. The button's address is only ever changed to
something on `facebook.com`.

## The pieces that are still by hand

- **The picture.** Facebook's image URLs are signed and expire within days, so
  the band cannot point at one. A picture would need copying into
  `assets/` like every other image on the site.
- **The Spanish line.** The band's Spanish page carries the English words with
  a translation underneath. The worker cannot translate, so when the quotation
  changes the translation is removed rather than left describing the old one.
  Someone adding the Spanish by hand would be an improvement.
