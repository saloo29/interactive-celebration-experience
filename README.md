# Interactive Celebration Experience

An interactive celebration website built with Next.js, React, TypeScript, Tailwind CSS and Framer Motion. 
It includes a live birthday countdown, a 27-card flip reveal, a film-strip photo gallery, a video archive and a digital letter. 
The demo uses placeholder content and is designed to be customised for birthdays, anniversaries, weddings, quinceañeras and other occasions.

## Screenshots

![Intro screen](docs/screenshots/intro.png)
![Card reveal](docs/screenshots/cards.png)
![Video Memories](docs/screenshots/memories.png)
![Photo gallery](docs/screenshots/gallery.png)
![Letter](docs/screenshots/letter.png)


## Live Demo

- Countdown: https://interactive-celebration-experience.vercel.app/countdown
- Birthday experience: https://interactive-celebration-experience.vercel.app/happy-birthday-taylor

### Key Features

- **Interactive Countdown Microsite:** A separate pastel-themed birthday countdown experience with a live timer, animated decorations and interactive surprise reveal.
- **Countdown Preview Modes:** Dedicated preview routes to demonstrate both the pre-birthday countdown and post-countdown celebration states.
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


### Routes

The project includes two distinct interactive experiences:

| Route | Experience | Description |
|---|---|---|
| `/countdown` | The Countdown Club | A playful birthday countdown with a live timer and automatic birthday reveal. |
| `/countdown?preview=before` | Countdown Preview | Preview the experience before the birthday. |
| `/countdown?preview=after` | Birthday Preview | Preview the celebration screen after the countdown ends. |
| `/happy-birthday-taylor` | Interactive Birthday Experience | A cinematic birthday microsite featuring interactive cards, a film-strip gallery, video memories and a personalised letter. |

## How to Customise

1. **Text and content:** Open `data/birthday.ts` and change the name, date, card messages and letter text.
2. **Photos and videos:** Replace the files in `public/images/gallery` and `public/videos` with your own.
3. **Colours:** Edit the theme colours in `tailwind.config.ts`.
4. **Page URL:** Rename the `app/happy-birthday-taylor` folder to change the route.
5. **Preview:** Run `npm run dev` and open http://localhost:3000 to see your changes.

## Other Occasions

The same structure works for anniversaries, weddings, quinceañeras, graduations and other celebrations. 
Sections can be added, removed or reordered, and the colours, animations and content changed to fit the event. Custom versions are available through my Upwork profile.

## Project Structure

```text
interactive-celebration/
├── app/
│   ├── countdown/
│   │   └── page.tsx
│   ├── happy-birthday-taylor/
│   │   └── page.tsx
├── components/
|   |── BirthdayArchive.tsx
|   ├── CountdownPage.tsx
│   ├── BirthdayIntro.tsx
│   ├── BirthdayReasons.tsx
│   ├── OurLittleWorld.tsx
|   |── CursorEffect.tsx
|   |── IntroScreen.tsx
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
git clone https://github.com/saloo29/interactive-celebration-experience.git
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

## Design

A dark burgundy and near-black palette with warm ivory text and burnt-orange accents. Layouts use editorial-style typography and layered sections, with gallery layouts, spacing and type sizes adjusted for mobile.

## What This Project Demonstrates

- Date-based countdown logic and conditional rendering.
- URL-driven preview states that don't change the real countdown behaviour.
- Multiple separate experiences inside one Next.js app.
- Reusable React components and state-driven interactions.
- Animation sequences and transitions with Framer Motion.
- Responsive layouts with Tailwind CSS.
- Content kept separate from presentation logic.
- Integrating image and video assets into a web page.

## Project Status

Portfolio project.
- Integrating image and video assets into a multimedia web experience.

## Project Status

Portfolio project — actively maintained and refined.
