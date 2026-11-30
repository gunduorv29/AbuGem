# 🚢 Abugem Logistics Co. (SL) Ltd

> **Your Trusted Partner in Global Shipping and Supplies** — connecting Sierra Leone to the world.

Abugem Logistics Co. (SL) Ltd is a Sierra Leone-based freight-forwarding and logistics company website. This repository contains the React application and its Vite/TypeScript build setup.

## Features

- Home page with an inline waybill lookup entry point.
- Track & Trace states: idle, loading, success, and not-found error.
- Six logistics and supply service cards.
- Company story, mission, vision, and values.
- Contact form with required-field and email validation, submission state, and headquarters information.
- Google Maps links for the Freetown office and map preview.
- Responsive mobile navigation, motion effects, and PWA manifest.

> **Important behavior note:** The original site does not connect to a shipment database or submit contact messages to a server. The existing tracking lookup and contact submission are client-side demonstrations (including the original `ERR` test behavior); this migration preserves that behavior and does not imply real shipment tracking or message delivery.

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS 3
- React Router (hash-based navigation for static hosting compatibility)
- Framer Motion (retained for the original animation behavior)
- Lucide React icons

## Project structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.cjs
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── public/
│   ├── icon.svg
│   └── manifest.json
└── src/
    ├── App.tsx
    ├── main.tsx
    ├── styles.css
    ├── components/
    │   ├── Footer.tsx
    │   ├── Navbar.tsx
    │   └── PageHero.tsx
    └── pages/
        ├── AboutPage.tsx
        ├── ContactPage.tsx
        ├── HomePage.tsx
        ├── ServicesPage.tsx
        └── TrackingPage.tsx
```

## Development

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production output is written to `dist/`. Deploy the contents of `dist/` to a static host. Hash-based routes support direct navigation on hosts without SPA rewrite rules. Vite uses a relative base to support project-site paths such as GitHub Pages.

## Deployment (GitHub Pages)

The site must be published from the **build output**, never from the repository root. The root `index.html` is only a Vite entry template: it loads `/src/main.tsx`, a TypeScript file that browsers refuse to execute, so serving the repository root shows a blank page.

`.github/workflows/deploy.yml` builds the project on every push to `main` and publishes `dist/` through GitHub Actions:

1. Commit `package-lock.json`; the workflow runs `npm ci`, which requires a lockfile.
2. In the repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**. The default "Deploy from a branch → `main` / `/ (root)`" publishes the unbuilt source and renders a blank page.
3. Push to `main` and follow the "Deploy to GitHub Pages" workflow run; the site is served from `https://<user>.github.io/AbuGem/`.

`vite.config.ts` keeps `base: './'`, so the same `dist/` works from a project path or a custom domain. `manifest.json` and `icon.svg` live in `public/`, so they are copied to the site root verbatim and the manifest's relative icon path keeps resolving.

## Manual smoke checks

1. Open each navigation route on desktop and a narrow mobile viewport; open/close the mobile menu and verify its links.
2. Submit `ABU-8821` from the home tracker; verify prefilled tracking, loading, and the demonstration shipment result. Submit an ID containing `ERR` to verify the not-found state.
3. Try empty and malformed contact form values, submit a valid form, and use “Send another message”. The success message is local-only.
4. Open both Google Maps links and verify the external destination.
5. Install the project dependencies and run the production build before deployment.
