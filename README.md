# Sri Vishwaroopa Acharya — Official Bilingual Portfolio Website

A bilingual (**Kannada** default, **English** secondary) personal literary portfolio and digital archive for **Sri Vishwaroopa Acharya** (`ಶ್ರೀ ವಿಶ್ವರೂಪ ಆಚಾರ್ಯ`) — Sanskrit Scholar, Poet, Author, and Lecturer from Ballari, Karnataka, India.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Motion for React** (`motion/react`)
- **Lucide React**
- **React Router v7**
- **React Helmet Async** (localized SEO titles, descriptions, Open Graph & JSON-LD `Person` structured data)

## Project Structure

```text
├── public/
│   ├── images/
│   │   ├── gurukula-emblem-master.png
│   │   ├── gurukula-emblem-master.svg
│   │   ├── gurukula-emblem-web.png
│   │   ├── vishwaroopa-acharya-portrait.jpg
│   │   └── vachaspati-gurukula-emblem.jpg
│   ├── robots.txt
│   └── sitemap.xml
├── source/
│   └── (original biography .docx and source images)
├── src/
│   ├── config/
│   │   └── siteConfig.ts      # Central WhatsApp, Social (YouTube/Instagram), Gurukula address & Developer Credit config
│   ├── components/
│   │   ├── BackToTop/
│   │   ├── ContactAddress/
│   │   ├── DeveloperCredit/
│   │   ├── Footer/
│   │   ├── GurukulaEmblem/
│   │   ├── ImageLightbox/
│   │   ├── LanguageSwitcher/
│   │   ├── Navbar/
│   │   ├── Ornament/
│   │   ├── ScrollProgress/
│   │   ├── SectionHeading/
│   │   ├── SeoHead/
│   │   ├── SocialMediaLinks/
│   │   └── WhatsAppChatButton/
│   ├── data/
│   │   ├── anthologies.ts
│   │   ├── awards.ts
│   │   ├── books.ts
│   │   ├── career.ts
│   │   ├── education.ts
│   │   ├── gallery.ts
│   │   ├── media.ts
│   │   ├── profile.ts
│   │   └── theatre.ts
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   └── useLanguage.tsx
│   ├── layouts/
│   │   └── MainLayout.tsx
│   ├── locales/
│   │   ├── en.ts
│   │   └── kn.ts
│   ├── sections/
│   │   ├── About/
│   │   ├── Anthologies/
│   │   ├── Awards/
│   │   ├── Career/
│   │   ├── Contact/
│   │   ├── Education/
│   │   ├── Gallery/
│   │   ├── Hero/
│   │   ├── LiteraryWorks/
│   │   ├── Media/
│   │   └── Theatre/
│   ├── styles/
│   │   └── index.css
│   ├── types/
│   │   └── portfolio.ts
│   ├── App.tsx
│   └── main.tsx
├── CONTENT-VERIFICATION.md
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Installation & Development

```bash
npm install
npm run dev
```

On Windows PowerShell where execution policy restricts `.ps1` wrappers, use `npm.cmd install` and `npm.cmd run dev`.

## Production Build

```bash
npm run build
```

This runs TypeScript type-checking (`tsc -b`) and bundles the static site into `dist/`.

## Cloudflare Pages Deployment

1. Push this repository to GitHub or GitLab.
2. In the **Cloudflare Dashboard**, go to **Workers & Pages → Create → Pages → Connect to Git**.
3. Configure the build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Add a `_redirects` or SPA fallback if adding multi-route URLs (optional; current `Routes` catches `*` and renders home).
5. Before going live on a custom domain, replace `https://example.com` in `public/robots.txt`, `public/sitemap.xml`, and `src/components/SeoHead/SeoHead.tsx` with the verified production URL.

## Content Verification

See [CONTENT-VERIFICATION.md](./CONTENT-VERIFICATION.md) for the complete list of pending dates, spelling confirmations, missing photographs, and missing contact details.
