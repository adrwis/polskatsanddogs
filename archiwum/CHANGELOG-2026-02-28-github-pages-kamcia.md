# Changelog — 2026-02-28 (GitHub Pages — Kamcia/polskatsanddogs)

> Wyciąg z `CHANGELOG-2026-02-28-github-pages.md`

## Podsumowanie

Wydzielono Kamcia z monorepo `adriana-gusciora-pl` do osobnego repozytorium `adrwis/polskatsanddogs` na GitHubie, z hostingiem na GitHub Pages.

**Build:** ✅ pnpm build OK (6 stron, 25 obrazów)
**Pliki nowe:** ~25 (w osobnym repozytorium)

---

## Repo polskatsanddogs — kompletny projekt Astro
**Problem:** Kamcia (portfolio portretów zwierząt) hostowana w monorepo, potrzeba osobnego repo na GitHub Pages
**Rozwiązanie:** Utworzono nowy projekt Astro w `C:\Users\adria\OneDrive\Dokumenty\GitHub\polskatsanddogs\`

| Plik | Zmiana |
|------|--------|
| `astro.config.mjs` | `site: adrwis.github.io`, `base: /polskatsanddogs/` |
| `package.json` | astro + @fontsource/cardo + cormorant-garamond + dancing-script + sharp |
| `.github/workflows/deploy.yml` | GitHub Actions: pnpm build → upload-pages-artifact → deploy-pages |
| `src/layouts/KamciaLayout.astro` | Wszystkie ścieżki `/kamcia/` → `/polskatsanddogs/` (CSS url(), canonical, OG, SW) |
| `src/components/ThemeToggle.astro` | Zaadaptowany z main site: `--color-*` → `--k-*` CSS vars |
| `src/components/KamciaHeader.astro` | Nawigacja z base variable `/polskatsanddogs` |
| `src/components/KamciaFooter.astro` | Linki prawne zaktualizowane |
| `src/pages/*.astro` (×6) | index, oil-paintings, pastels, pencils, privacy-policy, terms |
| `src/scripts/anti-bot.ts` | Skopiowany z monorepo |
| `src/scripts/form-submit.ts` | Skopiowany z monorepo |
| `public/manifest.webmanifest` | `start_url`, `scope` → `/polskatsanddogs/` |
| `public/sw.js` | Cache paths → `/polskatsanddogs/` prefix |
| `public/offline.html` | Link "try again" → `/polskatsanddogs/` |
| `public/*.svg, *.png` | Skopiowane wszystkie assety (favicon, ikony, OG, hero, bg, portrety) |

**Commit:** `bb06ba7` — `feat: initial Kamcia portfolio on GitHub Pages`
**URL:** https://adrwis.github.io/polskatsanddogs/

## Debugowanie 404 — polskatsanddogs
**Problem:** Po pushu strona zwracała 404
**Rozwiązanie:** Push nie przeszedł (brak tracking) — ponowny `git push -u origin main` z CLI
