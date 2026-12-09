# UIU EEE Day 2026: Information Site

A one-page website for **UIU EEE Day 2026 (26 December 2026)**. It shows:

1. **The event poster**, full width.
2. **On-Day Registration**: a button to the Google Form for registering on the day.
3. **Rule Books & Registration**: a three-column table with one row per competition:

   | Segment | Rule Book | Registration Form |
   |---|---|---|
   | the competition's logo | link to its rule book | link to its registration form |

   The seven competitions are Rob Kicks, Line Follower Robot, Nano Bot Warzone, VLSI Champs, MATLAB: Simulate & Innovate, Circuit Master, and Frame & Focus.

It is a plain static site (HTML, CSS and a little JavaScript) with no build step and no third-party requests. Fonts are self-hosted, so the page loads quickly on mobile data: about 256 KB on a phone and 418 KB on a desktop.

## Adding or changing links

**All links live in one file: [`js/config.js`](js/config.js).** You can edit it in the GitHub web editor (open the file, click the ✏️ pencil, then commit).

```js
ON_DAY_FORM: 'https://forms.gle/AbCdEf123',          // On-Day Registration button
DASHBOARD_URL: '',                                    // optional "Live registrations" button

SEGMENTS: [
  {
    title: 'Rob Kicks',
    name: 'Soccer Bot Competition',
    logo: 'assets/logos/rob-kicks.png',
    rulebook: 'https://drive.google.com/file/d/…/view', // Rule Book button
    form: 'https://forms.gle/…'                         // Register button
  },
  …
]
```

- If a link is left as `''`, the page shows **"Coming soon"** in its place, so you can publish before every link is ready.
- Only `https://` links are used. Anything else is treated as missing.
- Every link opens in a new tab.

### Before pasting a link, check its sharing

| Link | Use | Sharing setting |
|---|---|---|
| Google Form | the **Send → 🔗 link** (`forms.gle/…` or `…/viewform`) | Form settings: turn **off** "Restrict to users in UIU" unless that is intended. Keep **"View results summary" off**. |
| Rule book (Google Drive PDF or Doc) | **Share → Copy link** | **General access: Anyone with the link → Viewer** |

Never paste a form's editor link (`…/edit`) or the responses spreadsheet. The tests below reject both.

## Checking before publishing

```bash
npm test
```

Node 22 is enough; nothing needs to be installed. The tests check that:

- all seven competitions are present, in poster order;
- every logo file exists;
- every link is empty or a valid `https://` link;
- no link is a Google Form editor link or a Google Sheet;
- the page loads nothing from other websites.

GitHub runs the same tests on every push to `main` and on every pull request, and does not deploy if any fail.

## Preview on your computer

```bash
npm run serve
```

This needs Python 3. Then open <http://localhost:8080>.

## Publishing on GitHub Pages

Deployment is automatic: every push to `main` runs the tests and then publishes the site with [`.github/workflows/pages.yml`](.github/workflows/pages.yml). Only `index.html`, `css/`, `js/` and `assets/` are published.

One-time setup:

1. **Make the repository public** (*Settings → General → Danger Zone → Change visibility*). GitHub Pages is free only for public repositories. Private repositories need a paid plan (GitHub Pro, Team or Enterprise). Nothing in this repository is secret: it holds only the poster, logos and public links.
2. *Settings → Pages → Build and deployment → Source:* choose **GitHub Actions**.
3. Push to `main` (or re-run the workflow from the *Actions* tab). The site appears at `https://<owner>.github.io/<repository>/`.

## Files

```
index.html               page structure
css/styles.css           design (colours taken from the official poster)
js/config.js             ← links: the only file you normally edit
js/app.js                builds the On-Day button and the competitions table from config.js
assets/poster.jpg        event poster (2000 px) + poster-1200.jpg for phones
assets/eee-day-logo.webp event logo shown in the header
assets/logos/*.png       competition logos, cut from the poster
assets/fonts/            Space Grotesk and Saira Condensed (SIL Open Font License)
tests/config.test.js     checks config.js (npm test)
```

### Replacing a logo

The logos were cut from the poster. If you have the original artwork, export each logo as a PNG with a transparent background, about 80–100 px tall (or SVG), and keep the same filename in `assets/logos/`. The table scales the logo to fit, so the exact width does not matter.

### Updating the poster

Replace both `assets/poster.jpg` (2000 px wide) and `assets/poster-1200.jpg` (1200 px wide) with the same image at those widths. Phones download the smaller one.
