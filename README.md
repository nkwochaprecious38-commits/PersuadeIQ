# PersuadeIQ

Next.js 14 · TypeScript · Tailwind · Supabase · Gemini. Scores marketing messages, ranks what to fix first and rewrites weak ones within brand rules.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. **Run `supabase/schema.sql` once** in Supabase → SQL Editor (creates `piq_*` tables, RLS policies and the signup trigger; everything is prefixed so it never touches other tables in the project).
4. Supabase → Authentication → URL Configuration: set Site URL to your domain and add `https://YOUR-DOMAIN/auth/callback` (and `http://localhost:3000/auth/callback`) to Redirect URLs, or password-reset links will not work.
5. `npm run dev` · `npm test` (scoring unit tests) · `npm run build`

## Environment variables
| Var | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | yes | public by design; protected by RLS |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | for AI rewrites | server-only. Without it `/api/optimize` returns a clear 503; scoring still works |
| `SUPABASE_SERVICE_ROLE_KEY`, `PAYMENT_WEBHOOK_SECRET` | for paid-plan activation | server-only; see Payments |
| `NEXT_PUBLIC_SELAR_LINK_STARTER/GROWTH/SCALE` | yes | your Selar links |
| `NEXT_PUBLIC_SITE_URL` | yes | |

## Payments (how it works, and what is not automatic)
Pricing uses your three Selar links. Prices ($47/$57/$97) are confirmed by the owner; edit them in `src/lib/plans.ts`. A redirect is never treated as payment. Plans activate only through `POST /api/webhooks/payment` with header `x-webhook-secret`, body `{email, plan, reference}`. Selar does not call this endpoint by itself: use a verified relay or call it yourself after confirming the payment in Selar. Without the two env vars it refuses every request.

## What's implemented
- **Public site (matched to the reference's layout and design language):** home (hero demo, trust/stat strip, problem field, stepper, head-to-head, code demo, how it works, products, industries, pricing, CTA), How it works, MCP, Market Scan, API, Integrations, Model evaluation, 4 solution pages, Pricing + FAQ, About, Contact (stores to DB), Security, Roadmap, Blog, Events, Case studies, Life at, Corporate responsibility, 6 legal pages, cookie policy; dropdown nav, mobile menu, 5-column footer.
- **Auth:** sign up, log in, log out, forgot/reset password, protected `/dashboard`, session refresh in middleware. Tested end-to-end in a browser against the live Supabase project.
- **App:** overview, score & optimize, library, Market Scan (paste/upload, up to 100/500 assets by plan), brand rules, usage/credits, billing, notifications, settings.
- **Evaluator:** `/dashboard/evaluate` scores your own A/B tests and reports top-1 accuracy, chance level and rank correlation (browser-only, unit-tested).
- **Page depth:** product, solution, security, roadmap and model-evaluation pages now follow the reference's section structure (6-9 sections plus FAQ) with original, truthful copy.
- **Scoring:** deterministic rule-based engine (`src/lib/scoring.ts`), unit-tested. It is a transparent heuristic, **not** a model trained on campaign outcomes; "lift" is a relative estimate only.

## Known gaps (not hidden)
- Reference stats (+40.9% lift, $4.25B, 17.5M tests), customer logos and testimonials belong to the reference company and are **not** reproduced; placeholders are labelled.
- MCP connector, external API keys, integrations: pages describe them as roadmap; not built.
- Reference pages: all nav, solutions, product and legal destinations now exist (incl. market-scan, MCP and API legal pages, blog with 3 articles). Not recreated: the hosted docs library and customer portal. Legal text is starter copy needing legal review.
- Reference uses scroll-pinned animated sections; ours uses a click-through stepper (home is roughly half the reference's scroll length).
- DB-backed workflows and AI rewrites require step 3 and `GEMINI_API_KEY`, and have not been exercised against a live DB/Gemini yet.
