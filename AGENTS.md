# Project notes

## Eleven Dental Clinic — bilingual website concept

Arabic-first (RTL) marketing site for a dental clinic in Miami, Alexandria. Arabic is the default; English is a real LTR layout, not a translation overlay. Language choice is stored in `localStorage` under `eleven-lang` and also accepted via `?lang=ar|en`.

### Stack
- Vite+ (React 19 + TypeScript), TanStack Router, plain CSS (no UI kit), lucide icons.
- `bun run dev -- --port $PORT --host 0.0.0.0 --strictPort` for preview, `bun run build`, `bun run lint`, `bun run typecheck`.
- `vite.config.ts`: keep `server.allowedHosts` guarded by `FREECODE_PREVIEW_HOST`. The generated `vite-plus` Oxlint JS plugin crashes on this VM (Rust panic) — it is intentionally removed; do not re-add.

### Content rules (important)
- **Never invent** clinic facts: founding date, years of experience, prices, payment methods, working hours, email, doctors' full names/specialties/degrees, or testimonials. Placeholders must stay visibly labeled ("pending clinic approval").
- Only these services are confirmed: dental fillings, deep cleaning, dental cleaning, dental crowns, cosmetic dentistry. The list is designed to grow — add an entry to `src/content/services.ts` and routes/pages pick it up.
- Doctors: Dr. Peter, Dr. Beshoy Makram, Dr. Mina. Portraits are generated placeholder frames (initials), never stock photos of other people presented as the doctors.
- Photos in `public/images` are Unsplash stock, downloaded and optimized to WebP. Every use is labeled "representative image". Replace with real clinic photography before launch.
- Phone `+201002082718`; WhatsApp uses the same number. Address and social links live in `src/content/clinic.ts`.

### Structure
- All copy: `src/content/*` as `{ ar, en }` pairs. UI tweaks should not require touching page components.
- `useTr()` localizes a single `{ar,en}` value; `useTrList()` localizes arrays of localized items (`[ {ar,en}, ... ]`). Do not pass arrays of localized objects to `useTr()`.
- Booking form (`src/components/BookingForm.tsx`) has **no backend**: it validates, then opens WhatsApp with a prepared message. Copy must never claim an appointment is booked.
- SEO: `usePageMeta` updates title, description, canonical, hreflang, Open Graph and the `Dentist` JSON-LD block per locale.

### Verification
- `test-results/browser-checks.json` records the latest Playwright run (144 checks: routes, RTL/LTR geometry, language persistence, FAQ, form validation + WhatsApp payload, mobile menu, a11y labels, structured data). Regenerate with the suite when content changes.
- Headless Chromium here is `/usr/bin/chromium-headless-shell`; Playwright's bundled browser is absent.
