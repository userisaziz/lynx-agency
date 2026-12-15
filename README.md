# Lynx Services

Agency landing page for Lynx Services, built on the 8B boat tour template design
system, with all 25 ready-made designs shown as a browsable showcase.

- **Live site:** <https://lynx-agency-phi.vercel.app>
- **Contact:** 7204977240 · magnumpictures2017@gmail.com

## What is here

A Vite + React + TypeScript app.

```
index.html            Vite entry: head, fonts, motion gate, #root
src/main.tsx          React root
src/App.tsx           section order
src/components/       one file per section, plus Arrow, ArrowLink, Button
src/data/             templates, services, industries, included, faq, contact
src/motion/           the scroll and reveal kit, ported from the template
src/styles/           the template CSS, one file per section and scene
public/previews/      25 screenshots (1280×800) used as showcase thumbnails
public/templates/     the 25 unmodified 8B templates, one folder each
LICENSE               MIT, with the 8B copyright notice kept
CREDITS.md            templates, fonts, photos
vercel.json           Vite preset
```

The 25 designs in `public/templates/` are:

accountant, accounting-firm, app-landing-page, architecture, bike-rental,
birth-center, boat-tour, boutique-hotel, car-detailing, cheese-shop,
coding-school, construction-company, creative-agency, design-studio,
electric-scooter, event, fashion-brand, film-festival, hardware-store,
korean-restaurant, law-firm, modeling-agency, mortgage-broker,
motion-design-studio, repair-shop.

Each folder holds `index.html`, `index.gsap.html` (the GSAP build of the same
page), its `LICENSE`, and `CREDITS.md` where the original shipped one. They are
served as static files at `/templates/<slug>/index.html`.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check, then build to dist/
npm run preview  # serve dist/ on http://localhost:4173
```

The page and the templates load photos and fonts from CDNs, so they need a
network connection.

## Deploy

The repo is connected to the Vercel project `lynx-agency`, so a push to `main`
redeploys. To deploy by hand:

```bash
vercel --prod
```

## Sections

| Section | What it holds |
| --- | --- |
| Opening | Statement, three photo chips, one call to action, the 25-design fact |
| Templates | 9 category filters and 25 cards, each linking to its live preview |
| Services | Template build, custom design, launch and handover |
| Industries | Eight trades, with the designs that cover each |
| Included | What every build ships with |
| FAQ | Six questions, plus a call card |
| Contact | Three-field form that opens a pre-filled email, phone and email |
| Footer | Library, services and contact links |

## Editing

Copy lives in `src/data/`: the showcase cards in `templates.ts`, the three
services in `services.ts`, the phone number and email in `contact.ts`.

Colours and type are variables in `src/styles/tokens.css`. Orange
(`--color-5`) is the only accent and is kept for hover fills and focus outlines.

To add or remove a design from the showcase, add an entry to `templates` in
`src/data/templates.ts` and drop its screenshot in `public/previews/`. The
count label, the filters and the cards all read from that array.

## Before going live

- The three service descriptions in `src/data/services.ts` were written from the
  brief ("agency + template library") and are not confirmed copy. Read them and
  change what does not match what you sell.
- The FAQ answers state that pricing is quoted per build and that the client
  owns the site. Confirm both.
- The 22 photographs are reused from the boat tour template, which records no
  photographer names. See `CREDITS.md` for the list and how to add attribution.
- The contact form has no backend: it opens the visitor's mail client with the
  message pre-filled. Point it at Formspree, Netlify Forms or your own endpoint
  if you want submissions to arrive without a mail client.

## Licence

MIT. The page is derived from the 8B boat tour template, Copyright (c) 2026 8B
(<https://8b.com>); that notice is kept in `LICENSE`, in the header comment of
`index.html` and in the footer. Each folder in `public/templates/` carries its
own licence file.
