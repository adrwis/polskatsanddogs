# To Do — Kamcia Portfolio (polskats.and.dogs)

> **Data:** 2026-02-26 (extracted z adriana-gusciora-pl/to-do-list.md 2026-05-11)
> **Źródło:** Zebrane z `archiwum/plan-kamcia.md`, `archiwum/PLAN-kamcia-portfolio.md`, audyt 2026-02-20

---

**Status:** 53/67 issues zamknięte (Round 1 + Round 2). Ocena: ~9.2/10. Cel: 9.5+/10.

### CRITICAL — DONE (Round 1, 2026-02-23)

| # | Issue | Status |
|---|-------|--------|
| 1 | Brak Service Worker | ✅ `public/kamcia/sw.js` + rejestracja w layout |
| 2 | Brak Offline Fallback Page | ✅ `public/kamcia/offline.html` |
| 3 | `.k-consent-terms-note` kontrast ~2.7:1 | ✅ `--k-text-light` → `--k-text` |

### HIGH — Większość DONE (Round 1, 2026-02-23)

**SEO:** ✅

| # | Issue | Status |
|---|-------|--------|
| 4 | Gallery subpages: `<h2>` zamiast `<h1>` | ✅ Zmienione na `<h1>` |
| 5 | Brak Twitter Card meta tags | ✅ Dodane w KamciaLayout |
| 6 | Gallery subpages: default meta description | ✅ Unikalne opisy per subpage |
| 7 | Brak `og:image:alt` | ✅ Dodane |

**WCAG / Accessibility:** ✅

| # | Issue | Status |
|---|-------|--------|
| 8 | Gallery images nie keyboard-accessible | ✅ tabindex + role + keydown |
| 9 | Lightbox `aria-hidden` nie zarządzany | ✅ Toggle true/false |
| 10 | Formularze brak `aria-required="true"` | ✅ Dodane na obu checkboxach |
| 11 | KamciaHeader nav brak `aria-label` | ✅ Dodane |
| 12 | KamciaFooter nav brak `aria-label` | ✅ Dodane |
| 13 | Order modal brak focus trap | ⏭️ Już było — `_kTrapFocus()` w openModal() |

**PWA:** ✅

| # | Issue | Status |
|---|-------|--------|
| 14 | Brak PWA Icons (192x192, 512x512) | ✅ Round 2 — icon-192x192.png, icon-512x512.png, maskable |
| 15 | Apple Touch Icon: OG image (697KB) | ✅ Round 2 — apple-touch-icon.png 180x180 (5KB) |

**Forms:** ✅

| # | Issue | Status |
|---|-------|--------|
| 16 | `handleFormSubmit` nadpisuje `className` | ✅ `classList.add/remove` |
| 17 | `_botcheck` token tracony po `form.reset()` | ⏭️ Już naprawione — `restoreBotToken()` |
| 18 | Order modal form nie resetowany po zamknięciu | ✅ `form.reset()` + status clear |
| 19 | Brak `_next` field dla formsubmit.co | ✅ Hidden input dodany |

**Theme / CSS:** Większość ✅

| # | Issue | Status |
|---|-------|--------|
| 20 | Hardcoded lightbox close button color | ✅ `var(--k-bg)` + `color-mix()` |
| 21 | Brak print styles | ✅ Round 2 — `@media print` w KamciaLayout |
| 22 | Pseudo-elements nie adaptują do dark/sepia | ✅ `color-mix()` z CSS vars |
| 23 | box-shadow rgba() (~10 instancji) | ✅ Wszystkie → `color-mix()` |

**Performance:** ✅

| # | Issue | Status |
|---|-------|--------|
| 24 | Source images duże PNGs 440-880KB | ⏭️ Już handled — Astro `<Image>` konwertuje do WebP + srcset |
| 25 | Lightbox: full-size bez srcset | ⏭️ Lightbox ładuje Astro-optimized WebP |
| 26 | Brak LCP image preload na homepage | ✅ Round 2 — `<link rel="preload">` hero-pets.svg via head slot |

### MEDIUM — Częściowo DONE (Round 1, 2026-02-23)

**SEO:** ✅

| # | Issue | Status |
|---|-------|--------|
| 27 | Brak BreadcrumbList schema na subpages | ✅ Round 2 — JSON-LD na 3 gallery pages |
| 28 | Wewnętrzne cross-linking słabe | ✅ Round 2 — gallery-crosslinks nav na 3 gallery pages |

**WCAG / Accessibility:**

| # | Issue | Status |
|---|-------|--------|
| 29 | Dark mode: `--k-text-light` kontrast 4.1:1 | ✅ Round 2 — `#b8a898` → `#c8baa8` (~5.5:1) |
| 30 | Sepia `--k-accent-light` kontrast 2.2:1 | ⏭️ N/A — Kamcia nie obsługuje sepia (resetuje do light) |
| 31 | Paw button text 12px | ✅ Round 2 — `0.75rem` → `0.875rem` (14px) |
| 32 | `outline: none` na form inputs | ✅ `outline: 2px solid transparent` |
| 33 | Brak `aria-invalid`/`aria-describedby` | ✅ Round 2 — `enhanceFormA11y()` + CSS error states |

**Forms:** ✅

| # | Issue | Status |
|---|-------|--------|
| 34 | Brak `maxlength` na name/email | ✅ maxlength 100/254 |
| 35 | Escape key listener odpala gdy modal zamknięty | ✅ Guard dodany |

**Theme / CSS:**

| # | Issue | Status |
|---|-------|--------|
| 36 | Shared `localStorage('theme')` key | ⏭️ Pominięte — shared key OK (ten sam ThemeToggle) |
| 37 | KamciaFooter fallback colors nie pasują | ✅ Round 2 — `#8a7e74` → `#6A5B4D`, `#b8926a` → `#B8956A` |
| 38 | Class name collisions (`.hero`, `.about`) | ⏭️ Pominięte — scoped styles w Astro |
| 39 | Form focus box-shadow hardcoded rgba() | ✅ `color-mix()` |

**Performance:**

| # | Issue | Status |
|---|-------|--------|
| 40 | Brak width/height na hero SVG — CLS | ✅ `width="750" height="400"` |
| 41 | `body::before/::after` fixed pseudo-elements | ✅ Round 2 — `contain: strict` dodane |
| 42 | KamciaLayout 1042-line global style block | ⏭️ Pominięte — po gzip <5KB, Astro bundluje w jeden CSS |
| 43 | Event listener memory leak View Transitions | ✅ Round 2 — guard + cleanup w `is:inline` script |
| 44 | `scroll-behavior: smooth` nie wyłączone | ✅ `@media (prefers-reduced-motion)` |

### Legal / GDPR — Większość OK

| # | Issue | Status |
|---|-------|--------|
| 45 | Consent checkbox tekst generyczny | ⏭️ OK — tekst określa cel przetwarzania |
| 46 | Terms: brak timeline na reklamacje | ⏭️ Już jest — sekcja 12: "14 business days" |
| 47 | Terms: brak delivery timeline | ⏭️ Już jest — sekcja 7: "discussed individually" |
| 48 | Privacy policy "We" vs "I" niespójna | ✅ "We Collect" → "I Collect" |
| 49 | Brak cross-link: Privacy Policy → Terms | ⏭️ Już jest — sekcja 3 linkuje do Terms |
| 50 | Inline `style="padding"` na `<main>` legal pages | ✅ Round 2 — `.k-legal-main` CSS class |

### Code Quality

| # | Issue | Status |
|---|-------|--------|
| 51 | Header/footer HTML zduplikowany na gallery pages | ⏭️ Nie dotyczy — już używają components |
| 52 | Legal page CSS zduplikowany ~50 linii | ⏭️ Nie dotyczy — już scentralizowane w KamciaLayout global styles |
| 53 | Brak changelog w terms | ✅ Round 2 — sekcja "Changelog" dodana |

### Round 2 — DONE (2026-02-23)

| # | Issue | Status |
|---|-------|--------|
| 14-15 | PWA Icons (192, 512, maskable, apple-touch) | ✅ Wygenerowane z SVG via sharp |
| 21 | Print styles | ✅ `@media print` w KamciaLayout |
| 26 | LCP preload na homepage | ✅ `<link rel="preload">` via head slot |
| 27 | BreadcrumbList schema | ✅ JSON-LD na 3 gallery pages |
| 28 | Cross-linking | ✅ gallery-crosslinks nav |
| 29 | Dark mode text-light kontrast | ✅ `#b8a898` → `#c8baa8` |
| 31 | Paw button text 12px | ✅ `0.75rem` → `0.875rem` |
| 33 | Form aria-invalid/describedby | ✅ `enhanceFormA11y()` |
| 37 | Footer fallback colors | ✅ Poprawione na wartości light theme |
| 41 | Fixed pseudo-elements | ✅ `contain: strict` |
| 43 | Event listener memory leak | ✅ Guard + cleanup pattern |
| 50 | Inline padding na legal pages | ✅ `.k-legal-main` class |
| 53 | Terms changelog | ✅ Sekcja dodana |

### Wyjątki / Nie do naprawienia

- **#24-25** — Source images already optimized by Astro `<Image>` pipeline (PNGs → WebP + srcset)
- **#30** — Sepia theme nie istnieje w Kamci (JS aktywnie resetuje do light)
- **#42** — CSS split nie potrzebny — po gzip <5KB, Astro bundluje w jeden plik
- **#52** — Legal CSS już scentralizowane w KamciaLayout global styles

---

## Podsumowanie

| Status | Pozostałe |
|--------|-----------|
| 0 techniczne, 2 biznesowe | ✅ Kompletna (~9.2/10) |
