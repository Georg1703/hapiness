# HAPPINESS Beauty Salon — landing page

Static Astro site, two languages: Romanian at `/` and Russian at `/ru/`. Built for HAPPINESS Beauty Salon, str. Bogdan Voievod 1H, Chișinău.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Deploy (GitHub → Cloudflare Pages)

1. Push this repo to GitHub.
2. In Cloudflare, open Workers & Pages → Create → Pages → Connect to Git, then pick the repo.
3. Choose the **Astro** framework preset. Build command: `npm run build`. Output directory: `dist`.
4. After the first deploy, the site is live at `https://<project>.pages.dev`. Every push to `main` redeploys it.
5. Cloudflare → the project → Custom domains: attach `happiness.mgtech.md` (the `site` value in `astro.config.mjs`; canonical, hreflang and og:image use it).

`.node-version` pins Node for the Cloudflare build (Astro 7 needs ≥ 22.23.4). `public/_headers` sets long-term caching for `/_astro/*`, where the hashed images, CSS and fonts live. `src/pages/404.astro` becomes `404.html`, so Cloudflare returns a real 404 instead of the homepage.

## Not indexed (demo)

The site stays out of search engines in two ways: a `<meta name="robots" content="noindex, nofollow">` tag on every page (`site.noindex` in `src/data.ts`, always on for the 404 page), and an `X-Robots-Tag: noindex, nofollow` header on every file, images included (`public/_headers`). The header also covers the `*.pages.dev` address. There is deliberately no `robots.txt` with `Disallow: /`: it would stop Google from fetching the pages, so it would never see the noindex, and the URL could still appear in results.

## Before launch (when the salon buys it)

- `src/data.ts` → `site.noindex: false` and delete the `X-Robots-Tag` line in `public/_headers`.
- If the salon gets its own domain: set it as `site` in `astro.config.mjs` and attach it in Cloudflare → Custom domains.
- Ask the salon for original HD photos and the logo vector, and replace the files in `src/assets/`. Keep the same file names.

## Where the content lives

Everything is in `src/data.ts`: prices, services, team, reviews, gallery, and RO/RU copy.

| Content | Source (Nov 2026) |
| --- | --- |
| Prices, team, review counts | Altegio booking `n590497.alteg.io` |
| Reviews (verbatim), rating, address, photos | Google Maps business profile (owner photos) |
| Monogram | Traced from the Altegio booking logo → `src/assets/mark.svg` |
| Motto / tagline | Salon's own: „Fericirea constă din lucruri mărunte”, "Beauty, but felt" |

All photos are the salon's own. They come from its Google Maps profile and its booking page.

## Stack notes

- Uses no client JS framework. The gallery filter is CSS `:has()`. The lightbox and the mobile menu use the native Popover API. Scroll reveal uses CSS `animation-timeline` and is skipped on older browsers.
- Images go through `astro:assets` and are output as AVIF and WebP in responsive sizes.
- Fonts are Jost and Cormorant Garamond through the Astro Fonts API. They are self-hosted at build time, with latin-ext and cyrillic subsets.
