# Changelog — Kamcia (polskats.and.dogs)

## 2026-02-23 — Mega-fix: CRITICAL + HIGH + MEDIUM (~26 issues)

### CRITICAL (3/3)
- **Kontrast `.k-consent-terms-note`** — `--k-text-light` → `--k-text` (4.5:1+ WCAG AA)
- **Service Worker** — nowy `public/kamcia/sw.js` (cache-first + offline navigation fallback)
- **Offline fallback** — nowy `public/kamcia/offline.html` (stylowana strona offline)

### HIGH SEO (4/4)
- **Gallery subpages `<h1>`** — zmiana z `<h2>` na `<h1>` (oil-paintings, pastels, pencils)
- **Twitter Card** — meta tagi: `twitter:card`, `twitter:title`, `twitter:description`, `twitter:image`, `twitter:image:alt`
- **`og:image:alt`** — dodany w KamciaLayout.astro
- **Unikalne meta descriptions** — każda gallery subpage ma własny opis

### HIGH WCAG (6/6)
- **Gallery images keyboard** — `tabindex="0"`, `role="button"`, keydown (Enter/Space) do lightbox
- **Lightbox `aria-hidden`** — toggle `true`/`false` przy open/close
- **`aria-required="true"`** — na obu consent checkboxach
- **`aria-label="Main navigation"`** — KamciaHeader nav
- **`aria-label="Footer navigation"`** — KamciaFooter nav
- **Lightbox hint** — dodany tekst "press Escape to close"

### HIGH Forms (4/4)
- **Order modal reset** — `form.reset()` + status clear na close
- **`maxlength`** — name: 100, email: 254 (oba formularze)
- **`_next` hidden field** — dodany na oba formularze (formsubmit.co redirect)
- **form-submit.ts** — `className` → `classList.add/remove` (fix: zachowuje base class `k-form-status`)

### HIGH Theme/CSS (7 instancji)
- **Lightbox close button** — `#fff` / `rgba(255,255,255,...)` → `var(--k-bg)` / `color-mix()`
- **Lightbox background** — `rgba(61,50,41,0.88)` → `color-mix(in srgb, var(--k-text) 88%, transparent)`
- **Gallery item box-shadow** — 2× `rgba()` → `color-mix()`
- **Button hover box-shadow** — `rgba(139,111,78,0.25)` → `color-mix()`
- **Paw button drop-shadow** — 2× `rgba()` → `color-mix()`
- **Hero illustration shadow** — `rgba()` → `color-mix()`
- **Portfolio tile box-shadow** — 2× `rgba()` → `color-mix()`
- **body::before grain** — `rgba()` → `color-mix()`
- **Hero gradient** — `rgba(212,188,154)` → `color-mix(var(--k-accent-light))`
- **About photo shadow** — `rgba()` → `color-mix()`
- **Form input focus shadow** — `rgba()` → `color-mix()`

### MEDIUM (5)
- **Form focus** — `outline: none` → `outline: 2px solid transparent` (visible w high-contrast)
- **Hero SVG CLS** — dodane `width="750" height="400"`
- **`scroll-behavior: auto`** — `@media (prefers-reduced-motion: reduce)`
- **Privacy Policy** — "What Data We Collect" → "What Data I Collect"
- **Escape key guard** — listener sprawdza `modal.classList.contains('is-open')`

### Pliki zmienione
- `src/layouts/KamciaLayout.astro` — SEO, WCAG, theme, lightbox, SW registration
- `src/pages/kamcia/index.astro` — forms, hero CLS, rgba→color-mix
- `src/pages/kamcia/oil-paintings.astro` — h1, description
- `src/pages/kamcia/pastels.astro` — h1, description
- `src/pages/kamcia/pencils.astro` — h1, description
- `src/pages/kamcia/privacy-policy.astro` — "We" → "I"
- `src/components/kamcia/KamciaHeader.astro` — aria-label
- `src/components/kamcia/KamciaFooter.astro` — aria-label
- `src/scripts/form-submit.ts` — classList fix
- `public/kamcia/sw.js` — NOWY
- `public/kamcia/offline.html` — NOWY

---

## 2026-02-20

### Dodane
- **Favicon "KW"** — dedykowany SVG favicon z inicjałami KW w ciepłych brązach
- **OG image** — Golden Retriever z galerii jako social media preview (`og-kamcia.png`)
- **Hamburger menu na mobile** — responsywne menu z animacją hamburger → X, auto-close po kliknięciu
- **Dark mode / Sepia** — ThemeToggle (sun/moon/book), 3 tryby, localStorage persistence
- **View Transitions** — płynne przejścia między stronami (Astro ViewTransitions)
- **Descriptive alt-text** — 10 obrazów galerii z opisowymi alt tekstami
- **Textarea maxlength** — contact (2000), order details (3000), questions (1000)
- **RODO alignment** — Art. 21 GDPR explicit + nowa sekcja Social Media (Meta joint controller)

---

## 2026-02-19

### Dodane
- **Podstrona Kamcia** — kompletna strona artystyczna dla Kamili Wiśniewskiej
  - Strona główna (`/kamcia/`) z sekcjami: Hero, About Me, Portfolio, Contact, Order a Painting (modal)
  - Podstrona galerii **Oil Paintings** (`/kamcia/oil-paintings`) — 3 portrety
  - Podstrona galerii **Pastels** (`/kamcia/pastels`) — 4 portrety
  - Podstrona galerii **Pencils** (`/kamcia/pencils`) — 3 portrety
- **10 prawdziwych zdjęć portretów** z folderu `Kamcia/portrety/` wgrane do `public/kamcia/portrety/`
- **KamciaLayout.astro** — dedykowany layout z ciepłą paletą kolorów (kremowy, beżowy, złoty brąz)
  - Fonty: Dancing Script, Cormorant Garamond, Cardo
  - Animacje scroll-on-view
  - Responsywność mobile/tablet/desktop
- **Formularz kontaktowy** i **formularz zamówienia** (popup modal) — wysyłka przez FormSubmit na kwisniewska91@gmail.com
- **Dekoracyjne tła**:
  - Łapki psie i kocie rozrzucone jako wzór SVG na całej stronie
  - Kontur siedzącego kota w sekcji About Me
  - Kontur siedzącego psa w sekcji Contact
  - Subtelna tekstura papieru artystycznego
- **Ilustracja Hero** — SVG z bawiącymi się pieskami, kotkiem i kłębkiem wełny, serduszkami i łapkami
- **Sticky header** — nawigacja przyklejona do góry strony z efektem blur i cieniem po scrollu
- **Nawigacja** — Home | About Me | Portfolio | Order a Painting (na wszystkich stronach)

### Ulepszenia designu (2026-02-19, batch 2)
- **Hero: większa ilustracja + CTA** — powiększona ilustracja ze zwierzętami (860px), ciepły radialny gradient w tle, dwa przyciski: "View Portfolio" i "Order a Painting"
- **Zdjęcie Kamili: artystyczna ramka** — efekt "zdjęcia przypiętego do tablicy" z delikatną rotacją (-2deg), białą ramką, dekoracyjnym paskiem taśmy i ozdobnym rogiem; hover prostuje zdjęcie
- **Lightbox na galeriach** — kliknięcie w zdjęcie w galerii otwiera je na pełny ekran z ciemnym blur overlay, zamykanie kliknięciem/Escape; automatycznie działa na wszystkich podstronach galerii
- **Dekoracyjne przejścia między sekcjami** — divider z trzema łapkami i gradientowymi liniami między About/Portfolio i Portfolio/Contact

### Przyciski CTA w kształcie łapek (2026-02-19, batch 3)
- **Paw-shaped CTA buttons** — przyciski "View Portfolio" i "Order a Painting" w hero w kształcie psiej łapki (wzorowane na `Kamcia/lapka.png`)
  - SVG path dla głównej poduszki + 4 ellipsy na paluszki
  - Oba przyciski w brązowym kolorze (`--k-accent-dark`), hover rozjaśnia do `--k-accent`
  - Tekst wycentrowany na głównej poduszce
  - Drop-shadow + animacja hover (scale + lift)
  - Rozmiar dopasowany, żeby ilustracja ze zwierzętami była widoczna bez scrollowania

### Pliki
- `src/layouts/KamciaLayout.astro`
- `src/pages/kamcia/index.astro`
- `src/pages/kamcia/oil-paintings.astro`
- `src/pages/kamcia/pastels.astro`
- `src/pages/kamcia/pencils.astro`
- `public/kamcia/portrety/1-10.png`
- `public/kamcia/hero-pets.svg`
- `public/kamcia/bg-paws.svg`
- `public/kamcia/bg-cat.svg`
- `public/kamcia/bg-dog.svg`
