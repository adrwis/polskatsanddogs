# PLAN - Strona internetowa dla @polskats.and.dogs

## Analiza profilu Instagram

Na podstawie screenów profilu @polskats.and.dogs:
- **Tematyka**: Custom & Pet Portraits - realistyczne portrety psów i kotów
- **Techniki**: pastele, farby olejne, kredki pastelowe, akwarele
- **Estetyka**: ciepła, naturalna kolorystyka - kremy, beże, ciepłe szarości, miękkie brązy
- **Styl**: realistyczny, szczegółowy, profesjonalny ale przystępny
- **Ton**: ciepły, osobisty, artystyczny
- **Prezentacja**: portrety pokazywane obok oryginalnych zdjęć zwierząt, w ramkach, na tle drewna

---

## Kwestia URL / domeny

**Opcje:**
1. **Osobna domena** (np. `polskatsanddogs.com`) - wymaga zakupu domeny (~50-80 zł/rok), wygląda najbardziej profesjonalnie
2. **Subdomena na GitHub Pages** (np. `polskatsanddogs.github.io`) - darmowe, ale mniej profesjonalne
3. **Podstrona istniejącej domeny** (np. `adrianagusciora.pl/polskatsanddogs`) - możliwe, ale nie ma sensu bo to inna osoba
4. **Darmowy hosting z custom domeną** (Netlify/Vercel) - darmowe hostowanie, domena do dokupienia

**Rekomendacja**: Stworzyć stronę jako osobny projekt, a domenę (np. `polskatsanddogs.com`) można dokupić później. Na start można hostować za darmo na Netlify/Vercel/GitHub Pages.

---

## Struktura strony (Single Page + podstrony galerii)

Cała strona po angielsku. Estetyka dopasowana do Instagrama - ciepła, artystyczna, handmade feel.

### 1. Header / Nawigacja
- **Logo/nazwa**: "Kamila Wiśniewska" - kursywa, font ręcznego pisma (np. Dancing Script, Cormorant Garamond Italic, lub Playfair Display Italic)
- **Menu** wyśrodkowane pod nazwiskiem: `About Me` | `Portfolio` | `Order a Painting`
- Minimalistyczny, czysty design, ciepłe tło (kremowe/beżowe)

### 2. Hero Section
- Duże, piękne zdjęcie/slider z najlepszymi portretami
- Krótki tagline w stylu: "Handcrafted pet portraits that capture the soul of your beloved companion"

### 3. Sekcja "About Me"
- **Layout**: zdjęcie Kamili po lewej, tekst po prawej (responsive - na mobile jedno pod drugim)
- **Tekst** (po angielsku, w stylu ciepłym jak na IG):
  > "By profession, I'm a lawyer, but my true passion lies in painting. I create portraits of your beloved pets using techniques such as pastels, oil paints, pastel pencils, and watercolors. I paint on canvas or paper, in any size you desire."
- **Przycisk**: "Order a Painting" (otwiera popup z formularzem)

### 4. Sekcja "Portfolio"
- **3 kafelki** w rzędzie z efektem hover:
  - **Oil Paintings** (Farby olejne) - z przykładowym obrazem jako tło kafelka
  - **Pastels** (Pastele) - z przykładowym obrazem jako tło kafelka
  - **Pencils** (Kredki) - z przykładowym obrazem jako tło kafelka
- Każdy kafelek prowadzi do **osobnej podstrony** z galerią:
  - Grid/masonry layout ze zdjęciami obrazów
  - Każdy obraz ma podpis: tytuł, technika, rozmiar, medium (papier/płótno)
  - Lightbox do powiększania
  - Przycisk powrotu do strony głównej

### 5. Popup "Order a Painting"
- **Modal/popup** wywoływany przyciskami "Order a Painting"
- **Pola formularza**:
  - Full Name (wymagane)
  - Email (wymagane)
  - Order Details (wymagane) - textarea na opis zamówienia
  - Questions (opcjonalne) - textarea
- **Wysyłka**: na adres kwisniewska91@gmail.com
- **Metoda**: EmailJS lub Formspree (darmowe, bez backendu)
- Walidacja pól, ładna animacja otwarcia/zamknięcia

### 6. Sekcja "Contact"
- **Formularz kontaktowy**:
  - Full Name (wymagane)
  - Email (wymagane)
  - Message (wymagane) - textarea
  - Przycisk "Send"
- **Wysyłka**: na adres kwisniewska91@gmail.com
- Link do Instagrama @polskats.and.dogs

### 7. Footer
- Copyright
- Link do Instagrama
- "Handcrafted with love" lub podobny ciepły akcent

---

## Technologia

- **Framework**: Astro (spójne z głównym projektem) LUB czysty HTML/CSS/JS (prostsze, osobny projekt)
- **Styling**: Tailwind CSS lub custom CSS - ciepła paleta kolorów
- **Formularze**: Formspree (darmowe do 50 submissions/miesiąc) lub EmailJS
- **Fonty**: Google Fonts - Dancing Script (handwriting), Cormorant Garamond (elegancki), Lora (body text)
- **Galeria**: Lightbox efekt, lazy loading zdjęć
- **Responsywność**: pełna responsywność mobile/tablet/desktop

---

## Paleta kolorów (inspirowana IG)

| Element | Kolor | Hex |
|---------|-------|-----|
| Tło główne | Kremowy/off-white | `#FAF7F2` |
| Tło sekcji | Ciepły beż | `#F0EAE0` |
| Tekst główny | Ciemny brąz | `#3D3229` |
| Akcenty | Ciepły złoty/brąz | `#B8956A` |
| Hover/CTA | Głębszy brąz | `#8B6F4E` |
| Biały | Czysty biały | `#FFFFFF` |

---

## Kolejność prac

1. **Przegląd Instagrama** - DONE (na podstawie screenów)
2. **Decyzja o technologii i domenie** - DONE (Astro, /kamcia/ subdirectory)
3. **Stworzenie struktury projektu** - DONE
4. **Implementacja strony głównej** - DONE (header, hero, about, portfolio, contact, footer)
5. **Implementacja popup formularza** - DONE (FormSubmit.co)
6. **Implementacja podstron galerii** - DONE (Oil Paintings, Pastels, Pencils)
7. **Podpięcie formularzy** - DONE (FormSubmit.co z anti-bot protection)
8. **Dopieszczenie designu** - DONE (paw buttons, lightbox, decorative elements)
9. **Testy responsywności** - DONE (7 agent audits)
10. **Przygotowanie do deployu** - DONE (Netlify)
11. **Favicon "KW"** - DONE (2026-02-20)
12. **OG image z galerii** - DONE (2026-02-20)
13. **Hamburger menu na mobile** - DONE (2026-02-20)
14. **Descriptive alt-text na galerii** - DONE (2026-02-20)
15. **Textarea maxlength** - DONE (2026-02-20)
16. **RODO alignment (Art. 21, Social Media sekcja)** - DONE (2026-02-20)
17. **Dark mode / Sepia** - DONE (2026-02-20)
18. **View Transitions API** - DONE (2026-02-20)

## Wykreślone (nie robimy)
- ~~Blog~~
- ~~Opinie klientów / testimonials~~
- ~~Sekcja "Jak to działa"~~

---

## Pytania do Ciebie

1. **Zdjęcia do galerii** - czy masz już zdjęcia obrazów Kamili pogrupowane na kategorie (olejne, pastele, kredki)? Potrzebuję ich z opisami (rozmiar, technika). Na start mogę użyć placeholderów.
2. **Zdjęcie Kamili** do sekcji "About Me" - masz?
3. **Domena** - chcesz kupić domenę typu `polskatsanddogs.com`? Na start mogę postawić na darmowym hostingu.
4. **Technologia** - wolisz Astro (jak główna strona) czy czysty HTML/CSS/JS?
