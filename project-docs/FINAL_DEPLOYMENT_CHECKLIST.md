# Final Deployment Checklist — Bright Tech & Security

**Prepared:** 2026-12-01  
**Project Path:** `E:\antigravity\bright-tech-security\`

---

## 1. Pre-Deployment Technical Checks

- [x] `npm run build` passes cleanly (18/18 static pages generated) — **PASS**
- [x] `npm run lint` passes with 0 errors and 0 warnings — **PASS**
- [x] Security headers configured in `next.config.ts` (`X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`) — **PASS**
- [x] `.gitignore` excludes `.env.local`, `.next/`, and `node_modules/` — **PASS**
- [x] Zero hardcoded secrets in codebase — **PASS**
- [ ] Dependency audit note: `npm audit --omit=dev` reports 2 transitive `postcss` advisories via `next@15.5.29` (fix requires breaking upgrade to `next@16.4.6`; low runtime risk as no user CSS is processed) — **PARTIAL**

## 2. Staging Deployment Checklist (Before Live DNS Cutover)

1. Deploy repository to staging (Vercel Preview or staging Node server).
2. Populate all confirmed values from `CLIENT_CONFIGURATION_CHECKLIST.md` into staging environment variables.
3. Verify `/sitemap.xml` and `/robots.txt` reference the staging/production domain (not `example.com`).
4. Submit one test inquiry on `/contact` and confirm email/webhook receipt.
5. Verify `whatsapp_click`, `phone_click`, and `lead_form_submit` in GA4 DebugView and Meta Events Manager Test Events.
6. Run Lighthouse on the live staging HTTPS URL.
7. Only after client sign-off: point production domain DNS, verify SSL, and submit `/sitemap.xml` to Google Search Console.
