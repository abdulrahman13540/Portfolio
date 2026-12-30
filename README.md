# Abdul Rahman M — Dual-Theme Developer Portfolio

A modern, dual-theme (Light & Dark) interactive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **GSAP + ScrollTrigger**, **Framer Motion**, **Lenis**, and **Lucide React**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Customization

- **Profile, Skills, Projects, Timeline & Zetabyt data**: Edit `src/data/portfolioData.js`.
- **Profile Photo**: Replace `public/profile.jpeg`.
- **Contact Form Endpoint** (optional): Set `VITE_CONTACT_ENDPOINT` in `.env` (or as a GitHub Actions repository variable) to send form submissions to a backend/service like Formspree; otherwise it falls back to `mailto:`.

## Deploying to GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml` and relative asset paths (`base: './'`) so it deploys cleanly to any repository name.

1. Initialize Git and push to your GitHub repository (`main` branch):
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Your site will build and deploy automatically on every push to `main`.
