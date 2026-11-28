# The Language of 50 Flowers

This is a static botanical website. All 50 flower profiles, search, filters, meanings, favorites, and bouquet sharing work in the visitor’s browser. No one needs to keep a computer or server running for others to use it.

Bouquet links contain the selected flowers and message, so a recipient can open the same card without a database. Favorites and the current bouquet are saved in each visitor’s browser.

## Use the shared site

Open the website link and share that same link. It serves the completed files directly; there is no user-hosted process behind it.

Saved bouquet links are pages beneath `/bouquet/`. They work anywhere the exported site is available, including the shared preview.

## Open a downloaded copy locally

Use Node.js 20.9 or newer, then run:

```bash
npm install
npm run build
npm run start
```

Open the local address printed by the server. This serves the already built website and does not require a database. Favorites, bouquet selections, and shared bouquet cards remain stored in the browser and in the shared link.
