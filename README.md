# MITHAQ FOUNDATION

Official institutional website and private member portal.

## Stack
- Next.js App Router + React + TypeScript
- Supabase Auth, PostgreSQL and private Storage
- Row Level Security (RLS) for data isolation

## Local setup
1. Install Node.js 20+.
2. Copy `.env.example` to `.env.local` and configure a Supabase project.
3. Run `npm install`, then `npm run dev`.

## Security baseline
- Never expose the Supabase service-role key to browser code.
- Keep identity documents in a private bucket and issue short-lived signed URLs only after server-side authorization.
- Enforce member ownership and staff permissions in PostgreSQL RLS policies, not only in the UI.
- Provision accounts through a trusted server/Edge Function; do not allow public self-registration.
- Add rate limiting, audit logging, MFA for administrators, backup/restore tests, and security review before production launch.

## Current implementation status
The public-facing homepage and portal entry screen are the first scaffold. Authentication, verified staff workflows, private document uploads, and the admin console must be connected to a configured Supabase project before real personal data is entered.
