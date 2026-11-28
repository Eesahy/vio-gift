# VioGiftStore

Premium sustainable gifting shop for Nigeria. This repo is the **website** (Vue 3 + Vuetify 3, Vite), deployed on **Netlify**.

The backend (Node + Express, MongoDB, Paystack, Cloudinary) is a separate service on Render. Its setup and deploy steps are in its own README (`backend/README.md` until it moves to its own repo).

## How the two connect

```
browser ──► https://<site>.netlify.app            (this site)
            └─ /api/*  ──proxy, signed──►  https://<api>.onrender.com/api/*
Paystack webhooks and cron jobs ─────────►  https://<api>.onrender.com  (direct)
```

The site always calls relative `/api/...` URLs. `netlify.toml` forwards them to Render, so the browser only ever sees one domain. The admin login cookie keeps working in every browser, and no CORS is needed.

## Local development

```bash
npm install
npm run dev          # http://localhost:5173. Vite proxies /api to the backend on :8080.
```

Start the backend in another terminal (see its README).

## Deploying on Netlify

1. New site → import this repo. The build settings come from `netlify.toml` (`npm run build`, publish `dist`).
2. In `netlify.toml`, set the `/api/*` proxy target to your Render API URL.
3. Site configuration → Environment variables: add `API_SIGNATURE_TOKEN`, a long random value. Set the **same value** as `PROXY_SIGNATURE_SECRET` on Render.
4. Deploy. Then set the backend's `APP_URL` on Render to this site's URL, e.g. `https://viogiftstore.netlify.app`.

`netlify.toml` also sets the site's security headers: a CSP that allows only Paystack, Cloudinary, Unsplash and Google Fonts, plus HSTS and anti-framing headers.

The site needs no secrets. Keys stay on the backend.

## Notes

- `GIFT_EXTRAS` and the pickup times are shown here and charged by the backend (`services/orders.js`). Keep them in sync.
- Photos are compressed in the browser (`src/lib/images.js`) before upload, and served through Cloudinary at the displayed size.
