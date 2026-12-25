# ToolDeck

**78 free online tools in one place — 70 of them run entirely in your browser.**

A directory of small web utilities: QR code generator, barcode generator, GST calculator, EMI and
SIP calculators, income tax calculator, image resizer, image compressor, image to PDF converter,
resume builder, invoice generator, certificate maker, JSON formatter, Base64 converter, unit
converter, word counter, password generator, CSS gradient and box-shadow generators, and 56 more.
No accounts, no uploads, no backend, no build step — plain HTML, CSS and JavaScript.

**70 of the 78 tools run right in the page**; the other 8 hand you to a site that does the job
properly. Nothing you type or upload is ever sent to a server.

Live: open `index.html`, or serve the folder with any static server.

```
python3 -m http.server 8000
```

## What is in here

| Path | What it is |
|---|---|
| `index.html` | Home — search, eight category rows, three live tool panels, how it works |
| `all-tools.html` | The whole index with filter chips and a live filter field |
| `category.html?c=<slug>` | One category: `generators`, `converters`, `calculators`, `design`, `developer`, `document`, `fun`, `study` |
| `tool.html?t=<id>` | One tool, rendered from the registry |
| `legal.html` | Privacy, terms and contact, plus how to submit a tool |
| `assets/css/styles.css` | All the styling. Design tokens are the custom properties at the top |
| `assets/css/fonts.css` | Inter + JetBrains Mono, base64-embedded so the site works offline |
| `assets/js/data.js` | **The registry** — every tool and category on the site comes from this one file |
| `assets/js/ui.js` | Shared helpers: clipboard, canvas, download, print, field builders |
| `assets/js/codes.js` | QR encoder (byte mode, ECC M, versions 1–10) and EAN-13 / EAN-8 / UPC-A |
| `assets/js/tools-*.js` | The 70 tool implementations, grouped by category |
| `assets/js/app.js` | Page wiring and the tool router |

No frameworks, no bundler, no dependencies. Plain scripts, one `<script>` tag each.

## How a tool works

A tool is a row in `data.js` plus a function in one of the `tools-*.js` files:

```js
// data.js
{ id:'word-counter', name:'Word Counter', cat:'study', mode:'in', action:'Count',
  desc:'Words, characters, sentences and reading time.' }

// tools-doc-fun.js
T['word-counter'] = root => {
  root.innerHTML = `<textarea class="i" id="wc-in"></textarea>…`;
  const run = () => { /* read the field, write the result */ };
  $('#wc-in', root).addEventListener('input', run);
  run();
};
```

`mode: 'in'` means it renders in `tool.html`. `mode: 'out'` needs a `url` and renders a card
that opens that site in a new tab. Everything else — the home page rows, the category lists,
the all-tools index, the counts — is generated from the same array, so adding a tool never
means editing a second place.

## Things worth knowing

- **Privacy is the point.** The 71 inline tools do their work on data in your browser. Files are
  read with `FileReader`, drawn on a `<canvas>`, and downloaded with `toBlob`. Nothing is posted
  anywhere. The password generator uses `crypto.getRandomValues`, not `Math.random`.
- **QR codes are written from the spec**, not a library: byte mode, error correction level M,
  versions 1–10 (about 200 characters). Verified by decoding the output with two independent
  QR readers across all ten versions.
- **Barcodes are EAN-13, EAN-8 and UPC-A**, with the check digit calculated. Verified the same way.
- **PDFs are written byte by byte.** `image-to-pdf` assembles a real PDF with embedded JPEGs —
  no library, no server. The document tools print through the browser's own Save-as-PDF instead,
  which keeps the text selectable.
- **Print tools** fill a `.print-sheet` element and call `window.print()`; the print stylesheet
  hides everything else, so you get a clean A4 page.
- **The 8 external tools** are SQL Formatter (sqlformat.org), Cron Explainer (crontab.guru),
  Truth/Dare (TalkFlow, with TruthOrDare.fun as an alternative), Quiz (JetPunk, with Sporcle as an
  alternative), Flashcards (Quizlet), Resume Builder (resumekit.onslate.in) and the two Bonus picks.
  All of them play or work without an account. Swap the `url` in `data.js` if you would rather
  point somewhere else; an optional `alts` array adds an "also worth trying" list on the tool page.
- **Income tax** uses the new-regime slabs announced in Budget 2025 with the ₹75,000 standard
  deduction and the section 87A rebate. Surcharge and capital gains are not modelled. It is an
  estimate, not advice.

## Design

Swiss/functional: hairline rules instead of cards, JetBrains Mono for counts and labels, one
signal blue (`#1447E6`) for anything actionable, a single dark band for the tools that run
inline. Tokens live at the top of `styles.css`.

Responsive at 1000px and 640px; the header collapses to a menu button under 640.

## Licence

MIT for the code. The tool descriptions and copy are yours to change.

Built in Mumbai by [Suryanarayan Panda](mailto:psuryanarayan94@rediffmail.com).

## Keywords

`html` · `css` · `javascript` · `vanilla-javascript` · `web-tools` · `online-tools` · `utilities`
· `productivity-tools` · `developer-tools` · `calculators` · `generators` · `converters` ·
`qr-code-generator` · `barcode-generator` · `image-compressor` · `pdf-generator` ·
`resume-builder` · `gst-calculator` · `privacy-first` · `static-site` · `no-backend` ·
`offline-first` · `frontend` · `single-page-app` · `indian-tools` · `emi-calculator` ·
`income-tax-calculator` · `json-formatter` · `unit-converter` · `password-generator`

Search terms this project answers to: online tools, free web tools, all in one tools website,
browser tools, client-side tools, no signup tools, QR code maker, GST calculator India, EMI
calculator, salary slip generator, image compressor without upload, passport photo maker,
resume builder free, invoice generator free, JSON beautifier, text case converter, decision wheel.

## SEO

`sitemap.xml` (91 URLs) and `robots.txt` point at `https://tooldeck.onslate.in/`. Canonicals,
Open Graph, Twitter cards and JSON-LD are in each page's head; `tool.html` and `category.html`
have their canonical and `og:url` set by `assets/js/app.js`, because those pages serve 78 tools
and 9 categories from one file and a static canonical would merge them.

Run the pre-deploy check from the site root before pushing:

```bash
python3 seo-check.py
```

It verifies the sitemap parses and covers every tool, robots allows crawling, every page has a
canonical, description, social tags, one `h1`, valid JSON-LD, and that the Search Console
verification tag is present.

## Fresh builds on a phone

Mobile browsers cache the HTML hard — a new deploy can sit unseen for hours, and a phone has no
hard refresh. So the page checks for itself.

`bump-version.py` writes `version.json`, stamps `<meta name="build">` on every page, and appends
`?v=<build>` to every CSS and JS URL. Each page also carries a small inline checker: it fetches
`version.json` with `cache: 'no-store'` on load and whenever the tab comes back into view, and if
the id differs from the one stamped on the page, it reloads **once** on `?v=<new id>` — a URL the
browser has never cached. A session guard stops it looping.

Run it before every deploy:

```bash
python3 bump-version.py
```

Without it the site still works; you just lose the automatic refresh. `seo-check.py` fails if the
build id and the asset URLs disagree, so a forgotten bump is caught before it ships.
