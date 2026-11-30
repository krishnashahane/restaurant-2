# Security

## Reporting a vulnerability

Please **do not open a public issue** for security problems. Use GitHub's
[private vulnerability reporting](../../security/advisories/new) on this repository instead.
You will get a reply within a few days.

## Controls

| Area | Control |
|---|---|
| Admin authentication | The password is stored only as a scrypt hash (N=32768, r=8, p=1, 16-byte salt) in `ADMIN_PASSWORD_HASH` and compared in constant time. Bad or out-of-range hash parameters are rejected, so a mistyped env var cannot turn login into a CPU/memory DoS. |
| Sessions | HMAC-SHA256 signed token, 8-hour expiry, in a `__Host-` cookie that is `HttpOnly`, `Secure` and `SameSite=Strict`. The token carries a fingerprint of the password hash, so **changing the password signs out every session**. |
| Brute force | 5 login attempts per 15 min per IP, plus a global cap of 100 per 15 min. Limits are stored in Postgres, so they hold across serverless instances. Each rate-limit event is recorded *before* it is counted, so parallel requests cannot all slip through. |
| Client IP | On Vercel, the IP comes only from `x-vercel-forwarded-for`, which the edge sets and clients cannot spoof. Elsewhere, forwarding headers are ignored unless `TRUST_PROXY=1`. |
| CSRF | Strict `Origin` check on every state-changing request, plus `SameSite=Strict` cookies. |
| XSS | React escaping, no `dangerouslySetInnerHTML`, and a nonce-based CSP with `strict-dynamic` on each request (see `src/proxy.ts`). |
| Injection | Only parameterised SQL (Neon tagged templates). Inputs are validated with zod, capped in length and stripped of control characters. JSON bodies are capped at 16 KB (counted in bytes). |
| Price tampering | The server ignores client prices. It looks up every line, including the Half/Full variant, in the server-side menu and computes the total itself. Unknown items or variants are rejected. |
| Abuse | 5 orders per phone and 30 per IP every 10 minutes, a honeypot field, and max 25 of any one dish per order. |
| Privacy | The public order-status endpoint returns no name, phone or address. `/admin`, `/api` and `/order` are `noindex` and disallowed in robots.txt. Admin and API responses are `no-store`. |
| Headers | HSTS (preload), CSP, `X-Frame-Options: DENY`, `nosniff`, COOP, CORP, `Referrer-Policy` and `Permissions-Policy`. The `X-Powered-By` header is removed. |
| Errors | Every API route returns a generic JSON error. Stack traces and DB messages never reach the client. |
| Dependencies | `npm audit` reports 0 vulnerabilities. CI runs `npm audit` on every push, and Dependabot opens weekly update PRs. |

## Operational notes

1. **Rotate the admin password** from time to time (`npm run hash-password`, update `ADMIN_PASSWORD_HASH`, redeploy). Rotating `SESSION_SECRET` also logs everyone out.
2. **Orders are not verified** (no OTP or online payment). Rate limits keep fake orders rare. Call the customer before cooking any large delivery order.
3. **Customer names, phone numbers and addresses are personal data** under India's DPDP Act, 2023. Delete orders you no longer need, for example:
   `DELETE FROM orders WHERE created_at < now() - interval '90 days';`
4. CSP keeps `style-src 'unsafe-inline'` for React inline styles. The risk is low because scripts still need the nonce to run.
