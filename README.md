# Al Danube website

Bilingual (English / Arabic, right-to-left) corporate website sample for Al Danube Trading & Technical Services LLC, Muscat.

## Pages

- `/en`, `/ar`: homepage
- `/[lang]/facilities-management`, `/[lang]/real-estate`, `/[lang]/food-beverage`: division pages

## Run locally

```bash
npm install
npm run build
python3 -m http.server 3100 --directory out
```

Open http://localhost:3100 (you are sent to `/en/`, or to `/ar/` if your browser prefers Arabic).

The build writes plain static files to `out/`, so the site can be hosted on GitHub Pages, Cloudflare Pages, cPanel or any CDN. To host it in a sub-folder, set `BASE_PATH` before building, for example `BASE_PATH=/al-danube-website-demo npm run build`.

## GitHub Pages

`.github/workflows/pages.yml` builds and publishes the site on every push to `main`. In the repository settings, Pages must use "GitHub Actions" as its source.

## Where things live

- `src/content/en.ts`, `src/content/ar.ts`: all page text (edit wording here)
- `src/components/`: page sections (hero, divisions, enquiry form, footer…)
- `src/app/[lang]/`: routes
- `public/images/`: photos and logo

## Notes

- Photos are Unsplash stock imagery for the sample. Replace them with Al Danube's own photography.
- The enquiry form validates input but does not send messages yet.
- The Arabic copy is a draft and needs review by a native speaker.
