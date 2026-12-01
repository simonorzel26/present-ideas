# Parked domains

One reusable park page for Kardashev Catalyst's spare domains. Everything per domain comes from the Host header through one function (`src/lib/host.ts`): the heading, title, description, canonical URL, robots.txt, sitemap.xml, the Open Graph image, the favicon and the JSON-LD. The page lists the sites by Kardashev Catalyst (`src/data/sites.ts`, icons in `public/icons/`).

`src/middleware.ts` sends the non-canonical host (www or apex) to the canonical one, serves the IndexNow key file, and redirects every other path to `/`. Hosts that are not in `src/data/domains.ts` (vercel.app aliases, localhost) render the page with `noindex` and a robots.txt that disallows everything.

The page is in English on every domain, the German ones included.

## Park a new domain

1. Attach it (apex and www) to the Vercel project `parked-domains` and set the DNS records Vercel shows.
2. Check which host Vercel serves it on (`curl -sIL https://<domain>/`) and add that origin to `src/data/domains.ts`.
3. For Google: get the META token for the origin's URL-prefix property from the Site Verification API and put it in the same entry, deploy, then verify, add the property and submit `<origin>/sitemap.xml`.

## Check locally

```bash
bun run dev
curl -s -H "Host: stielpreis.de" localhost:3000/ | grep -o '<link rel="canonical"[^>]*>'
curl -s -H "Host: stielpreis.de" localhost:3000/robots.txt
```

Deploys are manual: `vercel deploy --prod` from a clean checkout of `main`.
