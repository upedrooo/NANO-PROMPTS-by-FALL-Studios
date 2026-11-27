<div align="center">

<img src="public/logo.svg" alt="Nano Prompts by Fall Studios" width="72" />

# Nano Prompts by Fall Studios

**A curated repository of photorealistic AI photography prompts for Google Flow and Nano Banana.**

Browse high-resolution result photos alongside their original reference inputs, filter by category or keyword, and copy ready-to-use prompts in one click. Powered by Git-backed JSON content and automated GitHub Pages deployment.

**[View Live Site](https://upedrooo.github.io/NANO-PROMPTS-by-FALL-Studios/)**

![React](https://img.shields.io/badge/React-19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Pages CMS](https://img.shields.io/badge/Pages_CMS-Git_Backed-176BFF)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Automated-222222?logo=github&logoColor=white)

</div>

---

## Features

- **Visual Result & Reference Comparison:** each entry displays the generated result photo at full focus next to smaller thumbnails of the exact reference inputs (`Ref. 01`, `Ref. 02`, ...), so you can inspect lighting, framing, and identity retention before copying.
- **One-Click Prompt Copy:** dedicated monospace prompt block with instant clipboard copy (`Copiado` state) and fallback support across browsers.
- **Category Tabs & Instant Search:** filter between **Foto Profissional**, **Lifestyle**, and **Foto de Produtos**, or search across titles, models, and prompt text (press `/` to focus search).
- **Accessible Lightbox with Direct Download:** click any result or reference image to inspect it enlarged, switch quickly between result and references via thumbnails or arrow keys (`Esc`, `←`, `→`), and download any image directly.
- **Automatic Newest-First Ordering:** prompts are ordered automatically from newest to oldest using Git commit history, with no manual ordering field required.
- **Headless CMS & Zero-Backend Hosting:** managed privately through [Pages CMS](https://app.pagescms.org) (`.pages.yml`), committing new prompts and images directly to GitHub and triggering automatic rebuilds on GitHub Pages.

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, TypeScript 5.8, Vite 6 |
| **Styling & Motion** | Tailwind CSS v4, Motion (`motion/react`) |
| **Icons & Fonts** | Phosphor Icons (`@phosphor-icons/react`), self-hosted Archivo, Inter, and JetBrains Mono (`@fontsource`) |
| **Content & Ordering** | Git-backed JSON (`src/content/prompts/*.json`), Pages CMS (`.pages.yml`), custom Vite virtual module (`virtual:prompt-order`) |
| **Hosting & CI/CD** | GitHub Actions (`actions/deploy-pages`) + GitHub Pages (`base: './'`) |

## Project Structure

```text
NANO-PROMPTS-by-FALL-Studios/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Automated GitHub Pages build & deploy workflow
├── .pages.yml                  # Pages CMS schema for media & prompt collections
├── public/
│   ├── logo.svg                # Brand mark & favicon
│   └── prompts/                # Uploaded result and reference images
├── src/
│   ├── components/
│   │   ├── CategoryBar.tsx     # Sticky category tabs and search input
│   │   ├── Footer.tsx          # Brand footer and back-to-top anchor
│   │   ├── Header.tsx          # Sticky top navigation bar
│   │   ├── Hero.tsx            # Hero headline and structure overview
│   │   ├── HowToUse.tsx        # 3-step Google Flow / Nano Banana guide
│   │   ├── ImageLightbox.tsx   # Fullscreen image viewer with download button
│   │   └── PromptShowcaseCard.tsx  # Side-by-side result, references, and copy box
│   ├── content/
│   │   └── prompts/            # Individual JSON files per prompt
│   ├── data/
│   │   └── prompts.ts          # Dynamic loader via import.meta.glob + Git timestamp sort
│   ├── types/
│   │   └── prompt.ts           # TypeScript interfaces for categories & prompts
│   ├── utils/
│   │   └── assetUrl.ts         # Subpath-safe URL resolver for GitHub Pages
│   ├── App.tsx
│   ├── index.css               # Design tokens & typography scale
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
└── vite.config.ts              # Vite config with custom virtual:prompt-order plugin
```

## How Content & Ordering Work

1. Every prompt lives as an individual JSON file inside `src/content/prompts/`, referencing images stored in `public/prompts/`.
2. `src/data/prompts.ts` discovers all JSON entries automatically at build time with `import.meta.glob`.
3. During build and dev, `promptOrderPlugin()` in `vite.config.ts` resolves each file's creation timestamp from Git (`git log --diff-filter=A --follow --format=%ct -1`), exposed via `virtual:prompt-order`.
4. The GitHub Actions workflow uses `fetch-depth: 0` so full commit history is available during CI builds, keeping the newest prompts pinned to the top automatically.

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/upedrooo/NANO-PROMPTS-by-FALL-Studios.git
cd NANO-PROMPTS-by-FALL-Studios

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev

# 4. Run typecheck and production build
npm run build
```

## Managing Prompts

1. Open [app.pagescms.org](https://app.pagescms.org) and sign in with the repository owner's GitHub account.
2. Select **NANO-PROMPTS-by-FALL-Studios**.
3. Create, edit, or remove entries under **Prompts** and upload images directly to `public/prompts/`.
4. Saving a prompt commits the changes to `main` and automatically updates the live GitHub Pages site within ~1 minute.

---

## Connect With Me

<p align="left">
  <a href="https://pedrosilva.space" target="_blank">
    <img src="https://img.shields.io/badge/-pedrosilva.space-333333?style=flat&logo=google-chrome&logoColor=white" alt="Portfolio" />
  </a>
  <a href="https://www.linkedin.com/in/pedro-lucas-silva-6b1678358/" target="_blank">
    <img src="https://img.shields.io/badge/-LinkedIn-0A66C2?style=flat&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://x.com/pfiuzzzz" target="_blank">
    <img src="https://img.shields.io/badge/-X-000000?style=flat&logo=x&logoColor=white" alt="X" />
  </a>
  <a href="https://www.instagram.com/pfiuz" target="_blank">
    <img src="https://img.shields.io/badge/-Instagram-E4405F?style=flat&logo=instagram&logoColor=white" alt="Instagram" />
  </a>
  <a href="mailto:contato@upedrooo.dev">
    <img src="https://img.shields.io/badge/-pedrol09872@gmail.com-EA4335?style=flat&logo=gmail&logoColor=white" alt="Email" />
  </a>
</p>

## License

All rights reserved. The prompts, images, and source code in this repository are provided for portfolio and reference purposes; commercial redistribution without authorization is prohibited.
