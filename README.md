# 🚢 Abugem Logistics Co. (SL) Ltd

[![Status](https://img.shields.io/badge/status-active-brightgreen)]()
[![Tech](https://img.shields.io/badge/built%20with-React%2018-61dafb?logo=react)]()
[![Styling](https://img.shields.io/badge/styling-TailwindCSS-38bdf8?logo=tailwindcss)]()
[![Animation](https://img.shields.io/badge/animation-Framer%20Motion-e91e63)]()
[![PWA](https://img.shields.io/badge/PWA-enabled-orange)]()
[![License](https://img.shields.io/badge/license-proprietary-red)]()

> **Your Trusted Partner in Global Shipping and Supplies** — connecting Sierra Leone to the world.

---

## 📋 Table of Contents

- [About](#about)
- [Live Features](#live-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Pages & Functionality](#pages--functionality)
- [Known Issues Fixed](#known-issues-fixed)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [Contact](#contact)

---

## About

**Abugem Logistics Co. (SL) Ltd** is a full-featured marketing and operations website for a Sierra Leone-based freight forwarding and logistics company. The site enables customers to track shipments, request quotes, browse services, and contact the team — all from a fast, mobile-friendly single-page application.

---

## Live Features

| Feature | Description |
|---|---|
| 🏠 **Home Page** | Hero with inline shipment tracking search |
| 🔍 **Track & Trace** | Waybill lookup with animated progress timeline |
| 🚚 **Services** | 6 service cards with imagery and descriptions |
| 🏢 **About Us** | Company story, mission, vision, and values |
| 📬 **Contact** | Validated form with submission state + HQ info |
| 📱 **PWA** | Installable on mobile via `manifest.json` |
| 🎨 **Animations** | Scroll-triggered fade-ins via Framer Motion |
| 📐 **Responsive** | Mobile-first layout with hamburger menu |

---

## Tech Stack

| Layer | Technology |
|---|---|
| **UI Framework** | [React 18](https://react.dev) (via CDN, no build step) |
| **Transpiler** | [Babel Standalone](https://babeljs.io/docs/babel-standalone) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com) (CDN) |
| **Animations** | [Framer Motion 10](https://www.framer.com/motion/) |
| **Fonts** | [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts |
| **Icons** | Custom inline SVG (Lucide-style) |
| **Images** | [Unsplash](https://unsplash.com) (free-tier CDN) |
| **PWA** | Web App Manifest (`manifest.json`) |

> ⚠️ **No build toolchain required.** Open `index.html` directly in a browser or deploy to any static host.

---

## Project Structure

```
abugem-logistics/
├── index.html          # Main application (React SPA, all-in-one)
├── manifest.json       # PWA manifest for installability
├── README.md           # This file
└── icons/              # (Recommended) Add proper favicon & app icons here
    ├── favicon.ico
    ├── icon-192.png
    └── icon-512.png
```

---

## Getting Started

### Option 1 — Open Directly (No Install)
```bash
# Just open in your browser
open index.html
```

### Option 2 — Local Dev Server (Recommended)
Using Python (built-in):
```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

Using Node.js:
```bash
npx serve .
# Open http://localhost:3000
```

Using VS Code:
- Install the **Live Server** extension, then right-click `index.html` → **Open with Live Server**

### Option 3 — Deploy to GitHub Pages
```bash
# 1. Push files to a GitHub repo
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/abugem-logistics.git
git push -u origin main

# 2. Go to repo Settings → Pages → Source: Deploy from branch (main / root)
# 3. Your site will be live at: https://YOUR_USERNAME.github.io/abugem-logistics/
```

---

## Pages & Functionality

### 🏠 Home (`activePage === 'home'`)
- Full-screen hero with background image overlay
- Inline waybill tracking input — on submit, pre-fills the Track page and navigates automatically
- "Why Choose Abugem" section with feature list
- CTA section linking to the Contact page

### 🔍 Track & Trace (`activePage === 'track'`)
- Accepts waybill numbers (e.g. `ABU-8821`)
- States: `idle` → `loading` → `success` or `error`
- Type any ID containing `ERR` (e.g. `ABU-ERR`) to trigger the "not found" error state
- Animated progress bar + shipment timeline on success
- Sidebar with map preview card and shipment detail panel

### 🚚 Services (`activePage === 'services'`)
Six service categories with hover-animated cards:
1. Containers and cargo shipping
2. Clearing and forwarding services
3. Stationery and office supplies
4. Building materials and construction support
5. General supplies
6. Machines, trucks and trailers

### 🏢 About Us (`activePage === 'about'`)
- Company origin story
- Mission, Vision, and Values cards

### 📬 Contact (`activePage === 'contact'`)
- Controlled form with fields: First Name, Last Name, Phone, Email, Subject, Message
- Client-side validation (required fields + email format)
- Submission states: `idle` → `submitting` (spinner) → `success` (confirmation)
- HQ address, phone numbers, and email
- "View on Google Maps" button linking to Freetown, Sierra Leone

---

## Known Issues Fixed

The following bugs were identified and resolved in this version:

| # | Issue | Fix Applied |
|---|---|---|
| 1 | `useRef` imported but never used | Removed from destructure |
| 2 | `animate-blob` CSS class undefined — blobs don't animate | Added `@keyframes blob` + `.animate-blob` CSS |
| 3 | `animation-delay-2000` class undefined | Added `.animation-delay-2000` CSS rule |
| 4 | "View on Google Maps" button non-functional (no href/onClick) | Added `window.open()` to Google Maps URL |
| 5 | "Live Map View" card click does nothing | Added `window.open()` handler |
| 6 | "Client Login" card click does nothing | Added `navigate('contact')` handler |
| 7 | Contact form inputs all uncontrolled (no state) | Converted to fully controlled form with `useState` |
| 8 | No form validation or `required` attributes | Added required validation + email format check |
| 9 | Phone field missing from contact form | Added Phone field with validation |
| 10 | `simulateSearch` defined after `useEffect` that calls it | Refactored with `useCallback` and correct dependency order |
| 11 | `Plane` icon defined but never used | Removed from `ICONS_MAP` |
| 12 | PWA manifest icons use Unsplash photo URLs (not real icons) | Added note in manifest + placeholder guidance |
| 13 | No `<link rel="icon">` favicon in `<head>` | Added favicon link tag |

---

## Deployment

This is a **zero-build static site** — deploy anywhere that serves HTML files:

| Platform | Steps |
|---|---|
| **GitHub Pages** | Push to repo → Settings → Pages → Deploy from `main` |
| **Netlify** | Drag & drop the project folder to [netlify.com/drop](https://app.netlify.com/drop) |
| **Vercel** | `npx vercel` in the project directory |
| **cPanel / Shared Hosting** | Upload files via FTP to `public_html/` |

> 💡 For production, replace Unsplash images with self-hosted images to avoid rate limits.

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add: your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request


---

*© 2025 ABUGEM LOGISTICS CO. (SL) LTD. All rights reserved.*
