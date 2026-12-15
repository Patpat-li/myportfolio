# Portfolio (Next.js + Tailwind CSS)

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Customize
- `app/page.tsx`: your name, headline, bio, skills, contact links
- `data/projects.ts`: your projects (title, description, tags, demo and GitHub links)
- `app/globals.css`: colors for light and dark mode
- `public/resume.pdf`: put your résumé here (create the `public` folder)
- `app/layout.tsx`: page title and description

## Deploy
Push to GitHub, then import the repo on https://vercel.com (free). It detects Next.js automatically.
