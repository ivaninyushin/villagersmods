# Piano Lessons Website

A bilingual (Finnish / Russian) one-page website for private piano lessons
for children and young people at Postipuun koulu, Espoo.

Stack: **Vite + React + TypeScript + React Router + Tailwind CSS v4**.
Deploys to **Azure Static Web Apps** (pure static site, no server, no cookies,
no analytics).

## Local development

```bash
npm install
npm run dev
```

The site is served at `http://localhost:5173`.

## Production build

```bash
npm run build
```

Type-checks with `tsc`, then outputs a static site to `dist/`.
Preview the build locally with:

```bash
npm run preview
```

## Deploying to Azure Static Web Apps

Expected Azure configuration:

- **App location:** `/`
- **API location:** empty
- **Output location:** `dist`

`public/staticwebapp.config.json` provides:

- a `navigationFallback` rewrite to `/index.html` so React Router routes
  (e.g. future `/about`, `/privacy`) survive direct entry and refreshes;
- security headers (`X-Content-Type-Options`, `Referrer-Policy`,
  `Permissions-Policy`).

After the first deployment, fill in the canonical URL and `og:image`
commented out in `index.html` with the published domain.

## Project structure

```
src/
├── app/            # App with BrowserRouter / Routes
├── pages/          # HomePage, NotFoundPage
├── components/
│   ├── layout/     # Header, Footer, PageContainer
│   ├── home/       # Hero, LessonFeatures, TeachingPhilosophy, PracticalInfo, ContactSection, PianoDivider
│   └── common/     # Button, SectionHeading, LanguageSwitcher
├── content/        # translations.ts (all FI/RU copy lives here)
├── hooks/          # useLanguage (localStorage-persisted language)
├── types/          # language.ts
├── assets/         # website images (imported via src/assets/index.ts)
└── styles/         # Tailwind entry + design tokens
```

Language selection is stored in `localStorage` under the key
`piano-lessons-language` (`fi` default, `ru` optional) and applied without a
page reload.

## Manual verification checklist

Before shipping, verify in desktop Chrome, a mobile Chrome viewport and an
iPhone/Safari viewport:

- Finnish and Russian rendering, FI/RU switching without reload
- Language persists after reload
- All anchor navigation (`#lessons`, `#approach`, `#details`, `#contact`)
- Mailto CTA and copy-email feedback
- Keyboard navigation and visible focus states
- Direct navigation and refresh on `/` and an unknown route (404)
- No console errors or React warnings
