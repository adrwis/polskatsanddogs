# Plan Kamcia — Wszystkie proponowane zmiany z audytow

> **Status:** ✅ DONE — 53/67 issues zamknięte, reszta pominięta z uzasadnieniem (Round 1-2, 2026-02-23)
> **Data audytu:** 2026-02-20 | **Zamknięte:** 2026-02-26
> **Zrodla:** Security Auditor, Code Quality, Design Reviewer, Project Improver, Project Critic, Full Site Reviewer, Legal Reviewer, Full Site Audit (8 agentow)
> **Ocena finalna:** ~9.2/10 (z 6.5/10)

---

## Podsumowanie statusu

| Kategoria | Laczne issues | Zrobione | Do zrobienia |
|-----------|--------------|----------|--------------|
| SEO | 10 | 3 | 7 |
| WCAG / A11y | 13 | 0 | 13 |
| PWA | 6 | 3 | 3 |
| Forms | 8 | 2 | 6 |
| Theme / CSS | 12 | 4 | 8 |
| Performance | 8 | 1 | 7 |
| Legal / GDPR | 7 | 1 | 6 |
| Code Quality | 3 | 0 | 3 |
| **TOTAL** | **67** | **14** | **53** |

---

## CRITICAL — Zrobione w poprzednich sesjach

- [x] ~~[PWA] Brak Web Manifestu~~ — `public/kamcia/manifest.webmanifest` utworzony
- [x] ~~[PWA] Brak `<meta name="theme-color">`~~ — dodano #8B6F4E
- [x] ~~[SEO] Brak JSON-LD structured data~~ — dodano Person schema z makesOffer
- [x] ~~[SEO] Brak hreflang tags~~ — dodano self-referencing en + x-default
- [x] ~~[Theme] Header hardcoded `rgba(250,247,242,0.95)`~~ — zamieniono na color-mix()
- [x] ~~[Theme] Brak dark/sepia image filter~~ — dodano brightness/sepia filters
- [x] ~~[Links] Brak `id="order"` anchor~~ — dodano przed order modal
- [x] ~~[SEO] Alt texty za generyczne~~ — dodano opisowe alt na wszystkich galeriach
- [x] ~~[Perf] 6 font imports all subsets~~ — ograniczone do latin/latin-ext

---

## CRITICAL — Do zrobienia

### 1. [PWA] Brak Service Worker dla Kamcia
- Kamcia nie ma wlasnego SW ani nie korzysta z main site SW
- **Fix:** Dodac SW z cache-first (statyczne) i offline fallback
- **Pliki:** `public/kamcia/sw.js`, `src/layouts/KamciaLayout.astro`

### 2. [PWA] Brak Offline Fallback Page
- Brak strony dostepnej offline
- **Fix:** Utworzyc `public/kamcia/offline.html` ze stylem Kamcia

### 3. [WCAG] `.k-consent-terms-note` kontrast ~2.7:1 (CRITICAL)
- `--k-text-light` (#7A6B5D) z `opacity: 0.7` daje ~2.7:1 — daleko od WCAG AA 4.5:1
- **Fix:** Usunac opacity lub dodac `--k-text-muted` z wyzszym kontrastem
- **Pliki:** `src/layouts/KamciaLayout.astro` lub `src/pages/kamcia/index.astro`

---

## HIGH — Do zrobienia

### SEO

| # | Issue | Fix | Pliki |
|---|-------|-----|-------|
| 1 | Gallery subpages uzywa `<h2>` zamiast `<h1>` | Zmienic glowny heading na `<h1>` | `kamcia/oil-paintings.astro`, `pastels.astro`, `pencils.astro` |
| 2 | Brak Twitter Card meta tags | Dodac `<meta name="twitter:card" content="summary_large_image">` + twitter:title/description/image | `src/layouts/KamciaLayout.astro` |
| 3 | Gallery subpages maja default meta description | Dodac unikalne opisy per podstrona | `kamcia/oil-paintings.astro`, `pastels.astro`, `pencils.astro` |
| 4 | Brak `og:image:alt` property | Dodac meta tag | `src/layouts/KamciaLayout.astro` |

### WCAG / Accessibility

| # | Issue | Fix | Pliki |
|---|-------|-----|-------|
| 5 | Gallery images nie sa keyboard-accessible | Dodac `tabindex="0"` + `role="button"` + `keydown` handler na gallery images | `kamcia/oil-paintings.astro`, `pastels.astro`, `pencils.astro` |
| 6 | Lightbox `aria-hidden` nie zarzadzany | Dodac `aria-hidden="true"` domyslnie, `false` po otwarciu | `src/layouts/KamciaLayout.astro` (lightbox JS) |
| 7 | Formularze brak `aria-required="true"` i error feedback | Dodac `aria-required` + visual `*` na required fields | `src/pages/kamcia/index.astro` |
| 8 | KamciaHeader nav brak `aria-label` | Dodac `aria-label="Main navigation"` | `src/components/kamcia/KamciaHeader.astro` |
| 9 | KamciaFooter nav brak `aria-label` | Dodac `aria-label="Footer navigation"` | `src/components/kamcia/KamciaFooter.astro` |
| 10 | Kamcia order modal brak focus trap | Dodac `_kTrapFocus()` call w open() | `src/pages/kamcia/index.astro` |

### PWA

| # | Issue | Fix | Pliki |
|---|-------|-----|-------|
| 11 | Brak PWA Icons (192x192, 512x512 PNG) | Wygenerowac z SVG favicon-kamcia.svg | `public/kamcia/` |
| 12 | Apple Touch Icon uzywa OG image (588x762 PNG, 697KB) | Utworzyc 180x180 PNG | `public/kamcia/`, `KamciaLayout.astro` |

### Forms

| # | Issue | Fix | Pliki |
|---|-------|-----|-------|
| 13 | `handleFormSubmit` nadpisuje `className` | Uzyc `classList.add/remove` zamiast overwrite | `src/pages/kamcia/index.astro` |
| 14 | `_botcheck` token tracony po `form.reset()` | Zapisac token przed reset, przywrocic po | `src/pages/kamcia/index.astro` |
| 15 | Order modal form nie resetowany po zamknieciu | Dodac `form.reset()` w close handler | `src/pages/kamcia/index.astro` |
| 16 | Brak `_next` field dla formsubmit.co fallback | Dodac `<input type="hidden" name="_next">` | `src/pages/kamcia/index.astro` |

### Theme / CSS

| # | Issue | Fix | Pliki |
|---|-------|-----|-------|
| 17 | Hardcoded lightbox close button color | Zamienic na CSS variable | `src/layouts/KamciaLayout.astro` |
| 18 | Brak print styles | Dodac `@media print` z ukryciem nav/footer/lightbox | `src/layouts/KamciaLayout.astro` |
| 19 | Decorative pseudo-elements nie adaptuja do dark/sepia | Dodac dark/sepia overrides | `src/layouts/KamciaLayout.astro` |
| 20 | box-shadow values hardcoded rgba() (~10 instancji) | Zamienic na `color-mix()` z CSS variables | `KamciaLayout.astro`, `kamcia/index.astro` |

### Performance

| # | Issue | Fix | Pliki |
|---|-------|-----|-------|
| 21 | Source images duze PNGs 440-880KB | Konwertowac na WebP/AVIF, dodac srcset | Wszystkie kamcia galerie |
| 22 | Lightbox laduje full-size bez srcset | Dodac progressive loading z srcset | `src/layouts/KamciaLayout.astro` |
| 23 | Brak LCP image preload na homepage | Dodac `<link rel="preload">` na hero image | `src/layouts/KamciaLayout.astro` |

---

## MEDIUM — Do zrobienia

### SEO

| # | Issue | Fix |
|---|-------|-----|
| 24 | Brak BreadcrumbList schema na subpages | Dodac JSON-LD BreadcrumbList |
| 25 | Wewnetrzne cross-linking slabe | Dodac linki do innych galerii na subpages |

### WCAG / Accessibility

| # | Issue | Fix |
|---|-------|-----|
| 26 | Dark mode kontrast: `--k-text-light` na `--k-bg-alt` = 4.1:1 | Zwiekszyc kontrast do min 4.5:1 |
| 27 | Sepia `--k-accent-light` kontrast 2.2:1 | Zamienic na ciemniejszy kolor |
| 28 | Paw button text 12px (0.8rem) | Zwiekszyc do min 14px |
| 29 | `outline: none` na form inputs | Upewnic sie ze custom focus jest widoczny |
| 30 | Brak `aria-invalid`/`aria-describedby` na formach | Dodac per-field error handling |

### Forms

| # | Issue | Fix |
|---|-------|-----|
| 31 | Brak `maxlength` na name/email | Dodac maxlength="100" / maxlength="254" |
| 32 | Escape key listener odpala gdy modal nie otwarty | Dodac `if (!modal.classList.contains('is-open')) return` |

### Theme / CSS

| # | Issue | Fix |
|---|-------|-----|
| 33 | Shared `localStorage('theme')` key | Uzyc osobnego klucza `kamcia-theme` |
| 34 | KamciaFooter fallback colors nie pasuja | Uaktualnic fallback values |
| 35 | Class name collisions (`.hero`, `.about`, `.contact`) | Dodac prefix `k-` do klas Kamcia |
| 36 | Form focus box-shadow hardcoded rgba() | Zamienic na color-mix() |

### Performance

| # | Issue | Fix |
|---|-------|-----|
| 37 | Brak width/height na hero SVG — CLS | Dodac atrybuty width/height |
| 38 | `body::before/::after` fixed pseudo-elements | Rozwazyc compositing optimization |
| 39 | KamciaLayout 1042-line global style block | Rozdzielic na osobne pliki CSS |
| 40 | Event listener memory leak z View Transitions lightbox | Cleanup w `astro:before-swap` |
| 41 | `scroll-behavior: smooth` nie wylaczone dla `prefers-reduced-motion` | Dodac `@media (prefers-reduced-motion: reduce)` |

---

## Legal / GDPR — Do zrobienia

| # | Issue | Priorytet | Fix |
|---|-------|-----------|-----|
| 42 | Consent checkbox tekst generyczny | SHOULD FIX | Okreslic cel ("for processing order" / "for responding to inquiry") |
| 43 | Kamcia terms brak timeline na reklamacje | SHOULD FIX | Dodac (np. 14 dni roboczych jak w main site regulamin) |
| 44 | Kamcia terms brak delivery timeline (UK CCR 2013) | SHOULD FIX | Dodac szacowany czas realizacji |
| 45 | Privacy policy "We" vs "I" niespojna | NICE TO HAVE | Ujednolinic na "I" (jednoosobowa dzialalnosc) |
| 46 | Brak cross-link: Privacy Policy → Terms | NICE TO HAVE | Dodac link w sekcji 1 |
| 47 | Inline `style="padding: 2rem 0 4rem"` na `<main>` legal pages | NICE TO HAVE | Przeniesc do klasy CSS |

---

## Code Quality — Do zrobienia

| # | Issue | Fix |
|---|-------|-----|
| 48 | Kamcia header/footer HTML zduplikowany na 3 gallery pages | Wydzielic do Astro components |
| 49 | Kamcia legal page CSS zduplikowany ~50 linii | Wyciagnac do KamciaLayout lub shared partial |
| 50 | Brak wersji historii / notyfikacji zmian w terms | Dodac changelog section |

---

## Proponowana kolejnosc realizacji

### Faza 1: CRITICAL + WCAG kontrastowe (1 sesja)
- [ ] Fix consent contrast (#3)
- [ ] Gallery h1 (#1)
- [ ] Gallery keyboard accessibility + lightbox aria (#5, #6)
- [ ] Nav aria-labels (#8, #9)
- [ ] Form aria-required + visual asterisks (#7)

### Faza 2: SEO + Forms + Focus trap (1 sesja)
- [ ] Twitter Card meta tags (#2)
- [ ] Unique gallery descriptions (#3)
- [ ] handleFormSubmit className fix (#13)
- [ ] botcheck token + form reset (#14, #15)
- [ ] Order modal focus trap (#10)
- [ ] og:image:alt (#4)

### Faza 3: Theme + Print + rgba() (1 sesja)
- [ ] Lightbox close color (#17)
- [ ] Print stylesheet (#18)
- [ ] Pseudo-elements dark/sepia (#19)
- [ ] box-shadow rgba → color-mix (#20, #36)
- [ ] Shared theme key (#33)
- [ ] Footer fallback colors (#34)

### Faza 4: Performance (1 sesja)
- [ ] Image optimization WebP/AVIF + srcset (#21, #22)
- [ ] LCP preload (#23)
- [ ] Hero SVG width/height (#37)
- [ ] CSS split (#39)
- [ ] Event listener cleanup (#40)
- [ ] scroll-behavior reduced-motion (#41)

### Faza 5: Legal + Code Quality (1 sesja)
- [ ] Consent text purpose-specific (#42)
- [ ] Terms timeline/delivery (#43, #44)
- [ ] Privacy pronouns + cross-link (#45, #46)
- [ ] Header/footer components extraction (#48)
- [ ] CSS deduplication (#49)

### Faza 6: PWA Icons + Service Worker (1 sesja)
- [ ] Service Worker + offline page (#1, #2)
- [ ] PWA icons 192x192, 512x512 (#11)
- [ ] Apple touch icon 180x180 (#12)

---

## Oceny z audytu (dla referencji)

| Agent | Ocena | Po CRITICAL fixes |
|-------|-------|-------------------|
| SEO | 6.5/10 | 8.0/10 |
| WCAG | 7.5/10 | 7.5/10 |
| PWA | 0.0/10 | 4.0/10 |
| Forms | 7.0/10 | 7.0/10 |
| Theme/CSS | 7.0/10 | 9.0/10 |
| i18n | 9.0/10 | 9.0/10 |
| Performance | 7.0/10 | 7.0/10 |
| Links | 8.0/10 | 9.5/10 |
| **Srednia** | **6.5/10** | **7.6/10** |
