# Uploading new artwork

This site is data-driven: two JSON files are the single source of truth for the
galleries. Adding a painting or quilt is two steps — **drop in an image**, then
**add one object to a JSON array**. No build step or database.

- Paintings → [`src/data/paintings.json`](../src/data/paintings.json)
- Quilts → [`src/data/quilts.json`](../src/data/quilts.json)
- Other → [`src/data/other.json`](../src/data/other.json) — for works on paper,
  non-quilt textiles, sculpture, etc. (currently empty)

---

## 1. Add the image

Put the image file in the folder for its medium:

- Paintings → `public/art/paintings/`
- Quilts → `public/art/quilts/`
- Other → `public/art/other/`

**Image tips**

- **Formats:** `.jpg`, `.png`, or `.gif` (`.jpg` is best for photos of artwork).
- **Whole work, uncropped.** The site contains the image on a mat and never
  crops it, so any aspect ratio is fine.
- **Name it after the `id`** you'll use below, e.g. `2026-01-sunrise.jpg`. A good
  `id` is `<year>-<number>-<shortname>`, lowercase, no spaces. It must be unique
  within its gallery and becomes the page URL (`/paintings/2026-01-sunrise`).
- **Size:** roughly 1200–2000px on the long edge is plenty. Smaller files load
  faster.

---

## 2. Add the entry to the JSON array

Open the matching JSON file and add an object to the array. Newest work is shown
first, so the gallery is sorted by `year` — placement in the file doesn't
matter, but keeping it in order helps.

```json
{
  "id": "2026-01-sunrise",
  "title": "Sunrise",
  "category": "Paintings",
  "image": "art/paintings/2026-01-sunrise.jpg",
  "alt": "Sunrise — painting by Sara Mayeno",
  "materials": "Acrylic on canvas",
  "dimensions": "24 × 36 in",
  "year": "2026",
  "status": "available",
  "description": "A longer note about the piece (optional)."
}
```

### Field reference

| Field | Required | What it is |
| --- | --- | --- |
| `id` | ✅ | Unique slug within the gallery; used in the URL. Match the image filename. |
| `title` | ✅ | The work's title, shown in italics. |
| `category` | ✅ | `"Paintings"` or `"Quilts"` — must match the file it's in. |
| `image` | ✅ | Path **relative to `public/`**, e.g. `art/paintings/<id>.jpg`. |
| `alt` | recommended | Describes the image for screen readers / when it can't load. |
| `materials` |  | e.g. `"Acrylic on canvas"`, `"Hand-pieced cotton, hand-quilted"`. |
| `dimensions` |  | e.g. `"24 × 36 in"`. |
| `year` |  | Four-digit year. Drives the newest-first ordering. |
| `status` |  | One of `available`, `sold`, `private`, `on-view`. Omit if not for sale. |
| `description` |  | Longer text shown on the work's detail page. |
| `details` |  | Close-up / alternate views (see below). |

> **JSON reminders:** wrap every value in double quotes, separate items with
> commas, and don't leave a trailing comma after the last object in the array.
> If the site fails to load after an edit, a stray comma is the usual cause.

### Status labels

`status` controls the small label on the card and an "Inquire about this work"
button on available pieces:

- `"available"` → **Available** (shown in the accent colour; adds the inquire button)
- `"sold"` → **Sold**
- `"private"` → **Private collection**
- `"on-view"` → **On view**

Leave `status` out entirely if you don't want any label.

### Close-up / alternate views (optional)

To show extra photos (stitching, texture, the back of a quilt, an installed
view) on the work's detail page, add a `details` array. Put the extra images in
the same `public/art/<medium>/` folder.

```json
"details": [
  { "src": "art/quilts/2026-02-reverse.jpg", "label": "Reverse", "alt": "Back of the quilt" },
  { "src": "art/quilts/2026-02-detail.jpg", "label": "Detail — hand quilting" }
]
```

---

## 3. Preview it locally

```bash
npm install   # first time only
npm run dev
```

Open the printed URL (e.g. http://localhost:5173/) and check the new work on its
gallery page and detail page.

## 4. Publish

Commit your changes and push to `main`:

```bash
git add public/art src/data
git commit -m "Add Sunrise (2026)"
git push
```

GitHub Actions runs the tests, builds the site, and deploys it to
<https://cullermayeno.github.io> automatically — usually live within a couple of
minutes. See the **Actions** tab on GitHub for progress.

---

## Editing or removing a work

- **Edit:** change the fields in the JSON object (and replace the image file if
  needed, keeping the same filename).
- **Remove:** delete the object from the JSON array, and optionally delete its
  image from `public/art/<medium>/`.

## Events

Events aren't in JSON — edit the `EVENTS` array near the top of
[`src/pages/Events.jsx`](../src/pages/Events.jsx). Each event is
`{ title, date, location, detail }`. An empty array shows the "no events
scheduled" message.

## How categories work (advanced)

The galleries, nav, routes and home sections are all generated from the
`collections` config in [`src/data/index.js`](../src/data/index.js). The site
ships with three categories — **Paintings**, **Quilts** and **Other** — and
empty ones (like Other today) simply show a "no works yet" message and are
skipped on the home page until they have work.

To add a further medium, add a `<medium>.json` file, create
`public/art/<medium>/`, and add one entry to `collections`. Everything else
wires up automatically.
