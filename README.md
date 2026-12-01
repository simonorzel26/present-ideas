# Parked domains

One reusable park page for Simon's spare domains. The heading and title show the domain the request came in on (Host header, `www.` stripped); the page lists the other sites by Kardashev Catalyst. Every other path redirects to `/` (see `next.config.js`).

To park a domain: attach it (apex and www) to the Vercel project `parked-domains` and set the DNS records Vercel shows.

Deploys are manual: `vercel deploy --prod`.
