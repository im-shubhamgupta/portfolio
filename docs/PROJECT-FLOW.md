# Portfolio — Project Flow & Where to Change Things

A simple guide to how this React portfolio is put together, written for someone who knows Laravel.

![How the page is built](project-flow.svg)

---

## 1. The "system constant" file: `src/portfolio.js`

Almost everything you see on the site comes from **one file**: `src/portfolio.js`.
Think of it as Laravel's `config/` folder and the content database in one place.

| What you want to change | Where it lives in `portfolio.js` |
|---|---|
| Name, role title, intro, resume link, photo | `greeting` |
| About text, stats, tech tags, AI tags, Key Expertise | `aboutSection` |
| Jobs | `workExperiences` |
| Featured Projects | `bigProjects` |
| Awards | `awardsSection` |
| Certificates | `achievementSection` |
| Education | `educationInfo` |
| Social links | `socialMediaLinks` |
| Contact details and contact form text | `contactInfo` |
| Show / hide a whole section | that section's `display: true / false` |

**To change a keyword everywhere:** search for it in `portfolio.js` (Ctrl+F) and replace it. The page updates on its own.

**Bold text:** wrap words in double asterisks, e.g. `"Built **semantic search** for…"`. Works in descriptions, bullets, About paragraphs and certificate text.

### Things that live outside `portfolio.js`

| What | File | Laravel equivalent |
|---|---|---|
| Colours (blue/violet accent, backgrounds) | `src/_globalColor.scss` | a CSS variables file |
| Secret keys (Web3Forms contact form) | `.env` locally · Vercel → Settings → Environment Variables in production | `.env` |
| Browser tab title, Google/LinkedIn preview text, favicon | `public/index.html` | the `<head>` of a layout Blade file |

> `public/index.html` is plain HTML. A keyword in the tab title must be changed there separately — it does not read from `portfolio.js`.

> After changing `.env`, **restart** the dev server. On Vercel, **redeploy** after changing an environment variable.

---

## 2. The flow — compared with Laravel

**Laravel**

```
web.php → Controller → Service → Model → Controller returns Blade view
```

**This React portfolio**

```
public/index.html          → the empty page shell (has <div id="root">)
   ↓
src/index.js               → entry point: puts <App /> into that div
   ↓
src/App.js                 → wraps everything, loads <Main />
   ↓
src/containers/Main.js     → the "router": lists every section in order
   ↓
src/containers/<section>/  → one folder per section (Greeting, About, Experience, Awards…)
   ↓                          each reads its data from portfolio.js
src/components/<piece>/    → small reusable parts (Button, ExperienceCard, ContactForm…)
```

### Side by side

| Laravel | This project | Role |
|---|---|---|
| `public/index.php` | `public/index.html` + `src/index.js` | entry point |
| `routes/web.php` | `src/containers/Main.js` | decides what's shown and in what order |
| Controller | `src/containers/*/*.js` (e.g. `Awards.js`) | takes data and builds a section |
| Model / database | `src/portfolio.js` | where the data comes from |
| Blade partials (`@include`) | `src/components/*` | reusable UI pieces |
| Blade's HTML | the JSX inside each `.js` file | the markup |
| CSS in `public/css` | the `.scss` file next to each `.js` | styling |

### Two big differences from Laravel

1. **There is no server.** Everything runs in the visitor's browser. `npm run build` turns the code into static HTML/JS/CSS files, and Vercel just serves those files.
2. **It's one page.** Menu links like `#awards` scroll down the same page; they don't load a new route.

---

## 3. Example: the Awards section

```
Main.js  →  <Awards />   (src/containers/awards/Awards.js)
               ↳ reads awardsSection from portfolio.js
               ↳ styled by Awards.scss
```

| I want to… | Edit this |
|---|---|
| Change the award text or add another award | `awardsSection` in `src/portfolio.js` |
| Change how the award card looks | `src/containers/awards/Awards.scss` |
| Move the section up or down the page | the `<Awards />` line in `src/containers/Main.js` |
| Add a link in the top menu | `navItems` in `src/components/header/Header.js` |

---

## 4. Everyday commands

| Task | Command (run inside `developerFolio/`) |
|---|---|
| Start the site locally | `npm start` |
| Build the production files | `npm run build` |
| Format code | `npm run format` |

Images that appear on the page go in `public/` or `src/assets/`. Documents such as the resume and certificates live in the Google Drive **Portfolio** folder, shared as **Anyone with the link → Viewer**. To update the resume without changing its link, use Drive's **Manage versions → Upload new version**.
