# Vignesh B — Personal Portfolio

Full-Stack SaaS & AI Systems Engineer portfolio built with **React 19**, **Vite**, and **Tailwind CSS v4**.

## Key Features
- **Dual-Track Positioning:** Interactive switcher tailored for both **Tech Recruiters** and **Freelance Clients**.
- **Enterprise Case Studies & Architecture Flows:** Interactive modal breakdowns for **OCRM** (`ocrm.inklidox.com`) and NDA-safe enterprise SaaS architectures.
- **Freelance Services & 4-Step Delivery Process:** Web & Mobile Apps (React, React Native, Flutter), Custom Software & AI/LLM Integrations, Websites & Maintenance, and Social Media Posters.
- **`Ctrl/Cmd + K` Command Palette:** Quick navigation, theme toggle, resume download, and instant contact copy.
- **Ask AI About Vignesh:** Grounded client-side assistant for recruiters and clients.

## Local Development
```bash
npm install
npm run dev
```

## Build & Lint
```bash
npm run lint
npm run build
```

## Deploy to Cloudflare Pages (Recommended Free Hosting)
1. Push this repo to your own GitHub account (`vignesh-B25`):
   ```bash
   git remote set-url origin https://github.com/vignesh-B25/vignesh-portfolio.git
   git add .
   git commit -m "Deploy Vignesh B portfolio"
   git push -u origin main
   ```
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select your repo:
   - **Production branch:** `main`
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. *(Optional)* To receive silent contact form submissions directly in your inbox, create a free key on **Web3Forms** (or Formspree) and add `VITE_WEB3FORMS_ACCESS_KEY` (or `VITE_CONTACT_FORM_ENDPOINT`) in **Cloudflare Pages → Settings → Environment variables**. See `.env.example`.
