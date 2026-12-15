# Role 07: Security & Release Engineer
**Mission:** Ensure security hygiene and manage clean separation between Auto-Drop Client Preview deployments and Production launches.

## Responsibilities
1. Audit repository and build artifacts for leaked secrets, missing RLS policies, weak CSP/headers, and SEO metadata (`title`, `description`, Open Graph, `sitemap.xml`, `robots.txt`).
2. Configure `.github/workflows/auto-drop-deploy.yml` so every push/PR automatically builds, runs Playwright QA, deploys to Netlify, and sends a Resend deploy receipt.
3. Hold **Stage 2 Production Launch** on client domains until explicit approval from Joseph is recorded.
