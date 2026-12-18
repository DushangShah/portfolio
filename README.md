# Dushang Shah — Portfolio (React + TypeScript)

This is your portfolio rebuilt in **React + TypeScript**, using **Vite** as the
build tool (the same modern setup behind most fast, SPA-style portfolio sites
like the one you linked). Visually it's the same site — same fonts, colors,
layout, dark/light toggle, cursor glow, scroll animations — just rebuilt on
component-based, typed code instead of one long HTML file + vanilla JS.

## 1. Install Node.js (if you don't have it)

Download the LTS version from https://nodejs.org (v18 or newer). Verify with:

```bash
node -v
npm -v
```

## 2. Install dependencies

From inside this folder:

```bash
npm install
```

## 3. Run it locally

```bash
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`) — open that in
your browser. Edit any file and the page hot-reloads instantly.

## 4. Build for production / deploy

```bash
npm run build
```

This outputs a `dist/` folder of static files. Deploy that folder to **Vercel**,
**Netlify**, or **GitHub Pages** exactly like the example site you shared
(which is also a Vite/Next-style app hosted on Vercel). For Vercel specifically:
push this folder to a GitHub repo, import it in Vercel, and it auto-detects
Vite — no config needed.

## 5. Add your profile photo

Original site referenced `Screenshot 2026-03-30 at 3.32.39 PM.png`. Put your
photo in `public/profile-photo.png` (create the `public` folder if it's not
there) — `src/components/About.tsx` already points to `/profile-photo.png`.

---

## Where everything lives (map from your old files)

| Old file / section | New location |
|---|---|
| `index.html` `<head>`, fonts, Font Awesome | `index.html` (still plain HTML — Vite's entry shell) |
| `style.css` (entire file) | `src/index.css` — copied unchanged, so all your class names (`.hero`, `.timeline-card`, etc.) still work exactly as before |
| Navbar markup | `src/components/Navbar.tsx` |
| Hero section | `src/components/Hero.tsx` |
| About section | `src/components/About.tsx` |
| Experience timeline | `src/components/Experience.tsx` (data in `src/data/content.ts`) |
| Projects grid | `src/components/Projects.tsx` (data in `src/data/content.ts`) |
| Skills grid | `src/components/Skills.tsx` (data in `src/data/content.ts`) |
| Education cards | `src/components/Education.tsx` (data in `src/data/content.ts`) |
| Contact section | `src/components/Contact.tsx` (data in `src/data/content.ts`) |
| Footer | `src/components/Footer.tsx` |
| `script.js` — theme toggle | `src/hooks/useTheme.ts` |
| `script.js` — navbar scroll + active link | `src/hooks/useScrollSpy.ts` |
| `script.js` — scroll reveal animation | `src/hooks/useScrollReveal.ts` |
| `script.js` — cursor glow | `src/hooks/useCursorGlow.ts` + `src/components/CursorGlow.tsx` |
| `script.js` — animated stat counters | `src/hooks/useCountUp.ts` |
| `script.js` — project card tilt effect | inlined inside `src/components/Projects.tsx` |
| `script.js` — typing effect on eyebrow text | inlined inside `src/components/Hero.tsx` |
| `script.js` — footer year | inlined inside `src/components/Footer.tsx` (computed on render, no DOM query needed) |
| `script.js` — mobile menu toggle | inlined inside `src/components/Navbar.tsx` (as `useState`) |

## How to edit your content

You almost never need to touch a component file to update text. All your
resume content — job bullets, project descriptions, skills, education — lives
in one typed file:

```
src/data/content.ts
```

Open it, edit the arrays (add a new project, change a bullet point, update a
tag), save, and every section that uses that data re-renders automatically.
TypeScript will flag it immediately if you leave out a required field (like
forgetting `dateRange` on a new job).

## Why this structure (brief guide to the React/TS parts)

- **Components** (`src/components/*.tsx`) — each section of the old page is
  now a self-contained function that returns JSX (HTML-like syntax). Same
  tags and class names as before, so the CSS didn't need to change.
- **Hooks** (`src/hooks/*.ts`) — anything that was a `document.addEventListener`
  in `script.js` is now a React hook: reusable logic that a component calls
  (e.g. `useTheme()`, `useScrollReveal()`). This is the idiomatic React way to
  handle side effects like scroll listeners or `localStorage`.
- **Types** (`src/types.ts`) — TypeScript interfaces describing the shape of
  your data (a `ProjectItem` always has a `title`, `tech` array, etc.). This
  is what "using TypeScript" buys you: typos or missing fields become
  compile-time errors instead of silent bugs on the live site.
- **`src/data/content.ts`** — your actual resume content, separated from the
  markup so it's easy to update without touching JSX.

## Next steps you might want

- Add routing (`react-router-dom`) if you want separate pages instead of one
  scrolling page.
- Move `src/data/content.ts` into a small JSON/CMS if you want to update
  content without redeploying.
- Add a `resume.pdf` to `public/` and point the "Download Resume" button at it.
