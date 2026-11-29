# Culfusion Website — Design System & Reuse Guide

This document captures the visual language of the live homepage (`index.html`) so the same design can be applied to city pages or sister sites.

**Reference implementation**
- Page: `index.html` (plus inline layout rules for `.proof`, `.engage-block`, `.engage__grid`, and `.faq`)
- Stylesheet: `static/css/home-v2.css`
- Companion tools & city pages: `budget-and-resource-calculator.html` and `location/*.html` (8 cities)

`static/css/home-v2.css` and the inline component rules in `index.html` are the source of truth for exact values. This guide explains the rules, the reusable patterns, and the reasoning behind them.

**Contents**
1. [Design principles](#1-design-principles)
2. [Files, fonts, and assets](#2-files-fonts-and-assets)
3. [Design tokens](#3-design-tokens)
4. [Typography](#4-typography)
5. [Layout and spacing](#5-layout-and-spacing)
6. [Backgrounds and section themes](#6-backgrounds-and-section-themes)
7. [Components](#7-components)
8. [Motion and interaction](#8-motion-and-interaction)
9. [Accessibility](#9-accessibility)
10. [Applying the system to a new page](#10-applying-the-system-to-a-new-page)
11. [Do and don't](#11-do-and-dont)
12. [Known notes and maintenance](#12-known-notes-and-maintenance)

---

## 1. Design principles

### 1.1 Sharp editorial geometry
Every surface is rectangular. Buttons, cards, image frames, badges, chips, and inputs have **no rounded corners**. The only curves allowed are inside icon artwork (for example the Instagram glyph).

### 1.2 Deep navy and light paper
The site alternates between two worlds:
- **Dark navy** for hero, feature sections, and the header.
- **Light paper** for reading sections, the client strip, and the footer.

Dark sections feel premium and atmospheric. Light sections feel calm and readable. The contrast between the two is deliberate.

### 1.3 Doodle artwork is texture, not noise
The original food-doodle illustrations are used as a repeating background layer on both light and dark sections. They are always washed back with a semi-transparent colour overlay so text remains the priority.

### 1.4 Opaque surfaces on dark backgrounds
Anything that sits on a dark section and contains text or controls uses a **solid colour**:
- `--surface-dark`
- `--surface-dark-2`
- `--line-dark-solid`

Do not use translucent white fills for cards, chips, or panels on dark sections. Translucency is reserved for borders, shadows, and decorative glows.

### 1.5 Editorial typography
Three type roles, used consistently:
- **Jamel** — display face reserved for hero H1 headlines, oversized section/step numerals, and ASCII KPI counters.
- **Cormorant Garamond** — serif for section and sub-section headings, estimator H1 & INR totals, card titles, and lead paragraphs.
- **Raleway** — sans-serif for body copy, buttons, labels, FAQs, form controls, and navigation.

### 1.6 Hairline structure
Structure comes from **1px rules and grids**, not heavy shadows or rounded containers. The service cards and process steps are flush grids separated by 1px lines.

### 1.7 Generous rhythm
Sections use large vertical padding (`clamp(4rem, 8vw, 7.5rem)`) and a consistent container width. Headings are given room to breathe. Density is saved for card lists and footer links.

### 1.8 Restrained motion
Motion is short, purposeful, and consistent:
- Small hover lifts.
- Underline sweeps.
- Slow image scale.
- A single scroll-reveal pattern.

All motion respects `prefers-reduced-motion`.

### 1.9 Accessible by default
Semantic landmarks, visible focus states, a skip link, labelled sections, keyboard-friendly navigation, alt text, and reduced-motion support are part of the system, not an afterthought.

---

## 2. Files, fonts, and assets

### 2.1 Core files
| File | Purpose |
|---|---|
| `index.html` | Live homepage structure, JSON-LD, inline `.proof`/`.engage-block`/`.engage`/`.faq` CSS, and inline behaviour |
| `static/css/home-v2.css` | Core design-system stylesheet |
| `budget-and-resource-calculator.html` | Single-section F&amp;B budget &amp; resource estimator |
| `static/font/Jamel.otf` | Display font |
| Google Fonts | Cormorant Garamond + Raleway |
| `location/*.html` | Eight city landing pages sharing the full system + `.city-context` snapshot |

### 2.2 Background artwork
| Asset | Used for |
|---|---|
| `static/img/white-bg-small.webp` | Light and tinted sections (`#faq`), client strip, footer |
| `static/img/design-bg-blueblack.webp` | Hero and dark sections (`#niche`, `#about`) |

### 2.3 Brand and content imagery
| Asset | Used for |
|---|---|
| `static/img/Logo.png` | Header brand mark |
| `static/img/og-cover.png` | Open Graph / Twitter share banner (`1200×630`) |
| `static/img/Logopartial.png` | White Culfusion wordmark (hero and footer) |
| `static/img/01-cafes-bistros.webp` … `static/img/06-restaurants-diners.webp` | `#services` venture-format cards (landscape high-res WebPs) |
| `static/img/pop-ups.webp`, `recipes.webp`, `catering.webp`, `foodstyling.webp` | `#niche` specialist-service cards |
| `static/img/Process_1.png`, `Process_2.png`, `Process_3_1.png`, `Process_4.png`, `Process_5.png`, `Process_6.png` | `#process` step icons |
| `static/img/Text with logo and byline - white.png` | Culfusion community card |
| `static/img/SantoCooks Logo 2 white.png` | SantoCooks founder card |
| `static/img/Partner_Logo_1.png` … `Partner_Logo_7.png` | Client logo marquee |

### 2.4 Important note about white logos
`Logopartial.png` and the about-section logos are **white artwork**. They work on dark sections as-is.

On the light footer, the white wordmark is recoloured with a CSS filter:

```css
.footer__brand img {
  filter: brightness(0) saturate(100%) invert(11%) sepia(30%) saturate(1400%)
    hue-rotate(187deg) brightness(92%) contrast(94%);
}
```

If you replace the footer wordmark with a logo that is already dark, remove this filter.

---

## 3. Design tokens

Copy this block into the new project or page. Keep the token names stable.

```css
:root {
  /* Core navy palette */
  --ink: #0c1e34;
  --ink-2: #122842;
  --ink-3: #183451;
  --navy: #1c3d61;
  --accent: #2a6296;
  --accent-strong: #1e4a73;
  --accent-bright: #a8cbe8;

  /* Cool light accents */
  --mist: #bcd2e4;
  --mist-soft: #e2edf7;

  /* Light surfaces */
  --paper: #f8f9fb;
  --paper-2: #f1f4f7;
  --surface: #ffffff;

  /* Opaque surfaces for dark sections */
  --surface-dark: #17344f;
  --surface-dark-2: #1f4366;
  --line-dark-solid: #2a4a6b;

  /* Text and borders */
  --text: #0b1622;
  --muted: #44525f;
  --line: #d6dee6;
  --line-strong: #b8c4cf;

  /* On dark */
  --on-dark: #f7fafc;
  --on-dark-muted: #c8d6e4;
  --line-dark: rgba(226, 238, 248, 0.22);

  /* Type */
  --font-display: "Jamel", "Cormorant Garamond", Georgia, serif;
  --font-serif: "Cormorant Garamond", "Cormorant", Georgia, serif;
  --font-sans: "Raleway", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;

  /* Shadows */
  --shadow-flat: 8px 8px 0 rgba(5, 14, 28, 0.08);
  --shadow-dark: 10px 10px 0 rgba(0, 0, 0, 0.28);

  /* Layout */
  --container: 1200px;
  --gutter: clamp(1.25rem, 4vw, 2.5rem);
  --section-y: clamp(4rem, 8vw, 7.5rem);
  --header-h: 78px;

  /* Motion */
  --ease: cubic-bezier(0.22, 0.68, 0.22, 1);
}
```

### 3.1 Colour roles

| Token | Value | Role |
|---|---|---|
| `--ink` | `#0c1e34` | Header, hero, dark section base |
| `--ink-2` | `#122842` | Deep navy support |
| `--ink-3` | `#183451` | Deep navy support |
| `--navy` | `#1c3d61` | Mid navy support |
| `--accent` | `#2a6296` | Links, hover text, underlines, small markers on light |
| `--accent-strong` | `#1e4a73` | Strong hover text on light |
| `--accent-bright` | `#a8cbe8` | Accent text, underlines, and markers on dark |
| `--mist` | `#bcd2e4` | Eyebrows on dark |
| `--mist-soft` | `#e2edf7` | Subtle hover tint on light |
| `--paper` | `#f8f9fb` | Main light background |
| `--paper-2` | `#f1f4f7` | Alternate tinted section |
| `--surface` | `#ffffff` | Light cards and logo tiles |
| `--surface-dark` | `#17344f` | Opaque cards/chips on dark |
| `--surface-dark-2` | `#1f4366` | Hover state on dark |
| `--line-dark-solid` | `#2a4a6b` | Hairline grid on dark |
| `--text` | `#0b1622` | Primary body text on light |
| `--muted` | `#44525f` | Secondary body text on light |
| `--line` | `#d6dee6` | Light borders and grid gaps |
| `--line-strong` | `#b8c4cf` | Stronger light borders |
| `--on-dark` | `#f7fafc` | Primary text on dark |
| `--on-dark-muted` | `#c8d6e4` | Secondary text on dark |
| `--line-dark` | `rgba(226, 238, 248, 0.22)` | Borders on dark only |

### 3.2 Using transparency correctly
- **Allowed:** borders, shadows, radial glows, background overlays.
- **Not allowed:** text-bearing surfaces on dark sections. Use the opaque `--surface-dark` family instead.

---

## 4. Typography

### 4.1 Font loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" href="static/font/Jamel.otf" as="font" type="font/otf" crossorigin>
<link rel="preload" href="static/img/Logopartial.png" as="image">
<link rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Raleway:wght@300;400;500;600;700&display=swap">
```

### 4.2 Type roles

| Role | Font | Typical use |
|---|---|---|
| Display | `--font-display` (Jamel) | Hero H1, `.section__no`, `.step__num`, ASCII `.proof__value` figures |
| Serif | `--font-serif` (Cormorant Garamond) | Section H2, sub-section H3 (`.engage-block__title`, `.city-context__head h2`), `.calc-head h1`, `.calc-summary__total`, card headings (H3/H4), lead paragraphs |
| Sans | `--font-sans` (Raleway) | Body, navigation, buttons, labels, FAQ accordion, form controls, footer |

### 4.3 Scale

| Element | Size | Other rules |
|---|---|---|
| Hero H1 | `clamp(2.5rem, 5.6vw, 4.4rem)` | Jamel, weight 400, line-height 1.05 |
| Section H2 / Estimator H1 | `clamp(2.1rem, 4.2vw, 3.4rem)` | Cormorant, weight 500, letter-spacing -0.01em, line-height 1.08 |
| Sub-section heading | `clamp(1.75rem, 3vw, 2.5rem)` | Cormorant, weight 500, letter-spacing -0.01em, line-height 1.1 |
| Section lead | `clamp(1.08rem, 1.4vw, 1.25rem)` | Cormorant, line-height 1.6, max-width 38rem |
| Card H3 / H4 | `clamp(1.25rem, 1.7vw, 1.9rem)` | Cormorant, weight 600 |
| Body | `1rem` | Raleway, line-height 1.65 |
| Small body | `0.86rem`–`0.95rem` | Raleway, line-height 1.5–1.7 |
| Eyebrow | `0.7rem` | Uppercase, 700, letter-spacing 0.24em |
| Button | `0.76rem` | Uppercase, 700, letter-spacing 0.14em |
| Nav link | `0.72rem` | Uppercase, 600, letter-spacing 0.12em |
| Footer heading | `0.68rem` | Uppercase, 700, letter-spacing 0.2em |

### 4.4 Type rules
- Use `text-wrap: balance` on headings.
- Keep body copy at a comfortable measure: roughly `34rem`–`38rem`.
- Uppercase labels always get tracking (`0.12em`–`0.24em`).
- Do not set long paragraphs in Jamel or Cormorant.
- Reserve Jamel (`--font-display`) strictly for hero display titles and ASCII numerals — never for `₹` currency values (missing `U+20B9` glyph in `Jamel.otf`) or light section headings.

---

## 5. Layout and spacing

### 5.1 Container

```css
.container {
  width: min(100% - (var(--gutter) * 2), var(--container));
  margin-inline: auto;
}
```

- Maximum content width: `1200px`.
- Gutter: `clamp(1.25rem, 4vw, 2.5rem)`.
- Always wrap section content in `.container`.

### 5.2 Vertical rhythm

```css
.section {
  padding-block: var(--section-y);
}
```

- `--section-y`: `clamp(4rem, 8vw, 7.5rem)`.
- Section heads get an extra `1.4rem` top padding and a `1px` top border.
- Keep the top border on section heads; it is part of the editorial structure.

### 5.3 Header height
- Desktop: `78px`.
- Below `900px`: `68px`.

### 5.4 Breakpoints

| Breakpoint | Key changes |
|---|---|
| `max-height: 840px` and `min-width: 900px` | Compress hero so hero + client strip fit the first screen |
| `max-width: 1120px` | Header nav collapses to `.nav-toggle` hamburger menu drawer (matched by JS `min-width: 1121px`) |
| `max-width: 1080px` | Cards become 2 columns; footer becomes 3 columns; contact row spans full width |
| `max-width: 899px` | Mobile header height (`68px`); hero becomes 1 column; `.city-context__grid` 1 column; steps 2 columns; about 1 column |
| `max-width: 860px` | `.proof__grid` becomes 2 columns; `.engage__grid` becomes 1 column |
| `max-width: 767px` | Hide brand tag and section numbers; cards 1 column; footer 2 columns |
| `max-width: 600px` | Client strip label shrinks |
| `max-width: 560px` | Hero buttons full width; hero frame square; steps 1 column; footer 1 column |

---

## 6. Backgrounds and section themes

### 6.1 Light base (body)

```css
body {
  background-color: var(--paper);
  background-image:
    linear-gradient(rgba(248, 249, 251, 0.52), rgba(248, 249, 251, 0.52)),
    url("../img/white-bg-small.webp");
  background-size: auto, 620px;
  background-repeat: no-repeat, repeat;
  color: var(--text);
}
```

The `0.52` alpha is the readability knob:
- Increase toward `0.65` if copy feels busy.
- Decrease toward `0.45` if the doodles are too faint.

### 6.2 Tinted light section

```css
.section--tint {
  border-block: 1px solid var(--line);
  background-color: var(--paper-2);
  background-image:
    linear-gradient(rgba(241, 244, 247, 0.52), rgba(241, 244, 247, 0.52)),
    url("../img/white-bg-small.webp");
  background-size: auto, 560px;
  background-repeat: no-repeat, repeat;
}
```

`section--tint` is used on `#faq` (`05 · Questions`) for an alternate light rhythm separated by 1px top and bottom rules.

### 6.3 Dark section

```css
.section--dark {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border-block: 1px solid var(--line-dark);
  background-color: var(--ink);
  background-image:
    linear-gradient(180deg, rgba(14, 33, 56, 0.86) 0%, rgba(12, 30, 52, 0.9) 55%, rgba(14, 33, 56, 0.88) 100%),
    url("../img/design-bg-blueblack.webp");
  background-size: auto, 760px;
  background-repeat: no-repeat, repeat;
  color: var(--on-dark);
}
```

Keep the dark overlay between roughly `0.80` and `0.90`. Going much lighter makes body copy fight the artwork.

### 6.4 Hero
The hero uses the dark artwork plus a soft radial highlight:

```css
.hero {
  background-color: var(--ink);
  background-image:
    radial-gradient(110% 90% at 82% 4%, rgba(88, 148, 200, 0.32), transparent 56%),
    linear-gradient(180deg, rgba(12, 30, 52, 0.8) 0%, rgba(12, 30, 52, 0.86) 62%, rgba(12, 30, 52, 0.82) 100%),
    url("../img/design-bg-blueblack.webp");
  background-size: auto, auto, 760px;
  background-repeat: no-repeat, no-repeat, repeat;
  color: var(--on-dark);
}
```

The hero also uses a second radial glow via `.hero::after`. Keep glows behind content with `z-index: -1` and `pointer-events: none`.

### 6.5 Footer (light theme)

```css
.site-footer {
  border-top: 1px solid var(--line);
  background-color: var(--paper);
  background-image:
    linear-gradient(rgba(248, 249, 251, 0.52), rgba(248, 249, 251, 0.52)),
    url("../img/white-bg-small.webp");
  background-size: auto, 620px;
  background-repeat: no-repeat, repeat;
  color: var(--text);
}
```

Footer text:
- Headings: `var(--ink)`.
- Body and links: `var(--muted)`.
- Location chips: white background, `var(--line)` border, muted text.
- Hover: `var(--accent)` border, `var(--mist-soft)` background, `var(--accent-strong)` text.
- Bottom row: `var(--line)` top border, `var(--muted)` text.

---

## 7. Components

### 7.1 Header

**Rules**
- Sticky at the top.
- Opaque `--ink` background.
- 1px bottom border in `--line-dark`.
- Brand mark sits on a small `--paper` square with `5px` padding.
- Navigation links are uppercase with a left-to-right underline sweep.
- The active section uses `aria-current="true"` and `--accent-bright`.
- On scroll past 8px, add `.is-scrolled` for a soft shadow.

**Markup**

```html
<header class="site-header">
  <div class="container header__inner">
    <a class="brand" href="#home" aria-label="Culfusion — back to top">
      <img class="brand__mark" src="static/img/Logo.png" alt="" width="435" height="385">
      <span class="brand__text">
        <span class="brand__name">Culfusion</span>
        <span class="brand__tag">Food &amp; Beverage Consultants</span>
      </span>
    </a>

    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
      <span class="nav-toggle__bars" aria-hidden="true"></span>
      <span class="sr-only">Menu</span>
    </button>

    <nav class="nav" id="primary-nav" aria-label="Primary">
      <ul class="nav__list">
        <li><a class="nav__link" href="#services">What we do</a></li>
        <li><a class="nav__link" href="#niche">Niche services</a></li>
        <li><a class="nav__link" href="#process">Process &amp; engagements</a></li>
        <li><a class="nav__link" href="#about">Who we are</a></li>
        <li><a class="nav__link" href="#faq">FAQs</a></li>
        <li><a class="nav__link" href="budget-and-resource-calculator.html">Budget estimator</a></li>
        <li class="nav__cta">
          <a class="btn btn--primary btn--sm"
            href="https://wa.me/919789330590?text=Hi%20Culfusion%2C%20I%27d%20like%20to%20book%20a%20free%2015-min%20discovery%20call."
            target="_blank" rel="noopener">Book a call</a>
        </li>
      </ul>
    </nav>
  </div>
</header>
```

**Key CSS**

```css
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--ink);
  border-bottom: 1px solid var(--line-dark);
  color: var(--on-dark);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  min-height: var(--header-h);
}

.brand__mark {
  width: 42px;
  height: 42px;
  padding: 5px;
  background: var(--paper);
  object-fit: contain;
}

.nav__link {
  position: relative;
  color: var(--on-dark);
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.nav__link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 1px;
  background: var(--accent-bright);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s var(--ease);
}

.nav__link:hover::after,
.nav__link:focus-visible::after,
.nav__link[aria-current="true"]::after {
  transform: scaleX(1);
}
```

---

### 7.2 Buttons

**Variants**
- `.btn--primary` — light paper fill, ink text. Primary action on dark.
- `.btn--ghost` — transparent with a light border. Secondary action on light.
- `.btn--outline-light` — opaque dark surface with a light border. Secondary action on dark.
- `.btn--sm` — compact size.
- `.btn--block` — full width.

**Rules**
- No rounded corners.
- Uppercase, tracked, bold.
- Hover lifts the button by `2px`.
- Keep one primary action per group.

```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.95rem 1.55rem;
  border: 1px solid transparent;
  background: transparent;
  color: var(--ink);
  font-family: var(--font-sans);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  line-height: 1.2;
  text-transform: uppercase;
  cursor: pointer;
  transition: background-color 0.25s var(--ease), color 0.25s var(--ease),
    border-color 0.25s var(--ease), transform 0.25s var(--ease);
}

.btn:hover {
  transform: translateY(-2px);
}

.btn--primary {
  background: var(--paper);
  border-color: var(--paper);
  color: var(--ink);
}

.btn--outline-light {
  background: var(--surface-dark);
  border-color: rgba(232, 241, 248, 0.4);
  color: #fff;
}
```

---

### 7.3 Eyebrow and section heading

The section head is one of the signature patterns:
- A 1px top rule.
- A small uppercase eyebrow with a square marker.
- A serif heading.
- A short lead paragraph.
- A large outlined section number on the right.

```html
<header class="section__head reveal">
  <span class="section__no" aria-hidden="true">01</span>
  <p class="eyebrow">What we do</p>
  <h2 id="services-title">Food &amp; beverage consulting, built around your format</h2>
  <p>We craft bespoke solutions for diverse culinary ventures — from cosy cafés to upscale restaurants.</p>
</header>
```

```css
.section__head {
  position: relative;
  margin-bottom: clamp(2.25rem, 4vw, 3.5rem);
  padding-top: 1.4rem;
  padding-right: clamp(3rem, 12vw, 8rem);
  border-top: 1px solid var(--line);
}

.section__head h2 {
  max-width: 30ch;
  font-family: var(--font-serif);
  font-size: clamp(2.1rem, 4.2vw, 3.4rem);
  font-weight: 500;
  line-height: 1.08;
}

.section__no {
  position: absolute;
  top: 0.6rem;
  right: 0;
  color: transparent;
  font-family: var(--font-display);
  font-size: clamp(3rem, 6vw, 5.5rem);
  -webkit-text-stroke: 1px var(--line-strong);
}
```

On dark sections:
- Head border: `var(--line-dark)`.
- Heading: `#fff`.
- Lead: `var(--on-dark-muted)`.
- Section number stroke: `rgba(232, 241, 248, 0.28)`.

The eyebrow marker is an 8px square:

```css
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  margin: 0 0 1rem;
  color: var(--accent);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.eyebrow::before {
  content: "";
  width: 8px;
  height: 8px;
  background: currentColor;
}
```

Use `.eyebrow--light` on dark sections.

---

### 7.4 Service cards

The card grid is a **flush 1px-ruled grid**, not a set of floating cards.

```html
<div class="cards">
  <article class="card reveal">
    <div class="card__media">
      <img src="static/img/01-cafes-bistros.webp" width="900" height="675"
        alt="Café and bistro interior — menu design, staff training and interior setup"
        loading="lazy" decoding="async">
      <span class="card__index" aria-hidden="true">01</span>
    </div>
    <div class="card__body">
      <h3>Cafés &amp; Bistros</h3>
      <ul>
        <li>Specialty coffee programs &amp; crafted beverages</li>
        <li>Curated, contemporary food menus</li>
        <li>Operational engineering &amp; workflow optimization</li>
      </ul>
    </div>
  </article>
</div>
```

```css
.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  border: 1px solid var(--line);
  background: var(--line);
}

.cards--4 {
  grid-template-columns: repeat(4, minmax(0, 1fr));
}

.card {
  display: flex;
  flex-direction: column;
  background: var(--surface);
}

.card__media {
  aspect-ratio: 16 / 11;
  border-bottom: 1px solid var(--line);
  background: var(--paper-2);
  overflow: hidden;
}

.card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--ease);
}

.card:hover .card__media img {
  transform: scale(1.05);
}

.card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 1.35rem 1.3rem 1.5rem;
}

.card__body li {
  position: relative;
  padding-left: 1rem;
  color: var(--muted);
  font-size: 0.86rem;
  line-height: 1.5;
}

.card__body li::before {
  content: "";
  position: absolute;
  top: 0.55em;
  left: 0;
  width: 5px;
  height: 5px;
  background: var(--accent);
}
```

**Dark-section cards**

```css
.section--dark .cards {
  border-color: var(--line-dark);
  background: var(--line-dark-solid);
}

.section--dark .card {
  background: var(--surface-dark);
}

.section--dark .card:hover {
  background: var(--surface-dark-2);
}

.section--dark .card__media {
  border-bottom-color: var(--line-dark);
  background: #0a1a2e;
}

.section--dark .card__index {
  background: var(--paper);
  color: var(--ink);
}

.section--dark .card__body h3 {
  color: #fff;
}

.section--dark .card__body li {
  color: var(--on-dark-muted);
}

.section--dark .card__body li::before {
  background: var(--accent-bright);
}
```

Use `.card--compact` for 4-column niche cards. It tightens padding and changes the media ratio to `4 / 3`.

---

### 7.5 Process steps

The process is an ordered list in a 1px-ruled grid. Numbers are outlined, not filled.

```html
<ol class="steps">
  <li class="step reveal">
    <div class="step__head">
      <span class="step__num" aria-hidden="true">01</span>
      <span class="step__icon">
        <img src="static/img/Process_1.png" alt="" loading="lazy" decoding="async">
      </span>
    </div>
    <h3>Ideation &amp; Concept</h3>
    <p>Brand identity, vision board, and concept finalization.</p>
  </li>
</ol>
```

```css
.steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  border: 1px solid var(--line);
  background: var(--line);
}

.step {
  padding: clamp(1.25rem, 2.4vw, 1.9rem);
  background: var(--paper);
}

.step__num {
  color: transparent;
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 3vw, 2.7rem);
  -webkit-text-stroke: 1px var(--ink);
}

.step__icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  padding: 11px;
  border: 1px solid var(--line-strong);
}
```

---

### 7.6 About cards

The about section is dark and uses two opaque cards side by side.

```html
<div class="about__grid">
  <article class="about__card reveal">
    <p class="about__kicker">Our founder</p>
    <h3>Santhosh Kumar</h3>
    <p>…</p>
    <img class="about__logo" src="static/img/SantoCooks Logo 2 white.png" width="1280" height="720"
      loading="lazy" decoding="async" alt="SantoCooks — Santhosh Kumar, founder of Culfusion">
    <div class="about__actions">
      <a class="btn btn--outline-light btn--sm" href="https://www.instagram.com/santocooks/">
        @santocooks
      </a>
      <a class="btn btn--outline-light btn--sm" href="https://in.linkedin.com/in/santhoshkumarconsultant">
        LinkedIn
      </a>
    </div>
  </article>
</div>
```

```css
.about__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  border: 1px solid var(--line-dark);
  background: var(--line-dark-solid);
}

.about__card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: clamp(1.5rem, 3vw, 2.5rem);
  background: var(--surface-dark);
}

.about__card:hover {
  background: var(--surface-dark-2);
}

.about__kicker {
  color: var(--mist);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.about__card h3 {
  color: #fff;
  font-family: var(--font-serif);
  font-size: clamp(1.5rem, 2.2vw, 1.9rem);
  font-weight: 600;
}

.about__card p {
  color: var(--on-dark-muted);
  font-size: 0.95rem;
  line-height: 1.7;
}

.about__actions {
  margin-top: auto;
}
```

---

### 7.7 Client logo marquee

The client strip lives inside the hero so it shares the first screen. It is a light strip with a seamless, colour-logo carousel.

**Structure**

```html
<section class="clients" id="clients" aria-labelledby="clients-title">
  <h2 class="clients__label" id="clients-title">Trusted by founders &amp; brands across India</h2>
  <div class="marquee">
    <div class="marquee__track">
      <div class="marquee__group">
        <div class="marquee__item">
          <img src="static/img/Partner_Logo_1.png" alt="Client name">
        </div>
        <!-- all logos once -->
      </div>
      <div class="marquee__group" aria-hidden="true">
        <!-- duplicate of the first group; JS replaces these -->
      </div>
    </div>
  </div>
</section>
```

**Rules**
- Logos stay in full colour at all times.
- Each logo sits on a white tile.
- Tiles are separated by 1px hairlines.
- Hover sweeps a 3px accent bar across the bottom of the tile.
- The strip pauses on hover/focus.
- The track is cloned by JavaScript until it covers at least twice the viewport width.
- `--marquee-shift` is set to one group width in pixels.
- Duration is `max(18, groupWidth / 40)` seconds.
- Reduced motion wraps the logos and hides clones.

```css
.clients {
  padding-block: clamp(1rem, 2vw, 1.5rem);
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  background-color: var(--paper);
  background-image:
    linear-gradient(rgba(248, 249, 251, 0.52), rgba(248, 249, 251, 0.52)),
    url("../img/white-bg-small.webp");
  background-size: auto, 560px;
}

.clients__label {
  margin-bottom: 0.9rem;
  color: var(--muted);
  font-size: 0.64rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-align: center;
  text-transform: uppercase;
}

.marquee {
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent);
}

.marquee__track {
  --marquee-shift: 50%;
  display: flex;
  width: max-content;
  animation: marquee 46s linear infinite;
}

.marquee__group {
  display: flex;
  gap: 1px;
  padding-right: 1px;
  background: var(--line);
}

.marquee:hover .marquee__track,
.marquee:focus-within .marquee__track {
  animation-play-state: paused;
}

.marquee__item {
  position: relative;
  display: grid;
  place-items: center;
  width: clamp(98px, 10vw, 132px);
  height: clamp(66px, 7vw, 84px);
  padding: 0.65rem 0.8rem;
  background: var(--surface);
  overflow: hidden;
}

.marquee__item::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s var(--ease);
}

.marquee__item:hover::after {
  transform: scaleX(1);
}

@keyframes marquee {
  to {
    transform: translateX(calc(-1 * var(--marquee-shift)));
  }
}
```

**JavaScript behaviour**

```js
var marquee = document.querySelector('.marquee');
var track = marquee && marquee.querySelector('.marquee__track');
var baseGroup = track && track.querySelector('.marquee__group');

if (marquee && track && baseGroup) {
  var setupMarquee = function () {
    // Remove old clones
    var duplicates = track.querySelectorAll('.marquee__group[aria-hidden="true"]');
    Array.prototype.forEach.call(duplicates, function (group) {
      group.parentNode.removeChild(group);
    });

    var groupWidth = baseGroup.getBoundingClientRect().width;
    if (!groupWidth) return;

    // Clone enough groups to cover at least 2× the visible strip
    var total = Math.ceil((marquee.clientWidth * 2) / groupWidth) + 1;
    for (var i = 1; i < total; i++) {
      var clone = baseGroup.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    }

    track.style.setProperty('--marquee-shift', groupWidth + 'px');
    track.style.animationDuration = Math.max(18, groupWidth / 40) + 's';
  };

  setupMarquee();

  var marqueeTimer;
  window.addEventListener('resize', function () {
    window.clearTimeout(marqueeTimer);
    marqueeTimer = window.setTimeout(setupMarquee, 180);
  });
}
```

---

### 7.8 Footer

The footer uses the **light theme**, even though the section above it is dark. This is intentional: it closes the page on a calm, readable note.

**Rules**
- Light paper background with the doodle artwork.
- 1px `--line` top border.
- Headings in `--ink`.
- Body and links in `--muted`.
- Location chips: white background, light border, muted text.
- Hover: accent border, mist background, strong accent text.
- White wordmark recoloured to navy with the filter shown in §2.4.
- Bottom row separated by a 1px `--line` border.

```css
.site-footer {
  border-top: 1px solid var(--line);
  background-color: var(--paper);
  background-image:
    linear-gradient(rgba(248, 249, 251, 0.52), rgba(248, 249, 251, 0.52)),
    url("../img/white-bg-small.webp");
  background-size: auto, 620px;
  background-repeat: no-repeat, repeat;
  color: var(--text);
}

.footer__heading {
  color: var(--ink);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
}

.footer__list a,
.footer__brand p {
  color: var(--muted);
}

.footer__list a:hover {
  color: var(--accent-strong);
}

.footer__locations a {
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--muted);
}

.footer__locations a:hover {
  border-color: var(--accent);
  background: var(--mist-soft);
  color: var(--accent-strong);
}

.footer__bottom {
  border-top: 1px solid var(--line);
  color: var(--muted);
}
```

---

### 7.9 Proof band (`.proof`)

Added directly beneath the hero/client strip in `index.html`. A compact dark stats band using a 4-column 1px-ruled grid (`--line-dark-solid`) with opaque `--ink-2` stat cells, Jamel display figures, and uppercase tracked labels, followed by `.proof__clients` summary lines.

```css
.proof {
  padding-block: clamp(2rem, 4vw, 3.25rem);
  border-block: 1px solid var(--line-dark);
  background: var(--ink);
  color: var(--on-dark);
}

.proof__grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  border: 1px solid var(--line-dark);
  background: var(--line-dark-solid);
}

.proof__stat {
  padding: clamp(1.25rem, 2.5vw, 1.75rem);
  background: var(--ink-2);
}

.proof__value {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 4.5vw, 3.2rem);
  font-weight: 400;
  line-height: 1;
  color: var(--on-dark);
}

.proof__label {
  margin: 0.5rem 0 0;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--on-dark-muted);
}

.proof__clients {
  margin: 1.25rem 0 0;
  font-size: 0.95rem;
  color: var(--on-dark-muted);
}
```

---

### 7.10 Process &amp; engagements (`#process`, `.engage-block`, `.engage__grid`)

Process and Engagements share section `03 · Process & engagements`: the 6-stage `.steps` grid is followed by `<div class="engage-block" id="engagements">` separated by a `1px solid var(--line)` top hairline rule, a serif subheading (`.engage-block__title`), and a 3-column 1px-ruled grid (`--line`) of `.engage__card` panels (`--surface`) with a tracked uppercase tag (`.engage__tag`), Cormorant Garamond `<h4>` heading, and 6px square `--accent` list bullets (`.engage__list`).

```css
.engage-block {
  margin-top: clamp(2.5rem, 4.5vw, 3.75rem);
  padding-top: clamp(2rem, 4vw, 3rem);
  border-top: 1px solid var(--line);
}

.engage-block__title {
  max-width: 30ch;
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.1;
  color: var(--text);
}

.engage__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  border: 1px solid var(--line);
  background: var(--line);
}

.engage__card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: clamp(1.5rem, 3vw, 2.25rem);
  background: var(--surface);
  transition: background-color 0.3s var(--ease);
}

.engage__card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s var(--ease);
}

.engage__card:hover,
.engage__card:focus-within {
  background: var(--paper);
}

.engage__card:hover::before,
.engage__card:focus-within::before {
  transform: scaleX(1);
}

.engage__tag {
  margin: 0;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--accent);
  transition: color 0.25s var(--ease);
}

.engage__card h4 {
  margin: 0;
  font-family: var(--font-serif);
  font-size: clamp(1.4rem, 2.2vw, 1.9rem);
  font-weight: 600;
  line-height: 1.2;
  transition: color 0.25s var(--ease);
}

.engage__card:hover .engage__tag,
.engage__card:focus-within .engage__tag,
.engage__card:hover h4,
.engage__card:focus-within h4 {
  color: var(--accent-strong);
}

.engage__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.45rem;
}

.engage__list li {
  position: relative;
  padding-left: 1.1rem;
  font-size: 0.92rem;
  color: var(--muted);
  transition: color 0.25s var(--ease);
}

.engage__card:hover .engage__list li,
.engage__card:focus-within .engage__list li {
  color: var(--text);
}

.engage__list li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 6px;
  height: 6px;
  background: var(--accent);
}
```

---

### 7.11 FAQ accordion (`#faq`, `.faq`)

Section `05 · Questions` uses `.section--tint` and a native `<details class="faq__item">` accordion (`max-width: 860px`) bounded by 1px `--line` rules, `+` / `–` toggle markers in `--accent`, and a trailing `.engage__note` CTA row (`Book a free 15-min call` + `Try out our budget estimator`).

```css
.faq {
  max-width: 860px;
  border-top: 1px solid var(--line);
}

.faq__item {
  border-bottom: 1px solid var(--line);
}

.faq__item summary {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.15rem 0;
  cursor: pointer;
  list-style: none;
  font-size: 1.02rem;
  font-weight: 600;
  color: var(--text);
}

.faq__item summary::-webkit-details-marker {
  display: none;
}

.faq__item summary::after {
  content: "+";
  font-size: 1.35rem;
  line-height: 1;
  color: var(--accent);
}

.faq__item[open] summary::after {
  content: "–";
}
```

### 7.12 Budget estimator (`budget-and-resource-calculator.html`)

A standalone single-section planning tool framed cleanly with:
- Minimal site header (`Home` + `Book a call` CTA only).
- `.calc-head` without `.section__no` or top rule, using `.section__head` serif typography (`var(--font-serif)` H1 + serif lead paragraph).
- Two-column `.calc-layout`: sharp interactive format & city/scale controls on the left (`1.2fr`), sticky dark-capped live `.calc-summary` panel on the right (`0.85fr`) with `var(--font-serif)` total range (`₹...`), KPI tiles (`Space`, `Team size`, `Launch window`), 4-segment breakdown bar, and WhatsApp consultation CTA, followed by `.calc-disclaimer`.

---

## 8. Motion and interaction

### 8.1 Easing
Use one easing curve everywhere:

```css
--ease: cubic-bezier(0.22, 0.68, 0.22, 1);
```

### 8.2 Hover language
| Element | Effect |
|---|---|
| Hero card (`.hero__frame`) | Drifting food-doodle backdrop (`heroDoodleDrift`), bottom hearth glow (`heroHearthPulse`), animated SVG chef's cloche with simmering lid (`clocheSimmer`), rising aromatic steam curls (`steamCurlRise`), spice motes (`spiceMoteRise`), and cloche-lift + warm copper glow on hover |
| Button | Lift `translateY(-2px)` |
| Nav link | 1px underline sweeps in from the left |
| Card | Background shifts to the hover surface; image scales to `1.05` |
| Engagement card | 3px top accent bar sweeps from the left; surface shifts to `--paper`; heading/tag shift to `--accent-strong`; list text deepens to `--text` |
| Logo tile | 3px accent bar sweeps across the bottom |
| Footer location chip | Accent border + mist background |

Do not use grayscale-to-colour logo hovers. Client logos stay in colour.

### 8.3 Scroll reveal
Add `.reveal` to major blocks. The JS adds `.is-visible` when the element enters the viewport.

```css
.js .reveal {
  opacity: 0;
  transform: translateY(26px);
  transition: opacity 0.75s var(--ease), transform 0.75s var(--ease);
  transition-delay: var(--delay, 0s);
}

.js .reveal.is-visible {
  opacity: 1;
  transform: none;
}
```

Stagger siblings with `--delay` in `0.07s` increments.

IntersectionObserver settings:

```js
{ threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
```

### 8.4 Anchor scrolling
The section heading should land just below the sticky header, not after the section's large top padding.

```css
section[id] {
  scroll-margin-top: calc(var(--header-h) - var(--section-y) + 2rem);
}

div[id] {
  scroll-margin-top: calc(var(--header-h) + 16px);
}
```

This formula subtracts the section's top padding, so the section's inner heading sits about `54px` below the header instead of leaving a large empty gap.

### 8.5 Header elevation
```js
var onScroll = function () {
  header.classList.toggle('is-scrolled', window.scrollY > 8);
};
```

### 8.6 Reduced motion
```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }

  .js .reveal {
    opacity: 1;
    transform: none;
  }

  .marquee {
    -webkit-mask-image: none;
    mask-image: none;
  }

  .marquee__track {
    flex-wrap: wrap;
    width: 100%;
    justify-content: center;
  }

  .marquee__group[aria-hidden="true"] {
    display: none;
  }
}
```

---

## 9. Accessibility

The v2 page includes these patterns. Keep them when reusing the design.

- **Skip link** — `.skip-link` to `#main`.
- **Focus ring** — `:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }`.
- **Semantic landmarks** — `header`, `nav`, `main`, `section`, `footer`.
- **Labelled sections** — `aria-labelledby` on sections, with matching heading IDs.
- **Mobile menu** — `aria-expanded`, `aria-controls`, Escape to close, focus returned to the toggle.
- **Active navigation** — `aria-current="true"` set by IntersectionObserver.
- **Decorative content** — `aria-hidden="true"` on section numbers, duplicate logos, and decorative icons.
- **Images** — descriptive alt text for content images; empty alt for decorative images.
- **Motion** — `prefers-reduced-motion` support.
- **Touch targets** — the mobile nav toggle is `44 × 44px`.
- **Contrast** — use `--text` on light, `--on-dark` on dark. Avoid `--muted` on dark; use `--on-dark-muted` instead.

---

## 10. Applying the system to a new page

### 10.1 Recommended file structure

For a new page, either:

1. **Reuse `home-v2.css`** and keep the same class names, or
2. **Extract a shared design-system stylesheet** containing:
   - Tokens
   - Base reset
   - Utilities (`.container`, `.sr-only`, `.eyebrow`)
   - Buttons
   - Header
   - Section and section-head patterns
   - Cards, steps, about cards
   - Footer
   - Motion and reduced-motion rules

Keep page-specific layout (hero, unique grids) in a page stylesheet.

### 10.2 Step-by-step checklist

1. Copy the `:root` token block.
2. Load Jamel, Cormorant Garamond, and Raleway.
3. Set the body to the light paper + doodle background.
4. Build the sticky dark header with the brand mark and nav.
5. Alternate light and dark sections deliberately.
6. Start each section with `.section__head` and a numbered eyebrow.
7. Use `.cards` or `.steps` for grouped content; never float rounded cards.
8. Use opaque `--surface-dark` surfaces on dark sections.
9. Use the light footer pattern, including the logo recolour filter if needed.
10. Add the mobile nav, scroll reveal, header elevation, and marquee JS.
11. Test at `1440px`, `1080px`, `900px`, `768px`, `560px`, and `390px`.
12. Confirm:
    - No rounded corners on UI surfaces.
    - Dark-section panels are opaque.
    - Body copy is readable over the doodle artwork.
    - Anchor links land with the heading just below the header.
    - Reduced motion works.
    - Keyboard focus is visible.

### 10.3 Minimal page skeleton

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0c1e34">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" href="static/font/Jamel.otf" as="font" type="font/otf" crossorigin>
  <link rel="preload" href="static/img/Logopartial.png" as="image">
  <link rel="stylesheet"
    href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Raleway:wght@300;400;500;600;700&display=swap">
  <link rel="stylesheet" href="static/css/home-v2.css">
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">…</header>
  <main id="main" tabindex="-1">
    <section class="section" id="example" aria-labelledby="example-title">
      <div class="container">
        <header class="section__head reveal">
          <span class="section__no" aria-hidden="true">01</span>
          <p class="eyebrow">Section label</p>
          <h2 id="example-title">Section heading</h2>
          <p>Short supporting sentence.</p>
        </header>
        <!-- cards, steps, or page-specific content -->
      </div>
    </section>
  </main>
  <footer class="site-footer" id="site-footer">…</footer>
</body>
</html>
```

---

## 11. Do and don't

| Do | Don't |
|---|---|
| Use sharp 90° corners | Add rounded cards, pills, or buttons |
| Use 1px hairlines for structure | Use heavy borders or drop shadows everywhere |
| Use opaque `--surface-dark` on dark sections | Use translucent white panels behind text |
| Keep client logos in full colour | Desaturate logos until hover |
| Wash doodle artwork with an overlay | Let the artwork compete with body copy |
| Use Jamel for display moments | Set paragraphs in Jamel |
| Use Cormorant for editorial headings | Use Cormorant for UI labels |
| Use Raleway for body and controls | Use a serif for buttons and nav |
| Keep one primary button per action group | Stack multiple primary buttons |
| Let sections breathe | Cram content edge to edge |
| Test reduced motion | Assume animation is always welcome |
| Keep the footer light | Reuse the dark hero treatment for the footer |

---

## 12. Known notes and maintenance

- **Theme colour:** `index.html`, `budget-and-resource-calculator.html`, and all `location/*.html` pages set `meta[name="theme-color"]` to `#0c1e34` (matching `--ink`).
- **Inline component CSS:** `.proof`, `.engage-block`, `.engage__grid`, `.engage__card`, and `.faq` currently live in `<style>` in `index.html` and `location/*.html`; move them into `static/css/home-v2.css` if consolidating further.
- **Footer wordmark:** the source is white; keep the recolour filter unless the asset is replaced.
- **`section--tint`:** used on `#faq` (`05 · Questions`) in `index.html` and all city pages.
- **Observer hash guard:** `index.html` and `location/*.html` skip non-`#` `.nav__link` hrefs (`href.charAt(0) !== '#'` such as `budget-and-resource-calculator.html`) before calling `document.querySelector(href)` in the active-section observer.
- **Contact numbers:** Book-a-call WhatsApp CTAs (`?text=...`) use `+91 9789330590` (`https://wa.me/919789330590`), while footer `tel:`, general footer WhatsApp, and JSON-LD `"telephone"` use `+91 63824 38585`.
- **`.btn--light`:** defined in `home-v2.css` as an available utility even when no standalone dark CTA band is present.
- **Anchor alignment:** the `section[id]` scroll-margin formula depends on `--section-y`. If you change the section padding, the anchor landing point stays balanced automatically.
- **Testing note:** headless Chrome on Windows enforces a minimum viewport width around `500px`. Use a real device or DevTools device emulation for narrower mobile checks.

---

*End of guide.*
