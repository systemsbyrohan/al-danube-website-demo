# Al Danube website

Bilingual (English / Arabic, right-to-left) corporate website sample for Al Danube Trading & Technical Services LLC, Muscat.

## Pages

- `/en`, `/ar`: homepage
- `/[lang]/facilities-management`, `/[lang]/real-estate`, `/[lang]/food-beverage`: division pages

## Run locally

```bash
npm install
npm run build
npx next start -p 3100
```

Open http://localhost:3100 (you are redirected to `/en`, or to `/ar` if your browser prefers Arabic).

## Where things live

- `src/content/en.ts`, `src/content/ar.ts`: all page text (edit wording here)
- `src/components/`: page sections (hero, divisions, enquiry form, footer…)
- `src/app/[lang]/`: routes
- `public/images/`: photos and logo

## Notes

- Photos are Unsplash stock imagery for the sample. Replace them with Al Danube's own photography.
- The enquiry form validates input but does not send messages yet.
- The Arabic copy is a draft and needs review by a native speaker.
