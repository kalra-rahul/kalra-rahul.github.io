# Rahul Kalra — Portfolio

A modern, animated developer portfolio built with React, Vite and Tailwind CSS.

**Live:** https://kalra-rahul.github.io

## Highlights

- Premium dark UI with gradient accents, glassmorphism and scroll-reveal animations
- Animated typing hero with a real portrait card and floating stat highlights
- About, Skills (with animated proficiency bars), Services, Projects (filterable),
  Journey timeline, Testimonials carousel and a working contact form (mailto)
- Fully responsive, accessible and fast
- Auto-deployed to GitHub Pages via GitHub Actions

## Tech

React 18 · Vite 5 · Tailwind CSS 3 · Swiper · Lucide Icons

## Scripts

```bash
npm install      # install dependencies
npm run dev      # start dev server
npm run build    # production build -> dist/
npm run preview  # preview the production build
npm run lint     # lint the codebase
```

## Deployment

The site is published to GitHub Pages from the `gh-pages` branch.

To rebuild and redeploy in one command:

```bash
npm run deploy
```

This builds the production bundle and pushes it to the `gh-pages` branch,
which GitHub Pages serves at https://kalra-rahul.github.io/.
