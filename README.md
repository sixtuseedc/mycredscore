# MyCredScore — Auth/DB Patch

These are the new and changed files from the audit of sixtuseedc/mycredscore.
Copy this folder's contents over your local clone (same relative paths), or
unzip directly into the repo root — nothing else in your repo is touched.

## Apply

    cp -r mycredscore-delivery/* /path/to/your/mycredscore/
    cd /path/to/your/mycredscore
    npm install
    cp .env.example .env      # fill in DATABASE_URL, NEXTAUTH_SECRET, NEXTAUTH_URL
    npx prisma migrate dev --name init
    npx prisma db seed        # creates user@demo.com/123456 and admin@mycredscore.com/admin123
    npm run build
    git add -A
    git commit -m "Fix auth: real user/admin login, Prisma+NextAuth, middleware, working /check"
    git push origin main

## Vercel env vars (Settings → Environment Variables)

- DATABASE_URL       — Postgres connection string (Supabase/Neon/Railway)
- NEXTAUTH_SECRET     — output of: openssl rand -base64 32
- NEXTAUTH_URL        — https://mycredscore.com
- MONO_SECRET_KEY, NEXT_PUBLIC_MONO_PUBLIC_KEY, PAYSTACK_SECRET_KEY — keep existing values

## What changed, in short

- app/login/page.tsx was actually the admin login — now it's the real user login.
- app/admin/login/page.tsx is new — the separate admin login that app/admin/page.tsx
  already expected but never had.
- middleware.ts protects /dashboard, /check (any session) and /admin/* (ADMIN role only).
- Prisma (User, CreditCheck models) + NextAuth (Credentials, JWT, bcryptjs) replace
  localStorage mock auth.
- app/check/page.tsx is a real form (Name, DOB, Address, BVN last 4 — swapped from SSN
  since this is a Nigerian product) with an educational-score disclaimer.
- app/dashboard/page.tsx keeps the same round SVG loader and card layout, now backed
  by real data: score factors, connected-accounts table, recommendations.
- app/admin/page.tsx's Users tab now reads from /api/admin/users (real DB).
- .gitignore now excludes .next (it was previously committed by mistake).

## Sandbox note

`prisma generate` could not fully complete in the sandbox this was built in — it
downloads its query engine from binaries.prisma.sh, which wasn't reachable from
that restricted network. `next build` did compile and type-check clean otherwise
(two implicit-`any` errors were caught and fixed). This will resolve normally
on Vercel or your local machine since both have full internet access.
