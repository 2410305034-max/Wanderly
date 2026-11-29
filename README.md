# Wanderly

**Live Demo:** https://wanderly-a1.vercel.app  
**GitHub Repository:** https://github.com/2410305034-max/Wanderly

Wanderly is a responsive travel-discovery landing page built as a frontend-only college project. It helps visitors explore curated trip ideas, filter destinations, compare trip highlights, and interact with a polished single-page interface.

> **Note:** This repository contains only the frontend. Backend integration is being developed separately by another team member and is not part of this repository.

## Table of Contents

- [Project Overview](#project-overview)
- [Project Architecture](#project-architecture)
- [Frontend Architecture](#frontend-architecture)
- [Technology Stack](#technology-stack)
- [Features](#features)
- [Installation and Setup](#installation-and-setup)
- [Backend Information](#backend-information)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)

## Project Overview

### What Wanderly Is

Wanderly is a React and Vite single-page application that presents travel packages through a visual catalog. The project focuses on frontend design, component structure, responsive layout, client-side filtering, and interactive UI states.

### Main Purpose and Objectives

- Present a professional travel landing page for a college frontend assessment.
- Demonstrate component-based React development.
- Provide a responsive experience across desktop, tablet, and mobile screens.
- Showcase client-side search, filtering, modal details, theme switching, and carousel behavior.
- Maintain clean separation between UI components and static data.

### Problems It Aims to Solve

| Problem | Wanderly's Frontend Approach |
| --- | --- |
| Trip information is hard to scan | Cards show destination, country, nights, rating, price, description, and highlights. |
| Visitors need to find a relevant trip quickly | Category chips and a text search filter the static trip list instantly. |
| Long pages are difficult to navigate | Sticky navigation, smooth scrolling, a scroll progress bar, and a back-to-top button guide the user. |
| Interface comfort differs by user | Light/dark theme toggle with system-preference default and local persistence. |
| Marketing pages can feel static | Testimonial carousel, reveal animations, hover states, and an interactive trip dialog add engagement. |

### Target Users

- Travellers looking for inspiration and curated trip ideas.
- Students and reviewers evaluating a frontend college project.
- Portfolio visitors reviewing React component design and responsive UI work.

## Project Architecture

```text
Wanderly/
├── .gitignore
├── DEPLOYMENT-STEPS.txt
├── README.md
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── styles.css
│   ├── components/
│   │   ├── DestinationDialog.jsx
│   │   ├── Destinations.jsx
│   │   ├── Features.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Icons.jsx
│   │   ├── Newsletter.jsx
│   │   └── Testimonials.jsx
│   └── data/
│       └── destinations.js
└── submission/
    └── make_pdf.py
```

Generated folders such as `node_modules/` and `dist/`, along with `submission/*.pdf`, are ignored by Git and are not part of the source tree above.

### Frontend Flow

```text
index.html
  │  loads /src/main.jsx
  ▼
src/main.jsx
  │  creates React root and renders <App /> inside StrictMode
  ▼
src/App.jsx
  │  owns theme, category, query, visible count, selected trip, scroll state
  ├── Header.jsx ......... navigation, menu, theme, scroll progress
  ├── Hero.jsx ........... hero copy and destination search
  ├── Destinations.jsx ... category chips, cards, save hearts, show more
  ├── DestinationDialog .. trip detail modal and local confirmation
  ├── Features.jsx ....... why-Wanderly cards and statistics
  ├── Testimonials.jsx ... rotating story carousel
  ├── Newsletter.jsx ..... client-side email validation
  └── Footer.jsx ......... links, social links, copyright
```

Data stays inside the frontend: `src/data/destinations.js` supplies the trip catalog and testimonials, while `src/styles.css` styles every section. There is no routing library and no backend in this repository.

### What Each Area Owns

| Area | Files | Responsibility |
| --- | --- | --- |
| Entry point | `index.html`, `src/main.jsx` | HTML shell, fonts, favicon, and React mount. |
| State and layout | `src/App.jsx` | Shared UI state and page composition. |
| Sections | `src/components/*.jsx` | Reusable visible sections of the landing page. |
| Static content | `src/data/destinations.js` | Trips, categories, and sample testimonials. |
| Styling | `src/styles.css` | Theme tokens, responsive grids, animations, and focus states. |
| Local submission helper | `submission/make_pdf.py` | Generates a one-page PDF with the submission links. |

### Important Files and Folders

| Path | Purpose |
| --- | --- |
| `.gitignore` | Excludes dependencies, build output, logs, environment files, and submission PDFs from Git. |
| `DEPLOYMENT-STEPS.txt` | Local notes for building and deploying the frontend. |
| `index.html` | HTML shell, page metadata, Google Fonts links, favicon link, `#root` element, and the module script that starts the app. |
| `package.json` | Project metadata, npm scripts, React dependencies, and Vite tooling. |
| `package-lock.json` | Locked dependency tree used for reproducible installs. |
| `vite.config.js` | Vite configuration with the React plugin enabled. |
| `public/favicon.svg` | Local SVG favicon used by the browser tab. |
| `src/main.jsx` | Mounts `App` into `#root` using React StrictMode and imports global CSS. |
| `src/App.jsx` | Owns shared UI state and composes the header, hero, destinations, features, testimonials, newsletter, footer, back-to-top button, and trip dialog. |
| `src/styles.css` | All global styling: design tokens, light/dark themes, grids, animations, responsive breakpoints, and accessibility helpers. |
| `src/components/` | Reusable UI sections that each handle one part of the landing page. |
| `src/data/destinations.js` | Static trip catalog, category list, and sample testimonials used by the UI. |
| `submission/make_pdf.py` | Local Python helper that generates a simple one-page submission PDF containing repository and deployment links. |

### Component Responsibilities

| File | Responsibility |
| --- | --- |
| `Header.jsx` | Sticky navigation, mobile menu, theme toggle, smooth-scroll links, "Plan a trip" action, and scroll progress bar. |
| `Hero.jsx` | Hero copy, trust indicators, decorative visual, and the search form that starts trip filtering. |
| `Destinations.jsx` | Category chips, destination search, result count, trip cards, local save hearts, empty state, and show-all expansion. |
| `DestinationDialog.jsx` | Native modal showing trip highlights, price, close controls, and a local confirmation state. |
| `Features.jsx` | "Why Wanderly" panel with four value cards and three static statistics. |
| `Testimonials.jsx` | Rotating testimonial card with dots and previous/next controls. |
| `Newsletter.jsx` | Email form with client-side validation and local success/error messages. |
| `Footer.jsx` | Brand information, social/mail links, grouped footer links, call to action, and copyright year. |
| `Icons.jsx` | Reusable inline SVG icon components used throughout the interface. |

## Frontend Architecture

The application is a single-page React app with no routing library.

- `main.jsx` creates the React root and renders `App` inside `React.StrictMode`.
- `App.jsx` holds shared state for theme, active category, search query, visible trip count, selected trip, and back-to-top visibility.
- Parent-to-child callbacks keep filtering and modal state synchronized across `Hero`, `Destinations`, and `DestinationDialog`.
- `Destinations.jsx`, `Features.jsx`, and `Footer.jsx` read their content from module-local or static arrays; none of it is fetched from a server.
- Section navigation uses anchor IDs such as `#destinations`, `#why-us`, `#stories`, and `#newsletter` with smooth scrolling.
- Reveal-on-scroll behavior is handled by `IntersectionObserver` in `App.jsx`.
- Theme preference is written to `localStorage` under the key `wanderly-theme`.

## Technology Stack

| Layer | Technology | Where It Is Used |
| --- | --- | --- |
| Markup | HTML5 | `index.html` defines metadata, fonts, favicon, and the root container. |
| Styling | CSS3 | `src/styles.css` contains custom properties, responsive grids, animations, and dark-theme overrides. |
| Language | JavaScript ES modules | `.jsx` files and `"type": "module"` in `package.json`. |
| UI Library | React 19, React DOM 19 | Component rendering and state management in `src/`. |
| Build Tool | Vite 6 | Dev server, production build, and preview scripts. |
| React Plugin | `@vitejs/plugin-react` 4.3.4 | Configured in `vite.config.js`. |
| Package Manager | npm | Dependency installation and script execution. |
| Typography | Google Fonts | Fraunces for headings and Plus Jakarta Sans for body text, loaded in `index.html`. |
| Imagery | Unsplash URLs and inline SVG | Trip/hero photos are remote; favicon and icons are local SVG markup. |
| Browser APIs | `localStorage`, `matchMedia`, `IntersectionObserver`, `<dialog>`, `scrollIntoView` | Theme persistence, system theme detection, reveal animations, trip modal, and smooth scrolling. |

There is no TypeScript, Tailwind CSS, component library, router, test runner, or lint configuration in this repository.

## Features

| Feature | What It Does |
| --- | --- |
| Responsive landing page | Adapts the layout for desktop, tablet, and mobile widths using CSS media queries. |
| Sticky header and mobile menu | Keeps navigation available and collapses links into a toggleable menu on small screens. |
| Scroll progress and back-to-top | Shows reading progress and reveals a smooth-scroll button after 500 px. |
| Light/dark theme | Starts from system preference or saved choice, then persists the selection locally. |
| Hero search | Trims the typed query, resets filters, scrolls to trips, and applies the search. |
| Trip catalog | Displays eight hard-coded trips with category, rating, country, nights, description, and price. |
| Category filtering | Filters the catalog by All trips, Mountains, Beaches, Cities, or Nature. |
| Text search | Searches trip name, country, category, and tag without a page reload. |
| Progressive display | Shows six trips initially and expands the list in place with "Show all". |
| Empty state | Offers a reset action when no trip matches the current search. |
| Local save hearts | Adds or removes a trip from a component-local saved list and updates the result line. |
| Trip detail dialog | Opens a native modal with highlights, price, and a local "Request sent" confirmation. |
| Why Wanderly section | Presents four value cards and three static statistics. |
| Testimonials carousel | Shows three sample stories with auto-advance, dots, and arrow controls. |
| Newsletter form | Validates an email address with a regular expression and shows local status text. |
| Footer links | Includes anchor links, external social links, and a `mailto:` contact link. |
| Accessibility helpers | Includes a skip link, screen-reader labels, ARIA state, visible focus styles, and reduced-motion support. |

All trip data, testimonials, statistics, and confirmation messages are static sample content rendered in the browser. Saved trips, newsletter submissions, and trip requests are not persisted or sent anywhere.

## Installation and Setup

### Prerequisites

- Node.js and npm installed on your machine.
- Git installed to clone the repository.

### Run Locally

```bash
git clone https://github.com/2410305034-max/Wanderly.git
cd Wanderly
npm install
npm run dev
```

Open the local URL printed by Vite in the terminal, usually `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

`npm run build` creates the optimized `dist/` folder. `npm run preview` serves that build locally for a production-style check.

No environment variables are required to run this frontend.

## Backend Information

This GitHub repository contains **only the frontend**.

- The backend is being developed separately by another team member.
- No API endpoints, server code, database, authentication, or environment configuration are present here.
- No frontend feature currently fetches or writes backend data.
- The trip dialog confirmation, newsletter success message, and save hearts are local React state only.
- The only value stored in the browser is the selected light/dark theme.

Backend integration must be added and verified separately before claiming live trip data, saved trips, subscriptions, or submitted trip requests.

## Screenshots

No screenshot files are included in this repository yet. Add real images under `screenshots/` and replace the placeholder paths below.

### Homepage Hero

![Homepage hero placeholder](screenshots/01-homepage-hero.png)

### Destination Catalog

![Destination catalog placeholder](screenshots/02-destinations.png)

### Trip Detail Dialog

![Trip detail dialog placeholder](screenshots/03-trip-dialog.png)

### Testimonials Section

![Testimonials placeholder](screenshots/04-testimonials.png)

## Future Enhancements

The items below are **planned ideas only** and are **not implemented** in the current project.

- Connect the frontend to the separately developed backend once its API is available.
- Replace static trip data with API-driven results.
- Persist saved trips and newsletter submissions through a verified service.
- Add real routing for individual trip pages and company information pages.
- Add automated tests, linting, and CI checks.
- Add a real booking or enquiry workflow backed by the API.
- Replace remote image dependencies with optimized local assets.
- Add user accounts only if the product requirements and backend support them.
