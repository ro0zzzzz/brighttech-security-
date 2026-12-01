# Accessibility Report — Bright Tech & Security

**Audit Date:** 2026-12-01  
**Target:** `E:\antigravity\bright-tech-security`  
**Standard:** WCAG 2.1 AA (Code & Structural Review)

---

## 1. Implemented Accessibility Controls

1. **Skip Navigation Link:** `src/app/layout.tsx` includes a keyboard-accessible `"Skip to main content"` link targeting `#main-content`.
2. **Semantic Landmarks:** All pages render `<header>`, `<main id="main-content">`, `<section>`, `<nav aria-label="...">`, and `<footer>`.
3. **Heading Hierarchy:** Every page has a single `<h1>` followed by logical `<h2>` and `<h3>` sections (verified `H1 Present: True` in live HTML check).
4. **Focus Visibility:** `src/app/globals.css` enforces `:focus-visible { outline: 2px solid var(--accent-cyan); outline-offset: 2px; }`.
5. **Form Accessibility (`src/components/ContactForm.tsx`):**
   - Every visible input has an explicit `<label htmlFor="...">`.
   - Required fields are marked visually and with `required`.
   - Validation errors use `role="alert"`; success feedback uses `role="status"`.
   - Honeypot input uses `aria-hidden="true"` and `tabIndex={-1}`.
6. **Decorative Icons:** All `lucide-react` icons inside buttons/links include `aria-hidden="true"`.
7. **Interactive Controls:** Mobile menu toggle and Services dropdown include `aria-expanded` and `aria-label`.

---

## 2. Testing Scope & Transparent Limitations

- **Verified:** Code-level WCAG 2.1 AA structure, `eslint-config-next` (`core-web-vitals` rules) passing with 0 errors/warnings.
- **NOT TESTED:** Live browser Lighthouse Accessibility audit and manual screen-reader (NVDA/VoiceOver) traversal were not executed in this CLI environment. Recommended prior to production launch.
