# RECHRG site — getbackto100.com

Next.js (App Router) + TypeScript, deployed by Vercel from this repo.

- `/comeback` — The Comeback Season sales page (`app/comeback/page.tsx`)
- `/` — temporarily redirects to `/comeback` (see `next.config.ts`)

**Copy source of truth:** RECHRG Offer Doc V3.0. Change the doc first, then mirror it in `page.tsx`.

**CTA:** every button opens `https://ig.me/m/rechrghq` (fallback `https://www.instagram.com/rechrghq/`). No checkout or payment on the site — SamCart links are sent privately.

**Deploying:** push to any branch other than `main` → Vercel preview URL. Merge to `main` → production.
