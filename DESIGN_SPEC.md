# Design Spec Blueprint — Address — द Bungalow (Adapted from vivmgmt.com)

## 1. Layout & Section Architecture
- **Viewport & Scroll Model**: Full-height scroll container (`main { height: 100svh; overflow: auto; overscroll-behavior: none; }`) with smooth wheel interpolation and zero horizontal page overflow.
- **Fluid 12-Column Grid**: Full-width `.container-fluid` (`padding: 0 10px`) with negative-margin `.row` and `5px` column gutters across breakpoints (`375px`, `550px`, `768px`, `992px`, `1200px`, `1500px`).
- **Spacing Scale**: Fluid clamp tokens `--space-xs` (`0.3125rem–0.625rem`) through `--space-5xl` (`5rem–10rem`).
- **Header (`#js-navbar`)**:
  - Fixed transparent top bar (`padding: 20px 10px 0`, `z-index: 500`) that smoothly hides (`opacity: 0; visibility: hidden`) once scrolled past 50% of the parallax footer.
  - 3-zone row: Left `+ Experiences` toggle (opens full-screen staggered showcase overlay), Center slash-separated nav links (`Menu / Story / Gallery / Reviews`), Right `Visit Us +` action link.
  - Center crest (`.c-navbar__logo-container`) stays hidden off-canvas (`top: -100px`) on Home and drops into view (`top: 20px`) on subpages.
  - Mobile (`< 992px`): Left and right `+` triggers rotate to vertical writing-mode; center two-line burger toggles `.c-navbar__mobile-menu` full-width drawer with staggered item entrance.
- **Home Section Sequence**:
  1. **Hero Logo & Tagline Row (`.c-home__logo-row`)**: Framed hand-drawn **`ADDRESS द BUNGALOW`** SVG lockup (`40vw` desktop) + `300px` editorial tagline.
  2. **5-Column Staggered Parallax Gallery (`.c-home__parallax`)**: `130vw` inner track centered at `-15vw` with 5 equal columns staggered vertically (`col 2 & 4: margin-top 22.5vw`, `col 3: 9.5vw`). Each column holds 4 `3:4` sharp-cornered frames that cycle images on idle at scroll top and pan smoothly with pointer X and scroll Y.
  3. **Editorial Strapline (`.c-home__strapline`)**: Oversized `Cormorant Garamond` statement with `9vw` first-line indent, italic emphasis, and scroll-scrubbed character reveal.
  4. **Chef's Menu Highlights Masonry (`.c-home__news`)**: Staggered 3-column editorial masonry grid (`calc(33.3333% - 10px)` on desktop) with unrounded media frames, hover underline animations, click-to-zoom inspection, and `"Explore Full Menu"` CTA.
  5. **The Bungalow Culture, Work Atmosphere & Smoking Zone Band**: Asymmetric editorial split + 3-column service/experience breakdown (`The Kitchen`, `Work Sanctuary`, `Smoking Courtyard`) + Opening Hours & Reviews highlight strip.
  6. **Full-Viewport Parallax Footer (`.c-footer`, `100svh`)**: Translates from `yPercent: -25` as you reach bottom, revealing 4-line italic strapline, 3 link columns (where hovering Experiences reveals cursor-following `.hover-reveal` photography + background tint shift), giant animated **`ADDRESS द BUNGALOW`** SVG logo, and copyright.

## 2. Typography
- **Display & Editorial Serif**: `Cormorant Garamond` (Google Fonts — closest match to `Garamond Narrow`), weights `400` & `500` + `italic`.
  - Display XL: `clamp(40px, 13vw, 96px)`, `6.667vw` on `>=1440px`, `line-height: 100%`.
  - Display M: `clamp(24px, 8vw, 44px)`, `3vw` on `>=1440px`, `line-height: 110%`.
- **Body & UI Sans**: `Plus Jakarta Sans` (Google Fonts — closest match to `Helvetica Now Display`), weights `400` & `500`.
  - Body / Lead: `16px` mobile, `24px` desktop (`line-height: 150%`, `letter-spacing: 0.01em`).
  - Micro / Nav / Captions: `14px` (`font-weight: 500`, `line-height: 150%`, `letter-spacing: 0.01em`).
- **Devanagari Accent**: `Noto Sans Devanagari` (`500`, `700`) for the signature Hindi **`द`** in **`ADDRESS द BUNGALOW`**.

## 3. Color Palette
- **Canvas Background (`--color-page-bg`)**: `#f6e6cd` (warm cream parchment)
- **Primary Ink & Brand Text (`--color-page-text`)**: `#9e1f29` (deep crimson burgundy)
- **Surface / Button / Media Wrap (`--color-surface`)**: `#ecd7b6` (soft warm almond, ~6% darker than `#f6e6cd`)
- **Hairline Divider (`--color-border`)**: `rgba(158, 31, 41, 0.16)`
- **Hover / Active Crimson**: `#7a151d`
- **Footer Scrim Overlay**: `rgba(158, 31, 41, 0.08)`
- **Dynamic Footer / Overlay Hover Tints**: `#ead2ad`, `#e5c9ba`, `#d8d5bd`, `#dfd0c3`, `#e7c6b9`

## 4. Imagery Style
- Sharp `0px` architectural corners (`border-radius: 0`), `object-fit: cover`, warm tinted preload surfaces (`#ecd7b6`) with smooth `opacity 0 -> 1` reveal (`0.5s ease`).
- Primary aspect ratios: `3:4` for staggered hero parallax tiles; varied natural ratios (`3:4`, `4:5`, `4:3`, `1:1`) for masonry highlights and pan-zoom gallery.
- Zero pill badges over images; clean caption typography underneath with `scaleX` animated underline on hover.

## 5. Animations & Interactions (Vanilla JS)
- **Page Load Sequence**: Hero gallery and logo scale from `1.22 -> 1` (`1.4s cubic-bezier(0.16, 1, 0.3, 1)`), SVG `clipPath` horizontal wipe draws **`ADDRESS द BUNGALOW`** in `1.5s`, tagline fades in, gallery tiles stagger fade (`0.04s` step).
- **Hero Gallery Motion**: Smooth `requestAnimationFrame` horizontal pointer-pan (`lerp 0.05`), differential per-column vertical scroll parallax, and idle 3-tile vertical slide-and-crossfade cycle when at top of page.
- **Scroll-Scrubbed Strapline**: Character-split spans interpolating `opacity`, `scale(0.65 -> 1)`, and subtle `rotateZ` tied directly to scroll progress.
- **Footer Parallax & Hover-Reveal**: Footer container translates `-25% -> 0%` on scroll; hovering Experience links animates a `240x320` cursor-tracked diagonal image reveal (`-100% -> 0%`) and shifts footer background hue; footer SVG logo wipes in via IntersectionObserver.
- **Experiences Full-Screen Overlay & Subpage Interactions**: Interactive `+ Experiences` drawer (diagonal stepped list with centered `clip-path` image reveal on hover/scroll), category filters on Menu page, click-to-zoom lightbox across all imagery, and infinite 2D drag/wheel canvas on `/pages/gallery.html`.

## 6. Responsive Behavior
- **Desktop (`>= 992px`)**: 5-column horizontal-pan parallax gallery, 3-column masonry highlights, 3-column footer link groups + `50%` strapline, single-row top navigation.
- **Tablet (`768px–991px`)**: 2-column staggered hero gallery (columns 3–5 hidden), 2-column masonry cards, mobile menu drawer with burger trigger, vertical `+` side toggles.
- **Mobile (`< 768px`)**: Stacked hero logo (`100%` width) below tagline (`order: 1`), 1-column masonry grid, 2-column compact footer grid with bottom right brand crest.
