# Bayu Setiawan — Portfolio

Personal portfolio website built with React, TypeScript, Vite, and Tailwind CSS. Hosted on Vercel.

## Development

```bash
bun install
bun run dev
```

## Build & checks

```bash
bun run build
bun run lint
bun run preview
```

The production build is output to `dist/`.

## Content

All portfolio content lives in `src/data/portfolioData.ts`:

- `socials` — GitHub and LinkedIn profile links
- `skills` — skill list and icons
- `certifications` — certificate images in `public/cert/`
- `experiences` — work, project, internship, and community experience
- `projects` — project cards, GitHub links, and preview links (Figma, website, app, backend)

Static assets are stored in `public/`:

- `public/cert/` — certificates
- `public/cv/` — downloadable CV
- `public/icons/` — icons and tech stack logos
- `public/images/` — hero image and decorative assets
- `public/porto/` — project thumbnails

## Deployment

Deployed on Vercel as a static Vite site:

- Build command: `bun run build`
- Output directory: `dist`
