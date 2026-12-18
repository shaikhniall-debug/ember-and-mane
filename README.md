# Ember & Mane — equine intuitive website

A single-page marketing site for an equine intuitive (horse communicator), built with
**Vite + React + TypeScript**, **Tailwind CSS v4**, **Framer Motion** and **Lenis**.

---

## Running it

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install        # first time only
npm run dev        # local dev server → http://localhost:5173
npm run build      # type-check + production build into /dist
npm run preview    # serve the production build locally
```

`/dist` is a plain static site: upload it to Netlify, Vercel, Cloudflare Pages, GitHub Pages
or any web host. It uses relative paths, so it also works from a sub-folder.

### Live on GitHub Pages

The site is live at https://shaikhniall-debug.github.io/ember-and-mane/

To publish changes, run:

```bash
npm run deploy
```

This builds the site and pushes `dist/` to the `gh-pages` branch, which GitHub Pages
serves (**Settings → Pages → Source: Deploy from a branch, `gh-pages` / root**). The live
site updates a minute or two later. Committing to `main` alone does not update it.

---

## Changing the business details

Everything lives in **`src/config/site.ts`**:

| What | Where |
| --- | --- |
| Business name, practitioner, location, email, Instagram, year started, domain | `SITE` |
| Page title and meta description (used for Google and social previews) | `SEO` |
| Readings: names, durations, what's included, **prices** | `SERVICES` |
| Currency symbol | `CURRENCY` |
| Menu links | `NAV_PRIMARY` (desktop header) and `NAV_FULL` (mobile menu + footer) |

The `<title>`, meta description, Open Graph tags and structured data in `index.html`
are filled in from this file automatically when you run or build the site.

The rest of the words are in **`src/content/`**:

- `copy.ts`: reasons people come, the five process steps, the preparation checklist,
  **testimonials** and the **FAQ**
- `journal.ts`: the three "Notes from the field" articles (add an object to publish another)

Section-specific wording (the About story, hero line and so on) is in the matching file
in `src/sections/`.

### Testimonials: replace before launch

The five testimonials in `src/content/copy.ts` are **written placeholders**. Each one
shows a visible "Placeholder" tag on the site. Replace them with real client words,
**with their permission**, and set `placeholder: false` on each real entry.

---

## Adding real photos

Every image slot uses the `PhotoFrame` component, which draws a tinted line-art
placeholder and a small note saying which photo belongs there. In the code, each slot
has a comment like:

```tsx
{/* HERO PHOTO: close-up of a horse's eye, golden hour. Warm side light, lashes in focus. */}
```

To swap one in:

1. Put the image in `public/images/`, for example `public/images/hero-eye.jpg`.
   Export it at about 2× its display size, as a JPG or WebP under ~300 KB.
2. Add `src` to that `PhotoFrame`:
   ```tsx
   <PhotoFrame src="./images/hero-eye.jpg" alt="…describe your actual photo…" … />
   ```
3. Update the `alt` text so it describes the real photo.

| Slot | File | Suggested photo |
| --- | --- | --- |
| Hero arch | `sections/Hero.tsx` | Close-up of a horse's eye, golden hour (portrait, 3:4) |
| About, main | `sections/About.tsx` | Isla at first light, hand on a grey mare's neck (4:5) |
| About, detail | `sections/About.tsx` | Worn leather headcollar on a stable door (square) |
| The work | `sections/Explainer.tsx` | Horse dozing at dusk, hind leg resting (16:10) |
| Readings | `sections/Services.tsx` | Notebook and pencil on a hay bale (arch, 4:5) |
| Preparing | `sections/Preparing.tsx` | Horse in daylight, head up, both eyes visible (5:4) |
| Journal ×3 | `content/journal.ts` → `image` | Ears / rider's hands / old grey at dawn |

When all the real photos are in, set `showPhotoNotes: false` in `src/config/site.ts` to
hide any leftover placeholder notes.

**Social preview image:** `public/og-image.png` (1200×630) is shown when the site is
shared. Replace it with a branded photo if you like, and keep the same size.

---

## Connecting the forms

There is no backend. The booking form and the newsletter signup validate the input,
show their success states and **log the data to the browser console**.

- Booking form: `src/sections/Booking.tsx`. Search for `TODO`. A Formspree example is
  in the comment: create a form at formspree.io and paste its ID.
- Newsletter: `src/sections/Footer.tsx`. Search for `TODO` and connect Buttondown,
  Mailchimp or similar.

---

## Motion and accessibility notes

- All motion uses slow ease-out curves (600–1500 ms) and animates only transform and
  opacity, apart from a few one-off clip-path reveals.
- **Reduced motion** (the OS setting): smooth scrolling, the intro, parallax, the custom
  cursor, the dust motes and the pinned horizontal process are switched off. Content
  fades in gently instead, and the testimonials stop rotating on their own.
- The intro plays once per browser session, lasts at most 1.8 s, and can be skipped with
  a click or any key.
- The custom cursor only appears with a mouse. The normal pointer is never hidden.
- Colours meet WCAG AA. Brass `#B08D57` is used only for decoration; text uses the
  darker `brass-deep` / `brass-ink` tones defined in `src/index.css`.

## Project map

```
src/
  config/site.ts        ← business details, prices, nav
  content/              ← copy, FAQ, testimonials, journal articles
  components/           ← preloader, cursor, header, PhotoFrame, icons, dividers…
  sections/             ← one file per page section (01–12)
  lib/                  ← motion curves, Lenis smooth scroll, hooks
  index.css             ← design tokens (colours, fonts, easing) + global styles
public/                 ← favicon.svg, og-image.png, apple-touch-icon.png, images/
```
