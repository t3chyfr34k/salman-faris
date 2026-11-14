# Salman Faris A — Portfolio

A static portfolio built with React, TypeScript, and Vite. The site is deployed to Render as a static site; it does not require a backend or runtime secrets.

## Run locally

Requires Node.js 22.12 or newer and npm.

```bash
npm ci
npm run dev
```

Create a production build with:

```bash
npm run build
```

The generated site is written to `dist/`.

## Deploy to Render

The repository includes [`render.yaml`](render.yaml) for Render Blueprint deployment. In Render, choose **New + → Blueprint**, connect this repository, and apply the detected `salman-faris-portfolio` static site.

The blueprint installs dependencies with `npm ci`, runs `npm run build`, and publishes `dist/`. It pins Node.js 22.12.0, which meets the Node.js requirement for Vite 8. For a manual setup, create a **Static Site** with:

- Build command: `npm ci && npm run build`
- Publish directory: `dist`

The blueprint also rewrites site paths to `index.html` so direct navigation continues to work if client-side routes are added.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and build the production site |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |
