# Interactive Celebration Experience

A cinematic, interactive microsite designed to turn a personal celebration into an immersive digital experience.

Built with **Next.js, React, TypeScript, Tailwind CSS and Framer Motion**, this project explores expressive frontend design through animated transitions, interactive content, motion-driven galleries and responsive layouts.

## Overview

The experience takes visitors through a series of thoughtfully designed sections, combining visual storytelling with interactive elements.

### Key Features

- **Animated Introduction:** An immersive opening screen with an interactive entry experience.
- **Cinematic Reveal:** Animated transitions and typography introducing the celebration.
- **Interactive Memory Cards:** 27 individual cards with flip interactions and progress tracking.
- **Animated Photo Gallery:** A vertically scrolling film-strip-inspired gallery with hover interactions.
- **Video Memory Archive:** A curated collection of video moments with accompanying captions.
- **Personalised Letter:** A dedicated closing section to complete the experience.
- **Responsive Design:** Layouts and interactions adapted for desktop and mobile screens.
- **Motion Design:** Smooth animations and transitions powered by Framer Motion.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React | Component-based UI development |
| TypeScript | Type-safe application development |
| Tailwind CSS | Responsive styling and UI design |
| Framer Motion | Animations and interactive transitions |

## Project Structure

```text
interactive-celebration/
├── app/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── BirthdayIntro.tsx
│   ├── BirthdayReasons.tsx
│   ├── OurLittleWorld.tsx
│   └── BirthdayLetter.tsx
├── data/
│   └── birthday.ts
├── public/
│   ├── images/
│   │   └── gallery/
│   └── videos/
├── package.json
└── README.md
```

*The structure above highlights the main application areas; individual files may vary.*

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate into the project:

```bash
cd interactive-celebration-experience
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

To create a production build:

```bash
npm run build
```

To run the production application locally:

```bash
npm run start
```

##  Design Approach

The visual direction combines a deep burgundy and near-black palette with warm ivory typography and burnt-orange accents.

The experience uses cinematic imagery, editorial typography, layered compositions and subtle motion to create an immersive visual narrative.

## Responsive Experience

The interface is designed to adapt across desktop and mobile viewports, with adjustments to gallery layouts, typography, spacing and interactive elements.

## What This Project Demonstrates

- Building reusable, component-based interfaces with React.
- Creating interactive experiences using React state.
- Implementing animation sequences and transitions with Framer Motion.
- Developing responsive layouts with Tailwind CSS.
- Organising content separately from presentation logic.
- Integrating image and video assets into a multimedia web experience.

## Project Status

Portfolio project — actively maintained and refined.

---

**Built with creativity and code.**