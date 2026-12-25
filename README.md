# UIU EEE Day 2026: Information Site

A one-page website for **UIU EEE Day 2026 (26 December 2026)**. It shows:

1. **The event poster**, full width, with a **countdown** to 26 December 2026 and the **total prize pool** (BDT 55K) underneath: the same two cards as the registration dashboard.
2. **On-Day Registration**: a button to the Google Form for registering on the day.
3. **Rule Books & Registration**: a three-column table with one row per competition:

   | Segment | Rule Book | Registration Form |
   |---|---|---|
   | the competition's logo | link to its rule book | link to its registration form |

   The seven competitions are Rob Kicks, Line Follower Robot, Nano Bot Warzone, VLSI Champs, MATLAB: Simulate & Innovate, Circuit Master, and Frame & Focus.

It is a plain static site (HTML, CSS and a little JavaScript) with no build step and no third-party requests. Fonts are self-hosted, so the page loads quickly on mobile data: about 362 KB on a phone and 519 KB on a desktop.

## Adding or changing links

**All links live in one file: [`js/config.js`](js/config.js).** You can edit it in the GitHub web editor (open the file, click the ✏️ pencil, then commit).

```js
ON_DAY_FORM: 'https://forms.gle/AbCdEf123',          // On-Day Registration button
DASHBOARD_URL: '',                                    // optional "Live registrations" button

SEGMENTS: [
  {
    title: 'Rob Kicks',
    name: 'Soccer Bot Competition',
    logo: 'assets/logos/rob-kicks.webp',
    rulebook: 'https://drive.google.com/file/d/…/view', // Rule Book button
    form: 'https://forms.gle/…'                         // Register button
  },
  …
]
```

The countdown and the prize pool are set in the same file:

```js
EVENT: { start: '2026-12-26T00:00:00+06:00', end: '2026-12-27T00:00:00+06:00', timeZone: 'Asia/Dhaka' },
PRIZE_POOL: 'BDT 55K',   // '' hides the prize card
PRIZE_COMPETITIONS: 6,   // "Across 6 competitions" under the amount
```

Keep these the same as in the dashboard's `js/config.js` so both sites agree.

- A competition that has finished uses `status: 'closed'`: its row gets an **Ended** badge and **Registration closed** replaces the Register button; the rule book stays readable. VLSI Champs, MATLAB: Simulate & Innovate and Circuit Master are set this way. Delete the line to open it again.
- A competition whose registration has closed but which hasn't happened yet uses `status: 'registration-closed'`: **Registration closed** replaces the Register button, with no Ended badge. Frame & Focus is set this way.
- A competition with no rule book at all uses `rulebook: false`: its row has no Rule Book cell and the Register button is centred across both columns (Circuit Master is set this way).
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
- the countdown dates are valid and the prize pool is set;
- the page loads nothing from other websites.

GitHub also runs these tests after every push (see *Publishing* below).

## Preview on your computer

```bash
npm run serve
```

This needs Python 3. Then open <http://localhost:8080>.

## Publishing (GitHub Pages)

The site is live at **<https://snromon27.github.io/UIU-EEE-DAY-2026---Informations/>**.

GitHub Pages publishes it straight from this repository. The setting is in *Settings → Pages → Build and deployment*:

- **Source:** Deploy from a branch
- **Branch:** `claude/eloquent-bohr-dy78p7`, folder **/ (root)**

Every commit to that branch republishes the site within a minute or two. You can watch progress in the *Actions* tab ("pages build and deployment"). The repository must stay **public** for GitHub Pages to be free.

After every push, GitHub also runs the link checks (the "Check links" run in the *Actions* tab). A red ✗ next to a commit means a link in `js/config.js` needs fixing, and the run shows which one. The site is published even when this check fails, so fix it promptly.

## Files

```
index.html               page structure
css/styles.css           design (colours taken from the official poster)
js/config.js             ← links: the only file you normally edit
js/app.js                builds the On-Day button and the competitions table from config.js
assets/poster.jpg        event poster (2000 px) + poster-1200.jpg for phones
assets/eee-day-logo.webp event logo shown in the header
assets/logos/*.webp      official competition logos (transparent, 160 px tall)
assets/fonts/            Space Grotesk and Saira Condensed (SIL Open Font License)
tests/config.test.js     checks config.js (npm test)
```

### Replacing a logo

The logos are the official artwork, trimmed to the logo and resized to 160 px tall (WebP with a transparent background, under 25 KB each). They have white lettering, so they are made for this dark page. To replace one, export it the same way (WebP or PNG, transparent background, about 160 px tall) and either keep the same filename in `assets/logos/` or change its `logo:` path in `js/config.js`. The table scales the logo to fit, so the exact width does not matter. The registration dashboard uses the same files.

### Updating the poster

Replace both `assets/poster.jpg` (2000 px wide) and `assets/poster-1200.jpg` (1200 px wide) with the same image at those widths. Phones download the smaller one.
