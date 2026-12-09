# Jilani Dar Shefa — hospital website

A fast, responsive, single-page website built with plain HTML, CSS, and JavaScript. It is ready for GitHub Pages and has no build step or paid dependency.

## The easy update protocol

All changing information lives in **one file: `content.js`**. The website reads that file and fills every section automatically. Optional information left as `""` is hidden.

To update the live site without using a terminal:

1. Sign in to GitHub and open this repository.
2. Click **`content.js`**.
3. Click the pencil icon (**Edit this file**).
4. Change only the words inside quotation marks. Do not remove commas, brackets, or quotation marks.
   To break a line inside any text, type `\n` where the break should go, for example `"First line\nSecond line"`.
5. Click **Commit changes…**, write a short note such as `Update phone number`, then click **Commit changes** again.
6. Wait about 1–3 minutes and refresh the website.

For safety, use GitHub's preview/diff before committing. If a change causes a problem, open the file’s **History**, choose the previous working version, and use **Revert**.

## Every available input

The defaults below are already present in `content.js`. Replace placeholder text such as “Add city and country”.

| Group | Input | Example/default |
|---|---|---|
| Site | `eyebrow` | `Thoughtful care · Individual attention` |
| Site | `headline` | `A calm space to tell your whole health story.` |
| Site | `introduction` | Short introduction shown in the hero |
| Doctor | `name` | `Dr. Salma Afroz` |
| Doctor | `membership` | `Professional Member, Australian Homoeopathic Association (AHA)`; shown in the hero badge and the Practitioner section |
| Doctor | `shortTitle` | `Qualified Homoeopathic Practitioner` |
| Doctor | `showPhoto` | `true` shows the practitioner's photo; `false` gives the no-photo version (name and details only) |
| Doctor | `photo` | Practitioner's photo, e.g. `assets/salma-afroz.jpg`; used only when `showPhoto` is `true` |
| Doctor | `bio` | Short professional biography |
| Doctor | `philosophy` | How she works and what she values |
| Doctor | `credentials` | A list of licences, degrees, memberships, and years |
| Doctor | `languages` | `Bangla`, `English` |
| Clinic | `name` | `Jilani Dar Shefa`; shown in the header, footer, and browser tab |
| Clinic | `tagline` | `Natural Health - Homoeo Clinic`; second line under the hospital name |
| Clinic | `location` | City and country |
| Clinic | `logo` | Hospital logo, shown beside the name in the header, contact card, and footer and as the browser-tab icon; e.g. `assets/logo.png`. Empty shows the first letter of the name |
| Clinic | `photo` | Hospital photo for the large picture at the top; e.g. `assets/hospital.jpg`. Empty keeps the default picture |
| Clinic | `about` | Opening sentence of the About section |
| Clinic | `description` | Further hospital details in the About section |
| Clinic | `address` | Full public clinic address; optional |
| Clinic | `mapUrl` | Google Maps share link; optional |
| Clinic | `appointmentTypes` | In-person/online availability |
| Clinic | `consultationTypes` | The hospital, home-visit, and online consultation cards |
| Clinic | `hours` | Consultation days and hours |
| Contact | `phone` | Public phone number; optional |
| Contact | `whatsapp` | International format, e.g. `+8801...`; optional |
| Contact | `email` | the "Email us" button opens a message to it |
| Contact | `facebook` | Facebook page URL |
| Contact | `instagram` | Instagram profile URL; optional |
| Approach | `intro` | Introduction to consultations |
| Approach | `steps` | Any number of `{ title, text }` items |
| Areas | `heading` | Section title |
| Areas | `intro` | Careful description of areas of interest |
| Areas | `items` | Any number of practice-interest labels |
| Preparation | `heading`, `intro` | Before-your-visit guidance |
| Preparation | `notes` | Any number of note lines, shown on the left of the section |
| Preparation | `notesOutro` | Line shown under the notes; empty hides it |
| Preparation | `itemsIntro` | Plain line that heads the checklist, e.g. `This will include the following:` |
| Preparation | `items` | Any number of questionnaire/checklist prompts |
| Resources | `heading`, `intro` | Educational-library introduction |
| Resources | `disclaimer` | Small print under the list; empty hides it |
| Resources | `items` | Article objects with `category`, `title`, `summary`, `url`, and `source`; `category` and `summary` may be left `""` |
| FAQ | `showFaqs` | `true` shows the FAQ section and its menu links; `false` hides them. Currently `false` |
| FAQ | `faqs` | Any number of `{ question, answer }` items; kept even while hidden |
| Legal | `disclaimer` | Footer health disclaimer |

### Adding list items

Copy an existing line and keep the same punctuation. For example:

```js
credentials: [
  "Licence name — authority, 2026",
  "Degree — institution, year"
],
```

For a new FAQ:

```js
{ question: "Your question?", answer: "Your answer." },
```

Avoid publishing patient names, private health information, unverified testimonials, guaranteed outcomes, or claims that homoeopathy can replace medical diagnosis, vaccination, or effective treatment.

## Adding a practitioner photo

1. Prepare a clear portrait named `salma-afroz.jpg` (roughly 1200 × 1500 pixels, under 1 MB).
2. In GitHub, open the `assets` folder and choose **Add file → Upload files**.
3. Upload the image and commit it.
4. In `content.js`, inside the `doctor` group, set `photo: "assets/salma-afroz.jpg"` and `showPhoto: true`, then commit again.

The photo then appears in the **Know your practitioner** section and beside **Meet your practitioner** near the top of the page.

To switch back to the no-photo version at any time, set `showPhoto: false`. The photo path can stay filled in; it is simply not shown.

## Adding a hospital photo

Upload the picture to `assets` the same way, then set `photo` inside the `clinic` group, e.g. `photo: "assets/hospital.jpg"`. It replaces the large picture at the top of the page; the generated still-life image is used while it is empty.

## Adding the hospital logo

Upload the logo to `assets` the same way (a PNG with a transparent background works best, at least 200 pixels tall), then set `logo` inside the `clinic` group, e.g. `logo: "assets/logo.png"`. It replaces the letter in the circle beside the hospital name.

## Publish with GitHub Pages

1. On GitHub, open **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then click **Save**.
4. GitHub will display the public `github.io` address when deployment finishes.

If the repository is named `USERNAME.github.io`, the address is `https://USERNAME.github.io/`. Otherwise it is `https://USERNAME.github.io/REPOSITORY/`.

## Preview on a computer

Double-clicking `index.html` works for a quick preview. For a closer match to GitHub Pages, run any local static server in this folder, for example `python3 -m http.server 8000`, then open `http://localhost:8000`.

## Files

- `content.js` — all editable information
- `index.html` — page structure and metadata
- `styles.css` — layout, colours, typography, and responsive design
- `app.js` — fills the page from `content.js` and handles interactions
- `assets/hero-still-life.png` — generated default image
