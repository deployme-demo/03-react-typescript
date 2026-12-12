# 03 — Admin Dashboard (React + TypeScript + Vite)

A typed SaaS operations admin dashboard built with React 19, TypeScript, and Vite.

## Features

- Collapsible sidebar navigation across **Overview**, **Orders**, **Customers**, and **Settings**
- KPI metric cards with trend indicators
- Custom responsive SVG revenue & traffic charts (zero external charting dependencies)
- Searchable, status-filterable, and sortable orders table
- Client-side workspace settings persisted to `localStorage`

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

Runs `tsc -b && vite build` and outputs static files to `dist/`.

- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Expected Output Directory:** `dist`

## DeployMe Deployment Requirements

- **GitHub Repository Import:** Detected as `npm-vite` with conventional `tsc -b && vite build` script and `dist` output directory.
- **Direct Upload & Deploy:** Build locally with `npm run build` and upload `dist/`.
- **SPA Fallback:** Recommended `false` (uses in-memory view switching) or `true` if deep-linking is added later.
- **Note:** All data is realistic sample data; no backend or credentials are required.
