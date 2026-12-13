# Supabase setup

1. Create a dedicated Supabase project for MITHAQ FOUNDATION.
2. Apply the SQL migration after review.
3. Keep the document bucket private.
4. Disable public sign-ups in Supabase Auth.
5. Create staff roles only through a trusted service-role process.
6. Build a server-side login resolver for member number + password. Resolve member numbers to internal Auth identities without exposing service-role credentials.
7. Before launch, add rate limiting and lockout protections, MFA for privileged staff, audit events for document views/downloads, and test RLS with separate member/staff accounts.

Do not upload real national IDs or voter cards until access policies, backups, logging, and retention rules have been independently tested.
