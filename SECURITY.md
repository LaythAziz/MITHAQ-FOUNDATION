# Security policy and production launch gates

This system handles highly sensitive identity records. Security is a design requirement, not a promise that any application can never be breached.

## Required controls
- Member sign-in uses member number + password, resolved server-side to an internal Supabase Auth identity. Do not create a public sign-up route.
- Never expose service-role credentials in browser bundles, Git history, logs, or client environment variables.
- Keep identity images and voter-card files in a private storage bucket; issue short-lived signed URLs only after checking the requesting user's authorization.
- Enforce row-level access in PostgreSQL. UI hiding is not an access-control mechanism.
- Staff accounts require MFA; use least-privilege roles and separate reviewer/admin/super-admin capabilities.
- Apply rate limits, progressive delays and alerting to authentication attempts. Avoid revealing whether a member number exists.
- Validate uploads by content, MIME type, size and malware scanning before approval; use random object names.
- Log privileged reads, downloads, approvals, rejections, account creation and role changes without copying document contents into logs.
- Use TLS, secure HTTP-only cookies, CSRF protection for state-changing routes, strict input validation and security headers.
- Maintain encrypted backups, restore drills, retention/deletion rules and an incident-response procedure.

## Before real data is entered
1. Complete and independently review the login resolver and account-provisioning workflow.
2. Add tests proving one member cannot read another member's profile or files.
3. Test reviewer and administrator permissions separately.
4. Verify storage bucket policies and signed-URL expiry.
5. Run dependency, static-analysis and penetration testing.
6. Confirm legal authority, privacy notice, consent/notice, retention and access procedures for national ID and voter information.
7. Configure production domain, HTTPS, monitoring, backups and incident contacts.

The current repository scaffold is not production-ready for real identity documents. Do not upload live member records until every gate above is completed.
