# Kothari Petrochemical Plant: Engineering Showcase Portal

A front-end web portal presenting multidisciplinary engineering studies and technical solutions associated with the **Kothari Petrochemical Plant, Chennai**, represented under **Fours EPCM Private Limited**.

Browse the high-level summary, then sign in to inspect the engineering modules, schematics, conceptual 3D plant model, workflow and visual gallery.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-r174-000000?logo=threedotjs&logoColor=white)

> **Note:** The images, schematics and 3D model are illustrative and conceptual. They are not photographs, drawings or scans of the actual facility. Sign-in is a client-side demo and does not protect any content.

## Contents

- [Engineering scope](#engineering-scope)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Architecture](#architecture)
- [Project structure](#project-structure)
- [Editing content](#editing-content)
- [Deployment](#deployment)
- [Limitations and roadmap](#limitations-and-roadmap)

## Engineering scope

| # | Module | Study type |
|---|--------|------------|
| 01 | Additional Wash Vessels and LPG / Polymer Recovery System | Detail engineering and HAZOP study |
| 02 | Cooling Water Network, Plant 1 and 2 | Detailed engineering study |
| 03 | Underground Cooling Water Inlet and Outlet Lines | Detailed engineering (underground) |
| 04 | Laser Scanning and 3D Modelling | Feasibility study |
| 05 | LPG Loading and Unloading Gantry Facilities | Feasibility study |

The portal describes the general study workflow in five stages: **Understand → Analyse → Design → Visualize → Validate**.

## Features

**Public site**
- Hero section with the project summary and sign-in call to action
- Company and contact sections
- Enquiry form that opens a pre-filled message in the visitor's email app
- Copy-to-clipboard for email and phone

**Signed-in portal**

| Tab | What it does |
|-----|--------------|
| Dashboard | Workspace summary and review progress for the five modules |
| Engineering Scope | Expandable module cards with focus areas, considerations and SVG schematics |
| 3D Plant Model | WebGL model with orbit and zoom, clickable units, exploded view, scan mode, auto-rotate and reset |
| Workflow | The five-stage study method |
| Visual Gallery | Category filters and a lightbox viewer |
| Review Notes | Add, edit, delete, search and filter notes; export to Markdown |
| Reference Register | Searchable index; copy or download a project brief (`.txt`) |

**Across the app**
- Portal search with `Ctrl/Cmd + K` or `/`
- Responsive layout
- Reduced-motion preference respected by the main animations

## Tech stack

| Area | Technology |
|------|------------|
| UI | React 19, TypeScript |
| Build tool | Vite 6 |
| Styling | Tailwind CSS 4 |
| 3D | Three.js with OrbitControls |
| Animation | Framer Motion, GSAP (ScrollTrigger) |
| Icons | Lucide React |
| Storage | `localStorage` and `sessionStorage` |

There is no backend, database or external API. Fonts load from Google Fonts.

## Getting started

### Prerequisites
- Node.js 20 or later
- npm

### Install and run

```bash
git clone https://github.com/AnirudhKashyab/internship-project.git
cd internship-project
npm ci
npm run dev
```

Open `http://localhost:5173`.

`npm ci` replaces the committed `node_modules` folder, which contains Windows-only binaries.

### Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build into `dist/` |
| `npm run preview` | Serve the production build locally |

### Demo sign-in

| Email | Password |
|-------|----------|
| `demo@foursepcm.com` | `FoursEPCM@2026` |

The **Auto-Fill** button on the sign-in page enters these. The demo check also accepts any validly formatted email with a password of six or more characters.

## Architecture

The app is a single-page application that runs entirely in the browser. It uses React state to switch between views instead of a router, so all screens share one URL.

### System overview

```mermaid
flowchart TD
    Main[main.tsx] --> App[App.tsx]
    App --> Auth[AuthProvider]
    Auth --> Shell[AppShell: view and tab state]

    Shell --> Landing[Landing page]
    Shell --> Login[Login page]
    Shell --> Portal[DashboardLayout]

    Portal --> Home[Dashboard]
    Portal --> Scope[Engineering Scope]
    Portal --> Model[3D Plant Model]
    Portal --> Flow[Workflow]
    Portal --> Gallery[Visual Gallery]
    Portal --> Notes[Review Notes]
    Portal --> Docs[Reference Register]

    Data[(projectData.ts)] -.-> Landing
    Data -.-> Portal
    Shell <--> Storage[(Browser storage)]
    Auth <--> Storage
```

### View flow

```mermaid
stateDiagram-v2
    [*] --> Landing: no saved session
    [*] --> Portal: saved session
    Landing --> Login: Sign in
    Login --> Landing: Back or Esc
    Login --> Portal: Success
    Portal --> Landing: Logout or view public site
    Landing --> Portal: Sign in while authenticated
```

### State and data

| Concern | Where it lives |
|---------|----------------|
| Session | `AuthContext.tsx` |
| Current view, active tab, focused 3D unit | `App.tsx` |
| Review statuses and notes | `App.tsx`, saved to `localStorage` |
| Modules, stages, gallery items, 3D unit details | `data/projectData.ts` |

| Storage key | Contents |
|-------------|----------|
| `fours_epcm_portal_session_v1` | Session (`localStorage` if "Keep session active" is ticked, otherwise `sessionStorage`) |
| `fours_epcm_module_reviews_v1` | Module review statuses |
| `fours_epcm_review_notes_v1` | Review notes |

Two sample notes appear on first use.

### Module and 3D linking

Each module has a `vizNodeId`, and each 3D unit has a `moduleId`. This lets a user jump from a module card to its unit in the model, and back again.

```mermaid
flowchart LR
    Card[Module card] -- vizNodeId --> Unit[3D unit]
    Unit -- moduleId --> Card
```

The 3D model is built in code from Three.js primitives, so there are no external model files. A raycaster handles hovering and clicking.

## Project structure

```text
internship-project/
├── public/                  # Favicon and images
├── src/
│   ├── components/
│   │   ├── dashboard/       # Portal layout, home, notes, register
│   │   ├── LandingPage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── EngineeringScopeSection.tsx
│   │   ├── ModuleSchematics.tsx
│   │   ├── PlantVisualization3D.tsx
│   │   ├── ProcessTimelineSection.tsx
│   │   ├── VisualGallerySection.tsx
│   │   └── ...              # Navbar, footer and UI effects
│   ├── context/AuthContext.tsx
│   ├── data/projectData.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── README.md                # Project documentation
```

## Editing content

Most project text is in `src/data/projectData.ts`: company details, the five modules, workflow stages, gallery items and 3D unit descriptions. Some headings and copy are written directly in the components.

## Deployment

Run `npm run build` and serve the `dist/` folder from any static host such as Vercel, Netlify or Nginx. Asset paths start at `/`, so hosting under a sub-path (for example GitHub Pages) requires setting `base` in `vite.config.ts` and updating the image paths.

## Limitations and roadmap

- [ ] Replace demo sign-in with server-side authentication
- [ ] Store notes and review statuses in a backend so they sync across devices
- [ ] Add URL routing for direct links to each tab
- [ ] Add automated tests and linting
- [ ] Add a `.gitignore` and remove `node_modules/` and `dist/` from version control
- [ ] Remove the unused `OverviewSection.tsx`

## Contact

**Fours EPCM Private Limited**
Ground Floor, New No. 29, Old No. 12, 9th Avenue, Ashok Nagar, Chennai 600 083, India

Website: [foursepcm.com](https://www.foursepcm.com/) · Email: bo@foursepcm.com · Phone: +91-72003-08476
