# 03. Security, Privacy & Studio Ownership

## Non-Negotiable Security Rules
1. **Zero Exposed Secrets:** Never commit `.env` files, Supabase `service_role` keys, Resend API keys, Stripe secret keys, or private tokens to Git. Only `VITE_PUBLIC_*` / `NEXT_PUBLIC_*` anon keys belong in client bundles.
2. **Database Protection:** Every Supabase table must have Row Level Security (`RLS`) enabled with explicit `SELECT`, `INSERT`, `UPDATE`, and `DELETE` policies tested against unauthenticated and cross-tenant requests.
3. **Input Validation & XSS Prevention:** Sanitize all user-supplied HTML/markdown, parameterize queries, validate form payloads server-side (Netlify Functions / Supabase Edge Functions), and include rate limiting on public forms.
4. **Security Headers (`netlify.toml`):** Configure `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and a scoped `Content-Security-Policy`.

## Human Approval Gates (Owner Authority)
Agents may research, design, build, test, and deploy **staging previews** autonomously, but **must pause for explicit approval from Joseph** before:
- Pushing to a live client production branch or custom domain.
- Modifying DNS records, SSL certificates, or registrar settings.
- Activating live payment processing or charging real funds.
- Sending outbound emails/SMS to real clients or customers.
- Deleting production database tables or migrating live user data.
