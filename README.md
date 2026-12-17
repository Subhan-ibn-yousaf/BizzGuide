# BizzGuide

Muhammad Subhan’s private BizSkills earning guide (login-protected). Mentorship roadmap: packages, steps to earn, affiliate, FAQ, and WhatsApp contact.

Independent site — not the official BizSkills website ([bizskills.in](https://bizskills.in/)).

## Stack

- Next.js 16 (App Router), TypeScript, Tailwind CSS 4
- shadcn-style UI (Radix + CVA), Framer Motion, Recharts, React Hook Form + Zod, next-themes

## Development

```bash
npm install --legacy-peer-deps
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Deploy on Netlify

1. Import repo `Subhan-ibn-yousaf/BizzGuide` from GitHub.
2. Netlify should detect **Next.js** — use `netlify.toml` in the repo (build command + `@netlify/plugin-nextjs`).
3. **Do not** set publish directory to `public` or `out` (that causes the generic “Page not found” screen).
4. In **Site settings → Environment variables**, add (same as local `.env.local`):
   - `AUTH_EMAIL`
   - `AUTH_PASSWORD`
   - `AUTH_UNIQUE_KEY`
   - `AUTH_SECRET` (long random string)
5. Redeploy after env vars are saved.

## Content policy

Factual claims link to official sources where possible. Unverified items are labeled explicitly. No fabricated policies, prices, or testimonials.