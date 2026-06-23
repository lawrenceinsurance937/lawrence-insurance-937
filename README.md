# Lawrence Insurance 937 — Antwan Lawrence

Marketing site for **Antwan Lawrence**, independent life insurance agent serving Dayton, OH (the 937).
A "Dayton Digital" client build.

Wedge: no-exam coverage, 30+ carriers shopped, one independent local agent.

## Stack

- [Next.js 14](https://nextjs.org/) (App Router) + React 18
- Tailwind CSS (theme tokens driven by CSS variables)
- TypeScript

## Theme preview toggle

The site ships with a floating **Preview** toggle (bottom-left) so Antwan can A/B
two color directions:

- **Warm** — emerald + orange on cream (default)
- **Classic** — blue trust palette

The choice persists in `localStorage`. Once a direction is chosen, set the default
class on `<html>` in `app/layout.tsx`, remove `components/ThemeToggle.tsx`, and drop
the unused palette from `app/globals.css` before launch.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```
