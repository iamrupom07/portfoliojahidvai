# JahidulSpark Personal Portfolio

A responsive personal portfolio for **Md. Jahidul Islam**, built with Next.js and TypeScript. The visual direction uses a warm editorial palette, bold typography, Jahidul's real work and subtle motion throughout the experience.

## Features

- Responsive personal portfolio layout
- Animated hero, scroll reveals and hover interactions
- Filterable portfolio section
- Mobile navigation
- Accessible semantic structure and reduced-motion support
- SEO metadata and responsive image handling
- Direct links to Fiverr, social profiles, email and phone

## Project structure

```text
app/
  globals.css          Global visual system, responsive styles and motion
  layout.tsx           Metadata and document shell
  page.tsx             Homepage composition
components/
  layout/              Header and footer
  sections/            Hero, about, work, services, feedback and contact
  ui/                  Reusable interaction components
data/
  site.ts              Navigation, services, project and social content
public/
  images/              Portrait and existing portfolio artwork
```

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Customize

Most text, links, services and project entries are centralized in `data/site.ts`. The main palette and typography variables are at the top of `app/globals.css`.
