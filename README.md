# UChicago Neutrino Group website

Built with [Astro](https://astro.build). All content lives in plain text files, so you can edit it in the GitHub web editor (press `.` on the repo page, or use the pencil icon). Every push to `main` redeploys the site via GitHub Pages.

## Common updates

| To do this | Edit this |
|---|---|
| Post news | Add a Markdown file to `src/content/news/` (copy an existing one; `title` and `date` go at the top) |
| Show thumbnails on the News page | In the news file's top section, list photos under `thumbnails:` (see the existing news files); photos live in `src/assets/news/` |
| Add a person | Add an entry to `src/data/people.yml`; optional photo goes in `public/people/` |
| Add a paper | Add an entry to `src/data/publications.yml` |
| Change research blurbs | `src/data/research.yml` |
| Edit Join / Contact text | `src/pages/join.astro`, `src/pages/contact.astro` |

YAML tip: put text containing a colon in quotes.

## Local preview

```bash
npm install
npm run dev
```

## Deploying

1. Repo Settings > Pages > Source: **GitHub Actions**.
2. Merge to `main`. The site appears at `https://<user>.github.io/nuchicago-website/`.
3. To use a custom domain, set `site` in `astro.config.mjs` and remove `base`.
