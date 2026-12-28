# Edit My PDF Free (beta)

https://editmypdffree.com

A free PDF editor that runs in the browser. No login, no ads, no watermark. Files are never uploaded.

- Change the text already in a PDF, including Arabic and Bangla
- Sign, highlight, draw, redact, fill forms
- Reorder, rotate, join and split pages
- Edit scanned pages, using text recognition on your own device

The start page is a few kilobytes. The editor is downloaded only when a file is opened.

## Limits

- Editing is line by line. Text does not reflow.
- On scans, replaced text is covered, not erased. Use Redact to remove content for good.
- A substitute font may look slightly different from the original.
- The start page is in the six UN languages and Bangla. The editor menus are in English, Arabic and Bangla so far,
  and the picture editor is in English.

## Develop

```bash
npm install
npm run dev        # http://localhost:5180
npm run typecheck
npm test
npm run build
```

## Publish

`wrangler.jsonc` describes the site for Cloudflare: plain files, no server code. It is built with `npm run build` and
published with `npx wrangler deploy`.

## Translate

The editor is written in English and labels are looked up as they are shown. To add a language, copy `src/i18n/bn.ts`,
translate the right-hand side and list it in `src/i18n/index.ts`. Corrections are welcome.

## Licence and credit

GNU AGPL-3.0-or-later, see [LICENSE](LICENSE). You may use, copy and change it, and must share your version the same way.

Based on [PDFEdit](https://github.com/TheRealLaksh/pdfedit) by Laksh Pradhwani (AGPL-3.0-or-later), changed from
28 December 2026: new start page and languages, editor loaded on demand, new name and look. See [NOTICE.md](NOTICE.md).
