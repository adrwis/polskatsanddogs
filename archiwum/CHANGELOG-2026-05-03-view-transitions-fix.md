# Changelog — 2026-05-03 (Kamcia/polskatsanddogs — View Transitions fix)

## Podsumowanie

Naprawiono "pustą stronę" po nawigacji między podstronami na `adrwis.github.io/polskatsanddogs/`. Przyczyna: skrypty inline w body nie odpalały się ponownie po swapie ClientRoutera Astro (`<ViewTransitions />`), więc `IntersectionObserver` zarządzający animacją `.animate-on-scroll` (opacity 0→1) podpinał się tylko do elementów pierwszej załadowanej strony.

**Repo:** `adrwis/polskatsanddogs`
**Build:** ✅ pnpm build OK (6 stron, 25 obrazów, 2.16s)
**Pliki zmienione:** 3

---

## Bug — "pusta strona" po kliknięciu w portfolio

**Symptom (zgłoszenie Adriany):** "jak sie gdzies chodzi to nagle jest pusta strona — obrazki sie nie pojawiaja"

**Reprodukcja (Playwright):**

| Scenariusz | `.k-gallery-item.is-visible` | Pierwsza karta opacity |
|------------|------------------------------|------------------------|
| Bezpośredni load `/oil-paintings/` | 3 / 3 | 1.0 ✅ |
| Home → klik kafelek (View Transition) | 0 / 3 | **0.0 ❌** |
| Po ręcznym re-init obserwatora | 3 / 3 | 1.0 |

Kafelki istniały w DOM (bbox 326×408 px, `<img>` załadowany, `naturalWidth > 0`), ale CSS trzymał je na `opacity: 0; transform: translateY(24px)`, bo klasa `.is-visible` nigdy nie została dodana.

**Root cause:** `<script is:inline>` w `KamciaLayout.astro` był zapakowany w IIFE `(function(){...})()`, który wykonuje się tylko raz — przy pierwszym parsie body. Po swapie ClientRoutera (`<ViewTransitions />`) Astro podstawia nowe body, ale nie wymusza ponownego wykonania inline IIFE. `window._kObserver` z pierwszej strony obserwował już-odpięte węzły.

Ten sam mechanizm psuł:
- **Lightbox galerii** — listenery na `.k-gallery-img img` podpięte do węzłów z poprzedniej strony
- **Modal "Order a Painting"** na home — `const modal = document.getElementById('order-modal')` zachowywał stary, odpięty węzeł po powrocie ze subpage
- **Hamburger menu** w `KamciaHeader.astro` — listener na `.k-menu-toggle` ginął po swapie
- **Submit handlers** formularzy contact/order — przypięte do konkretnych węzłów `<form>`

---

## Fix — re-init na `astro:page-load`

Wzorzec ten sam, co już działający `ThemeToggle.astro` (call funkcji + listener na `astro:after-swap`). Tu używamy `astro:page-load`, który odpala się też przy pierwszym ładowaniu, więc nie trzeba podwójnego wywołania.

| Plik | Zmiana |
|------|--------|
| `src/layouts/KamciaLayout.astro` | IIFE rozdzielone na: jednorazowy `_kGlobalInit` (scroll, focus trap, escape) + funkcję `kInitPage()` (observer + lightbox) wołaną na `astro:page-load`. Disconnect starego `_kObserver` przed utworzeniem nowego. |
| `src/pages/index.astro` | Modal: `const modal = ...` → `getModal()` (re-query). Listenery na `document` zabezpieczone flagą `_kIndexDocBound` przed podwójnym podpięciem. Anti-bot init + form a11y + submit handlerzy w `kInitIndexPage()` na `astro:page-load`. |
| `src/components/KamciaHeader.astro` | Hamburger toggle owinięty w `kInitHeader()` na `astro:page-load`. |

**Pattern:**

```js
function kInitPage() { /* re-bindable setup */ }
kInitPage();
document.addEventListener('astro:page-load', kInitPage);
```

---

## Weryfikacja (Playwright na lokalnym preview)

| Test | Wynik |
|------|-------|
| Bezpośredni load `/oil-paintings/` | 3/3 visible ✅ |
| Home → klik kafelek (View Transition) | 3/3 visible ✅ (regresja przed fixem: 0/3) |
| Cross-link gallery → gallery | 3/3 visible ✅ |
| Powrót na home → modal "Order" otwiera się | ✅ (regresja przed fixem: nie otwierał) |
| Lightbox po View Transition | ✅ |
| Hamburger mobile po View Transition | ✅ |
| Browser console errors | 0 |

---

## Zostało

- Po deploy GH Actions sprawdzić live na `adrwis.github.io/polskatsanddogs/` — ten sam test ścieżki Home → klik kafelek.
- Service Worker `kamcia-v2` cache nie wymaga bumpa: zmiana dotyczy tylko inline JS w renderowanych HTML, a SW nie cachuje stron HTML.
