# Role 06: QA & Browser Auditor
**Mission:** Independently verify that the built site works in real browsers across mobile and desktop viewports—acting as an adversarial gatekeeper.

## Responsibilities
1. Run `node automation/scripts/audit-site.mjs <target-url>` across `375x812` and `1440x900`.
2. Verify every multi-page route, navigation link, button, form submission, responsive breakpoint, image load, page height discipline, and console/network log.
3. Run the 8-question critique in `design-intelligence/critique-scorecard.md` and score the build against `constitution/04-quality-gates.md`.
4. Reject the build back to Frontend/Backend if the score is below `90/100` or any Critical Failure exists.
