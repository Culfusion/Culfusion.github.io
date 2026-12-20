# Culfusion Design System

A sharp, architectural editorial design system used across all pages of the Culfusion website (`index.html`, `location/*.html`, `store/*.html`, and `tools/*.html`).

- **Primary Stylesheet:** [`static/css/home-v2.css`](static/css/home-v2.css)
- **Page-Specific Styles:** Inline `<style>` blocks in individual HTML pages extend `home-v2.css` while consuming the same `:root` design tokens.

---

## 1. Design Philosophy

- **Sharp Editorial Geometry:** Zero rounded corners anywhere (`border-radius: 0`). Containers, buttons, cards, inputs, badges, and modals rely on crisp `1px` borders, `1px`-ruled flush grids, and hard-edged offset shadows.
- **Deep Navy & Paper Contrast:** Grounded in a deep navy ink palette (`#0c1e34`) drawn from the brand's blue-black food-doodle artwork, balanced against light off-white paper (`#f8f9fb`) and pure white (`#ffffff`) cards.
- **Textured Surfaces:** Light sections layer a washed-back `white-bg-small.webp` doodle pattern over `--paper` / `--paper-2`; dark sections layer `design-bg-blueblack.webp` tinted with deep navy gradients.

---

## 2. Color Tokens

Defined in `:root` inside [`static/css/home-v2.css`](static/css/home-v2.css):

### Brand & Navy Palette
| Token | Value | Usage |
|---|---|---|
| `--ink` | `#0c1e34` | Primary dark background, sticky header, sub-heroes, primary dark buttons |
| `--ink-2` | `#122842` | Secondary dark surface (e.g. `.proof__stat`) |
| `--ink-3` | `#183451` | Tertiary dark navy |
| `--navy` | `#1c3d61` | Mid-deep navy |
| `--accent` | `#2a6296` | Primary brand blue accent, eyebrows, focus rings, active borders |
| `--accent-strong` | `#1e4a73` | Hover/active dark accent for links and buttons |
| `--accent-bright` | `#a8cbe8` | Highlight accent on dark backgrounds (hero `em`, dark eyebrows, active nav) |
| `--mist` | `#bcd2e4` | Soft cool highlight (`eyebrow--light`, `.about__kicker`) |
| `--mist-soft` | `#e2edf7` | Subtle hover tint on light surfaces |

### Light Surfaces & Text
| Token | Value | Usage |
|---|---|---|
| `--paper` | `#f8f9fb` | Default page body background and footer background |
| `--paper-2` | `#f1f4f7` | Tinted sections (`.section--tint`, `.city-context`), subtle card headers |
| `--surface` | `#ffffff` | Card backgrounds, inputs, dropdown menus |
| `--text` | `#0b1622` | Primary body copy on light surfaces |
| `--muted` | `#44525f` | Secondary body copy, captions, labels |
| `--line` | `#d6dee6` | Hairline `1px` borders and `1px`-ruled grid dividers |
| `--line-strong` | `#b8c4cf` | Input borders, ghost button borders, dropdown borders |

### Dark Section Surfaces & Text
| Token | Value | Usage |
|---|---|---|
| `--surface-dark` | `#17344f` | Cards and buttons sitting inside `.section--dark` |
| `--surface-dark-2` | `#1f4366` | Hover state for dark-section cards and buttons |
| `--line-dark-solid` | `#2a4a6b` | Solid `1px` grid dividers inside `.section--dark` |
| `--on-dark` | `#f7fafc` | Primary text on dark surfaces |
| `--on-dark-muted` | `#c8d6e4` | Secondary text on dark surfaces |
| `--line-dark` | `rgba(226, 238, 248, 0.22)` | Hairline borders on dark backgrounds |

### Warm Artwork Highlight (Hero Only)
- `#f3b26f` / `#f5c38a` / `rgba(235, 146, 68, 0.28)`: Used exclusively for the interactive hearth/cloche glow and spice motes inside `.hero__frame`.

---

## 3. Typography

### Font Families
| Token | Stack | Source |
|---|---|---|
| `--font-display` | `"Jamel", "Cormorant Garamond", Georgia, serif` | Local `@font-face` (`static/font/Jamel.otf`, preloaded) |
| `--font-serif` | `"Cormorant Garamond", "Cormorant", Georgia, serif` | Google Fonts (weights 500, 600, 700 + italic 500) |
| `--font-sans` | `"Raleway", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` | Google Fonts (weights 400, 500, 600, 700) |

### Type Roles & Scale
- **Hero Display (`h1` on `.hero`):** `--font-display`, `clamp(2.5rem, 5.6vw, 4.4rem)`, weight `400`, line-height `1.05`. Inline `<em>` resets `font-style: normal` and uses `--accent-bright`.
- **Subpage Hero (`h1` on `.sub-hero` / `.rc-hero`):** `--font-serif`, `clamp(1.65rem, 2.7vw, 2.2rem)`, weight `600`, line-height `1.06`. Inline `<em>` uses italic `--accent-bright`.
- **Section Headings (`h2` in `.section__head`):** `--font-serif`, `clamp(2.1rem, 4.2vw, 3.4rem)`, weight `500`, line-height `1.08`, `letter-spacing: -0.01em`.
- **Card & Step Headings (`h3`):** `--font-serif`, `clamp(1.2rem, 1.7vw, 1.6rem)`, weight `600`, line-height `1.2`.
- **Display Numerals (`.section__no`, `.step__num`, `.proof__value`):** `--font-display`, weight `400`. `.section__no` and `.step__num` use transparent fill with `-webkit-text-stroke: 1px`.
- **Body Copy:** `--font-sans`, `1rem`, weight `400`, line-height `1.65`. Leads (`.hero__lead`, `.section__head p`) use `--font-serif` at `clamp(1.08rem, 1.6vw, 1.4rem)`.
- **Eyebrows (`.eyebrow`):** `--font-sans`, `0.68rem–0.7rem`, weight `700`, `letter-spacing: 0.24em`, uppercase, preceded by an `8px × 8px` solid square (`::before`).

---

## 4. Layout, Spacing & Grids

### Containers & Rhythm
- `--container`: `1200px` (`.container`, `width: min(100% - (var(--gutter) * 2), var(--container))`)
- **Wide Subpage Container (`.wrap-wide`, `.picks-wrap`, `.rc-wrap`):** `min(1420px, 100% - 2.5rem)` used on `store/*` and `tools/*` pages.
- `--gutter`: `clamp(1.25rem, 4vw, 2.5rem)`
- `--section-y`: `clamp(4rem, 8vw, 7.5rem)`
- `--header-h`: `78px` (`68px` at `max-width: 899px`)

### 1px-Ruled Flush Grid Pattern
Used across `.cards`, `.cards--4`, `.steps`, `.about__grid`, `.city-context__grid`, `.proof__grid`, `.engage__grid`, and `.format-grid`:
```css
display: grid;
gap: 1px;
border: 1px solid var(--line);
background: var(--line);
```
Inside `.section--dark`, the border uses `var(--line-dark)` and the grid background uses `var(--line-dark-solid)`.

---

## 5. Elevation, Borders & Motion

- **Flat Offset Shadows:**
  - Light surfaces: `--shadow-flat: 8px 8px 0 rgba(5, 14, 28, 0.08)`
  - Dark surfaces / hero frame: `--shadow-dark: 10px 10px 0 rgba(0, 0, 0, 0.28)`
  - Dropdown menus: `8px 8px 0 rgba(5, 14, 28, 0.18)`
- **Easing Curve:** `--ease: cubic-bezier(0.22, 0.68, 0.22, 1)`
- **Scroll Reveal:** `.js .reveal` starts at `opacity: 0; transform: translateY(26px)` and transitions to `.is-visible` over `0.75s var(--ease)` with `0.07s` staggered `--delay` on grid children.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` disables smooth scrolling, collapses animation/transition durations to `0.001ms`, and forces `.reveal` elements visible.

---

## 6. Core Components

### Header & Navigation (`.site-header`)
- Sticky dark bar (`background: var(--ink)`, `border-bottom: 1px solid var(--line-dark)`). Gains subtle bottom shadow via `.is-scrolled`.
- **Brand Lockup (`.brand`):** `42px × 42px` white-padded logo mark (`.brand__mark`), serif `.brand__name`, and uppercase tracked `.brand__tag` (hidden below `767px`).
- **Nav Links (`.nav__link`):** `0.72rem`, uppercase, `0.12em` tracking, with a `1px` `--accent-bright` underline animating via `scaleX` on hover, focus, or `aria-current="true"`.
- **Dropdowns (`.nav__item--has-menu`):** White `.nav__menu` (`min-width: 210px`) with `1px solid var(--line-strong)` border, flat offset shadow, and a `3px` left `--accent` border on hover/active. Collapses into an inline left-bordered accordion in the mobile drawer (`<= 1120px`).

### Buttons (`.btn`)
- Inline-flex, `padding: 0.95rem 1.55rem`, `0.76rem`, weight `700`, `0.14em` tracking, uppercase, `1px` border. Hover lifts `translateY(-2px)`.
- Variants:
  - `.btn--primary` / `.btn--light`: `--paper` fill with `--ink` text (for dark sections).
  - `.btn--ghost`: transparent with `--line-strong` border and `--ink` text; inverts to `--ink` fill on hover.
  - `.btn--outline-light`: `--surface-dark` fill with translucent light border and `#fff` text.
  - `.btn--ink` (subpages): `--ink` fill with `--paper` text; shifts to `--accent-strong` on hover.
  - Modifiers: `.btn--sm` (`0.65rem 1rem`), `.btn--block` (`width: 100%`).

### Heroes
- **Full Hero (`.hero`):** Used on `index.html` and `location/*.html`. `min-height: min(calc(100svh - var(--header-h)), 980px)`, 2-column grid (`1.12fr 0.88fr`), featuring `.hero__tags` pill strip and `.hero__frame` (4:5 interactive culinary journey frame) plus the `.clients` marquee strip at the base.
- **Compact Subpage Hero (`.sub-hero` / `.rc-hero`):** Used on `store/*` and `tools/*`. Tight vertical padding (`1.15rem 0 1.25rem`), flex row with serif `h1`, muted description, and optional `.hero-stats` segmented spec bar.

### Cards & Content Blocks
- **Service Cards (`.card`, `.card--compact`):** Flush `1px`-ruled grid (3 columns default, 4 columns with `.cards--4`). Includes `.card__media` (`16/11` or `4/3` with zoom on hover), top-left `.card__index` badge, and `.card__body` with `5px × 5px` square list bullets.
- **Process Steps (`.steps` / `.step`):** 3-column flush grid with outlined `.step__num` and `56px × 56px` bordered `.step__icon`.
- **Engagement & City Context Cards (`.engage__card`, `.city-context__card`):** 3-column flush grids; `.engage__card` animates a `3px` top `--accent` bar on hover.
- **Proof Band (`.proof`):** 5-column dark stat strip (`.proof__grid`) used on `index.html` and `location/*.html`.
- **Store & Tool Cards:**
  - `.pick-card` (`products-we-use.html`): 4-column grid with `1px solid var(--line-strong)`, `--shadow-flat`, `240px` white image well, italic `.pick-quote`, and `.aff-btn` CTAs.
  - `.rc-card` (`recipes.html`): 3-column imageless editorial cards with `3px` top accent border.
  - `.listing-card` (`listings.html`): 3-column marketplace cards (`1px solid var(--line-strong)`, `3px` `--ink` top border, `--shadow-flat`) with `.listing-card__top` badge strip, `.readiness-chip` utility tags, `1px`-ruled `.listing-specs` grid, and `.list-cta` top action banner.
  - `.calc-group` (`budget-and-resource-calculator.html`): Split `1.12fr 0.88fr` input/output panels with `.paper-2` headers and 3-column `.format-grid` selector buttons.

### Form Controls, Filters & Modals
- **Filter Pills (`.filter-btn`):** Sharp rectangular buttons (`1px solid var(--line-strong)`), inverting to `--ink` fill when `.is-active`.
- **Inputs & Selects (`.search-input`, `.sort-select`, `.brief-field input/select`):** `border-radius: 0`, `1px solid var(--line-strong)`, white `--surface` background, `--accent` border on focus.
- **Multi-Select Dropdown (`.multi-dd`):** Sharp custom dropdown with checkbox rows (`.multi-dd__option`), `8px 8px 0` shadow, and live selection summary label (`listings.html`).
- **Modals (`.rc-modal-bg` / `.rc-modal`):** Fullscreen `rgba(12,30,52,0.78)` backdrop with `backdrop-filter: blur(4px)`; sharp `--paper` dialog (`max-width: 500px`–`680px`) with `4px solid var(--accent)` top border and `10px 10px 0` shadow, supporting `.dm-carousel` for site photos (`listings.html`).

### Footer (`.site-footer`)
- 4-column `.footer__grid` (`1.5fr 0.9fr 1fr 1.2fr`) on textured `--paper`.
- White wordmark PNG recolored to deep navy via CSS `filter`.
- Location links styled as sharp rectangular tags (`padding: 0.35rem 0.7rem`, `border: 1px solid var(--line)`).

---

## 7. Responsive Breakpoints

| Breakpoint | Behavior |
|---|---|
| `max-height: 840px` & `min-width: 900px` | Compresses hero padding, typography, tags, and `.hero__frame` (`340px`) so hero + client strip fit above the fold. |
| `max-width: 1120px` | Switches desktop nav to full-width mobile drawer (`.nav-toggle` visible, `.nav__menu` rendered as inline left-bordered list). |
| `max-width: 1080px` | `.cards` / `.cards--4` drop to 2 columns; `.footer__grid` drops to 3 columns with `.footer__contact` spanning full width; `.hero-stats` stretches full width. |
| `max-width: 899px` | `--header-h` shrinks to `68px`; `.hero__inner`, `.about__grid`, `.city-context__grid` stack to 1 column; `.steps` drops to 2 columns. |
| `max-width: 767px` | Hides `.brand__tag` and `.section__no`; `.cards` / `.cards--4` stack to 1 column; `.footer__grid` becomes 2 columns. |
| `max-width: 560px` | Hero action buttons become full-width; `.steps` and `.footer__grid` stack to 1 column; `.hero__frame` becomes `1 / 1`. |

---

## 8. Accessibility & Performance Conventions

- **Skip Link & Landmarks:** Every page includes `<a class="skip-link" href="#main">Skip to content</a>` and semantic `<header>`, `<main id="main">`, and `<footer>`.
- **Focus States:** Global `:focus-visible` outline (`2px solid var(--accent)`, `outline-offset: 3px`).
- **Font Loading:** `Jamel.otf` is preloaded via `<link rel="preload" as="font" type="font/otf" crossorigin>`; Google Fonts (`Cormorant Garamond` & `Raleway`) use `preload` + `onload` swap with `<noscript>` fallback.
- **No-JS Fallback:** `<script>document.documentElement.classList.add('js');</script>` in `<head>` ensures `.reveal` elements remain visible if JavaScript is disabled.
