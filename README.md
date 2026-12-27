# Shubham Gupta — Portfolio

Personal portfolio website of **Shubham Gupta**, AI-Enabled Backend Engineer (Backend · SaaS · LLM Applications).

Built with React. All site content lives in one file, `src/portfolio.js`, and the theme colors live in `src/_globalColor.scss`.

- GitHub: [im-shubhamgupta](https://github.com/im-shubhamgupta)
- LinkedIn: [shubham-gupta-200761191](https://www.linkedin.com/in/shubham-gupta-200761191)
- Email: shubhamkumargupta8@gmail.com

<p align="center">
  <img src="docs/screenshot.png" alt="Portfolio homepage screenshot" width="900" />
</p>

## Run project

npm start dev   //run project locally
npm run dev:api  //download resume



## Table of Contents
- [Sections](#sections)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Updating Content](#updating-content)
- [Deployment](#deployment)
- [Credits and License](#credits-and-license)

## Sections
- Greeting (name, role, contact links, resume)
- About Me
- Experience
- Featured Projects
- Awards
- Achievements and Certifications
- Education
- Contact

Each section can be turned on or off with its `display` flag in `src/portfolio.js`.

## Features
- Light and dark theme (the visitor's choice is remembered)
- Responsive layout for desktop and mobile
- Contact form using [Web3Forms](https://web3forms.com) (falls back to an "Email me" button when no key is set)
- Optional Google Analytics 4
- Walking bot mascot with quick links to Experience, Projects and Contact
- Scroll-to-top button

## Tech Stack
- [React](https://reactjs.org/) (Create React App / `react-scripts`)
- [Sass](https://sass-lang.com/)
- [lottie-react](https://www.npmjs.com/package/lottie-react)
- [react-reveal](https://www.npmjs.com/package/react-reveal)
- [react-headroom](https://github.com/KyleAMathews/react-headroom)
- [react-easy-emoji](https://github.com/appfigures/react-easy-emoji)
- [color-thief](https://github.com/lokesh/color-thief)
- [Prettier](https://prettier.io/) for formatting

## Project Structure

How the code fits together: `public/index.html` loads `src/index.js`, which renders `App.js` and `containers/Main.js`. `Main.js` sets the section order and theme, and each section reads its content from `src/portfolio.js`.

<p align="center">
  <img src="portfolio_code_flow_files.png" alt="Portfolio code flow diagram" width="700" />
</p>

## Getting Started

Requirements: [Node.js](https://nodejs.org/) 18 or higher and npm.

```bash
# Go into the project folder
cd developerFolio

# Create your local environment file
cp env.example .env

# Install dependencies
npm install

# Start the dev server
npm start
```

The dev server runs on the `PORT` set in `.env` (default `3025`).

### Docker

```bash
docker build -t portfolio:latest .
docker run -t -p 3000:3000 portfolio:latest
```

### Useful scripts

| Command | What it does |
|---|---|
| `npm start` | Fetch GitHub/Medium data, then start the dev server |
| `npm run build` | Create a production build in `build/` |
| `npm test` | Run tests |
| `npm run format` | Format code with Prettier |
| `npm run check-format` | Check formatting without changing files |

## Environment Variables

Copy `env.example` to `.env` and fill in only what you need. Never commit `.env`.

| Variable | Purpose |
|---|---|
| `PORT` | Dev server port |
| `REACT_APP_GITHUB_TOKEN` | GitHub token used by `fetch.js` (no scopes needed) |
| `GITHUB_USERNAME` | GitHub username for profile/repo data |
| `USE_GITHUB_DATA` | `true` to fetch GitHub data during build |
| `MEDIUM_USERNAME` | Medium username for the blogs section (section is currently off) |
| `REACT_APP_WEB3FORMS_ACCESS_KEY` | Web3Forms key for the contact form; empty shows an "Email me" button |
| `REACT_APP_GA_ID` | Google Analytics 4 Measurement ID; empty disables tracking |

## Updating Content

- **Text, experience, projects, links:** edit `src/portfolio.js`.
- **Colors:** edit `src/_globalColor.scss`.
- **Page title and SEO tags:** edit `public/index.html`.
- **Resume:** update `resumeLink` in the `greeting` object of `src/portfolio.js`. A local copy is kept at `src/containers/greeting/resume.pdf`.
- **Profile photo:** `public/shubham/`.

## Deployment

### GitHub Actions (GitHub Pages)
`.github/workflows/deploy.yml` builds the site and deploys the `build/` folder to the `gh-pages` branch:
- on every push to `master`
- every Monday at 12:00 UTC (to refresh GitHub data)
- manually, using **Run workflow** (`workflow_dispatch`)

Add `WEB3FORMS_ACCESS_KEY` in the repository's **Settings → Secrets and variables → Actions** so the contact form works in production.

### Manual deploy

```bash
npm run deploy
```

This builds the project and publishes `build/` with `gh-pages`.

## Credits and License

This portfolio is based on the open-source [developerFolio](https://github.com/saadpasta/developerFolio) template by Saad Pasta and its contributors, customized and extended for Shubham Gupta.

Licensed under the GNU General Public License v3.0 — see [LICENSE](LICENSE).
