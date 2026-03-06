# Ascencia Malta – Static React Website

A static 3-page frontend website built with **React**, recreating the [Ascencia Business School Malta](https://www.ascencia-business-school.mt/) site with a fresh UI theme.

# Deployed Link
https://angel-portal-lac.vercel.app/

## Pages

- **Home** – Hero section, programme grid, about preview, Why Floriana highlights, director's message, campus cards, partners, news, and CTA banner.
- **About Us** – Hero banner, pedagogy overview, mission statement, core values, tutors section, partners, and CTA.
- **Contact** – Page banner, contact form (static, no backend), contact info sidebar, and CTA.

## Tech Stack

- **React 19** (functional components, hooks)
- **React Router v7** (client-side routing)
- **React Icons** (Lucide + Font Awesome icon sets)
- **Vanilla CSS** (CSS custom properties, Flexbox, Grid)
- No UI frameworks (no Bootstrap, Tailwind, MUI, etc.)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v16 or later
- npm (comes with Node.js)

### Installation

```bash
git clone <repository-url>
cd angel-portal
npm install
```

### Development

```bash
npm start
```

Opens the app at [http://localhost:3000](http://localhost:3000).

### Production Build

```bash
npm run build
```

Outputs optimised static files to the `build/` folder, ready for deployment.

## Project Structure

```
src/
├── components/
│   ├── layout/        Header, Footer, PageBanner, ScrollToTop
│   ├── home/          HeroSection, ProgramsSection, AboutPreview,
│   │                  WhyFloriana, DirectorMessage, Campuses,
│   │                  Partners, NewsSection, CTABanner
│   ├── about/         AboutHero, Pedagogy, Mission, Values, Tutors
│   └── contact/       ContactForm, ContactInfo
├── pages/             HomePage, AboutPage, ContactPage
├── styles/            global.css (variables, reset, utilities)
├── App.js             Router + layout shell
└── index.js           Entry point
```

## Responsive Design

Fully responsive across three breakpoints using vanilla CSS media queries:

| Breakpoint | Target        |
|------------|---------------|
| < 768px    | Mobile        |
| 768–1024px | Tablet        |
| > 1024px   | Desktop       |


## License

This project is for educational/assignment purposes only.
