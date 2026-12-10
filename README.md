# Al Danube website

Bilingual (English and Arabic) corporate website. Next.js, TypeScript and Tailwind CSS, exported as static files.

## Run

```powershell
npm run dev
```

Open http://localhost:3000/en/ or http://localhost:3000/ar/.

```powershell
npm run build
```

The finished site is written to `out/`. Upload its contents to the web root.

## Where things are

| What | File |
| --- | --- |
| English text | `content/en.ts` |
| Arabic text | `content/ar.ts` |
| Phone, email, review mode | `content/site.ts` |
| Pages | `app/(site)/[locale]/` |
| Shared parts | `components/` |
| Photos and logo | `public/images/` |

## Settings (set before `npm run build`)

- `NEXT_PUBLIC_REVIEW_MODE=on` shows the "For client review" notes. Off by default.
- `NEXT_PUBLIC_INDEXABLE=on` is for the launch build only. It lets search engines index the site and hides the sections marked "Proposed" (values, leadership, enquiry process, client references, case-study format, map note). Preview builds show them with that label.
- `NEXT_PUBLIC_FORM_ENDPOINT=<url>` sends enquiries as a JSON POST to that URL (fields: name, company, email, phone, type, message, privacy, language). While empty, the form validates and then says nothing was sent.

## Design

- This is the first design, chosen over later versions, with its colours moved to the client palette in `app/globals.css`. Gold is the accent. The logo keeps its own blue and green.
- The home hero (`components/Hero.tsx`) rotates through the three divisions, with tabs and a pause button.
- Page sections follow the order in the client's website structure document.
- The header, menus and animations are newer than that first design. Motion is in `app/globals.css` and `components/Motion.tsx`, and is switched off for visitors who ask for reduced motion.
- Type is Manrope and IBM Plex Sans Arabic.
- `npm run build` also runs `scripts/flatten-rsc.mjs`. Without it, a build made on Windows reloads the whole page on every link.

## Preview and share

`node serve.mjs` serves the built `out/` folder on http://127.0.0.1:4173.

## Before launch

**Client approval needed**

- Tagline "Diverse expertise. One trusted partner." (proposed, not an official slogan).
- All English copy, and the Arabic copy reviewed by a professional Arabic editor.
- Vision and mission (taken from the current website), and the proposed values.
- The three-step real estate enquiry process (drafted wording).
- Leadership details, project and client references, and social media links (none supplied yet).
- Phone, WhatsApp, fax, email and P.O. Box (taken from the current website). Opening hours are omitted because the current site shows two different sets.
- Al Mouj Muscat maintenance contracts, and On The Wood presence in Oman and Ajman.
- Photos: they come from the current website. Several look like stock or developer imagery, so confirm the right to use each one. The footer says some photography is illustrative. The frontage photo `fb-1.webp` shows identifiable people.
- A vector or high-resolution logo (the current file is 495 × 60 pixels).
- Privacy policy and terms (drafts).

**Technical work still open**

- Connect a form service with server-side validation, spam protection and routing by division. The hidden honeypot field alone is not enough.
- Add the office map once the location is confirmed.
- Add analytics, with consent, if wanted.
- `public/.htaccess` redirects the old `.php` pages on Apache hosting. Other hosts need their own redirect rules.
