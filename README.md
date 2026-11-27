# ideonate.com

Static site built with [Astro](https://astro.build/) and deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `master`.

- Page sections: `src/components/`
- Advisory projects: one markdown file each in `src/content/projects/` (lowest `order` shows first)
- Site-wide details (email, social links, description): `src/site.ts`
- Images and static files: `public/`

Local preview: `npm install`, then `npm run dev`.
