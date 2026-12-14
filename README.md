# Blockchain Benue

Official Web3 & Blockchain Innovation Community website for **Blockchain Benue** (Benue State, Nigeria).

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Framer Motion (`motion`)
- **API Routes (Vercel Serverless + Local Express):**
  - `GET /api/health` — service health check
  - `POST /api/newsletter` — community updates & Web3 grants newsletter subscription
  - `POST /api/contact` — community join & partnership enquiry submission

## Deploying to Vercel

This project is pre-configured for zero-config deployment on **Vercel**:

- `vercel.json` configures Vite build settings (`npm run build` -> `dist/`), SPA client-side route rewrites (`/about`, `/ecosystem`, `/community`, `/events`, `/events/:slug`, `/opportunities`, `/contact`), asset caching, and security headers.
- `api/health.ts`, `api/newsletter.ts`, and `api/contact.ts` are native Vercel Serverless Functions that power all form endpoints automatically in production.

### Option 1: Deploy via GitHub + Vercel Dashboard (Recommended)

1. Push this project folder to a GitHub repository.
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. Leave the detected settings as-is (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
4. *(Optional)* Add `SUBMISSION_WEBHOOK_URL` under **Environment Variables** if you want newsletter signups and contact enquiries forwarded to Discord, Slack, or a workflow webhook.
5. Click **Deploy**.

### Option 2: Deploy via Vercel CLI

```bash
npm install
npm i -g vercel
vercel --prod
```

## Local Development

```bash
npm install
npm run dev
```

Runs the full-stack development server on `http://localhost:3000`.
