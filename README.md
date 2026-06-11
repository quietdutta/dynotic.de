# Das Portfolio — dynotic.de

A bilingual (EN/DE) portfolio for Anirban Dutta, styled as a newspaper front page.
Zero build step: plain semantic HTML, CSS and vanilla JS. Fonts are the only external request.

## Structure

```
index.html        — full page, English content inline (crawlable without JS)
css/styles.css    — newspaper layout, pastel palette, page-flip animations, print styles
js/i18n.js        — EN/DE dictionary; every translatable element has a data-i18n key
js/main.js        — language toggle (localStorage + browser detection), typewriter
                    headline, live localized dateline, IntersectionObserver reveals
js/loader.js      — opening sheet: types the masthead, then turns the page
js/book.js        — book pagination: sections flip like Apple Books pages
                    (nav links, prev/next folio bar, arrow keys; stacks without JS)
js/ascii-arm.js   — fig. 1: real-time ASCII robot arm, after a1k0n's donut.c
```

When editing CSS/JS, bump the `?v=N` query strings in index.html so browsers
pick up the new files (heuristic caching otherwise serves stale assets).

## Editing content

All copy lives in `js/i18n.js` (both languages) and mirrored in `index.html` (English,
for no-JS/SEO). To change a string, update it in both places under the same
`data-i18n` key. New sections: add markup in `index.html` with a `data-i18n` key,
then add the key to both `en` and `de` dictionaries.

## Deploying to dynotic.de

Any static host works. The simplest:

**GitHub Pages**
1. `git init && git add -A && git commit -m "Das Portfolio"`
2. Push to a repo, enable Pages (deploy from branch).
3. Add a `CNAME` file containing `dynotic.de` and point the domain's
   `A`/`AAAA` records at GitHub Pages (or a `CNAME` record for `www`).

**Netlify / Vercel / Cloudflare Pages**: drag the folder in or connect the repo;
set the custom domain to `dynotic.de`. No build command, publish directory = root.

## Accessibility & performance

- Semantic landmarks (`header/main/aside/footer`), skip link, `aria-pressed` toggle,
  focus-visible styles.
- `prefers-reduced-motion` disables the ticker, typewriter and reveals.
- Print stylesheet included — it is, after all, a newspaper.
