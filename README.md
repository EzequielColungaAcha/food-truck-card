# Super Smash Burger — Pay Hub

Lightweight multi-link page for customers to pay by bank transfer to alias **PILA.SMASH** (no MercadoPago QR fee), plus Instagram and online menu.

Built with Vite + vanilla TypeScript. Designed for **GitHub Pages**.

## Dev

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## GitHub Pages

1. Push to `main` — the workflow in `.github/workflows/deploy.yml` builds and publishes `dist/`.
2. In the repo: **Settings → Pages → Source → GitHub Actions**.
3. Default Vite `base` is `/food-truck-card/` (project site URL `https://<user>.github.io/food-truck-card/`).

If you use a custom domain, set `base: '/'` in [`vite.config.ts`](vite.config.ts).

Point your QR / NFC tag at the final Pages URL.
