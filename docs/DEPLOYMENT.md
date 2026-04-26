# Deploying ResumeFolio (Vercel + Clerk)

## 1. Clerk

1. Create an application (Next.js quickstart).
2. Add env vars to Vercel: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`.
3. Set allowed redirect URLs to your production domain (`https://your-domain.com/**`).

## 2. OpenAI (optional — AI rewrite buttons)

Set **`OPENAI_API_KEY`** on the server (Vercel → Environment Variables). Optionally set **`OPENAI_MODEL`** (defaults to `gpt-4o-mini`). Without a key, `/api/resume-ai` returns 500 and the UI shows an error.

## 3. Vercel

1. Import the Git repository.
2. Framework preset: **Next.js**.
3. Add variables from `.env.example` (production values).
4. Set `NEXT_PUBLIC_APP_URL` to `https://your-domain.com` for correct metadata/OG URLs.
5. Deploy.

## 4. Post-deploy checks

- Sign in → open **Layouts** → **Builder** → edit and **Download PDF**.
- **AI** actions call `/api/resume-ai` when signed in and `OPENAI_API_KEY` is set.
