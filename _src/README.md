# Desk Hours site — sources

The pages in the repository root are generated. Edit what is in `_src/`, then:

```
node _src/build.mjs
```

and commit the sources together with the regenerated pages. Node 18+, no
dependencies. GitHub Pages runs Jekyll over the repo; it copies the generated
pages as they are and does not publish `_src/`. Same setup as the Vorbi site.

## Layout

| What | Where |
| --- | --- |
| Page frame: head, SEO tags, nav, footer, sitemap | `build.mjs` |
| Home page, one file per language | `content/home.{en,ru,uk}.mjs` |
| Support (the App Store support URL) | `content/support.{en,ru,uk}.mjs` |
| Privacy (the App Store privacy URL), one file per language | `content/privacy.{en,ru,uk}.md` |
| Terms of Use — English only | `content/terms.en.mjs` |
| Screenshots and social images | `images.py` → `assets/img/shots/`, `assets/img/og-*.png` |
| Styles | `../assets/css/style.css` |

English is at the root and is the `x-default`; Russian is under `ru/`,
Ukrainian under `uk/`. The root page sends a first-time visitor whose browser
asks for Russian or Ukrainian to that version; a language picked in the
switcher is remembered in `localStorage` and wins.

## Things to keep true

- **The privacy policy** files are copies of `docs/privacy-policy{,.ru,.uk}.md`
  in the app repo; change both together, and `PRIVACY_LASTMOD` in `build.mjs`
  with them.
- **What the site promises** is what the app does: see the notes at the top of
  `content/home.en.mjs` (what is free, what is Pro, that the Mac doesn't sync
  yet). No prices: they live in App Store Connect and differ by country.
- **`APP_STORE` and `APP_ID`** in `build.mjs` are empty until Desk Hours is in
  the App Store; the store buttons are "Coming soon" badges until then. Fill
  them in, rebuild and push on release day.
- **Screenshots** come from the app's own tour, not from a mock-up:

  ```
  tool/screenshot_tour.sh <simulator-id> <dir>/en en   # in the app repo
  tool/screenshot_tour.sh <simulator-id> <dir>/ru ru
  tool/screenshot_tour.sh <simulator-id> <dir>/uk uk
  python3 _src/images.py <dir>                          # here
  ```
