# Design System — Japanese Monograph / Swiss Editorial Grid

## 1. Philosophy
A quiet, human-authored static researcher website prioritizing readability, honest hierarchy, and print-editorial restraint. It avoids AI-generated template clichés (cream-and-serif editorial kits, alternating striped bands, card grids, colored top bars, pill badges, uppercase mono eyebrows, and scroll-reveal animations), elevating the page purely through Swiss 2-column grid proportions, wide emaki visual framing, and refined OS-native Japanese typography.

---

## 2. Color Palette

| Token | Hex | Role | Contrast on `#FFFFFF` |
|---|---|---|---|
| `--bg` | `#FFFFFF` | Single quiet page canvas (no alternating stripes) | — |
| `--ink` | `#1C1C1C` | Primary body text & headings (sumi ink) | 17.0:1 (AAA) |
| `--muted` | `#595857` | Dates, affiliations, English sub-labels | 7.1:1 (AAA) |
| `--link` | `#1F4E79` | Sole accent color — links (underlined, subtle underline tint) | 8.7:1 (AAA) |
| `--link-hover` | `#143656` | Link hover state | 12.1:1 (AAA) |
| `--rule` | `#E4E4E2` | Subtle hairline dividers between major sections only | decorative |

---

## 3. Typography & Density
- **Zero external Web Fonts**:
  - **Display headings (`h1`, `h2`, `.site-title`)**: OS-native Japanese Mincho (`"Hiragino Mincho ProN", "Yu Mincho", "YuMincho", "BIZ UDPMincho", Georgia, serif`, weight `600`).
  - **Body & UI**: OS-native Japanese Gothic (`"Hiragino Sans", "Hiragino Kaku Gothic ProN", "BIZ UDPGothic", "Yu Gothic", Meiryo, sans-serif`, weight `400`).
- **Grid & Measure**:
  - Container max-width: `1000px` (`230px` left heading rail + content column on desktop; stacks to 1 column `<= 840px`).
  - Body: `16px` (`1rem`), JA line-height `1.85`, EN line-height `1.6`
  - Line length: JA `max-width: 38em`, EN `max-width: 64ch`
  - Dates use `font-variant-numeric: tabular-nums`
- **Bolding Discipline**: Heavy bold (`700`) is limited to the active navigation link and the researcher's own name (`strong.author-self`) in bibliographic lists.

---

## 4. Layout & Visual Assets
- **3-page static HTML** (`/`, `/presentations/`, `/profile/`) + `404.html`. Pure static HTML is the single source of truth.
- **No boxes or pills**: Research areas, publications, presentations, works, and certifications are structured purely with whitespace, alignment, and typographic hierarchy.
- **Peer-Reviewed vs Preprints**: Distinguished by clear subsection headings plus plain-text publication type notes — never color-coded pills or dashed borders.
- **Navigation**: Primary 3-page links (`Top / Presentations / Profile`) visually separated by a vertical hairline from `Contact` (`Contact ↓` in-page on Top, `Contact ↗` direct form on subpages).
- **Visual Assets**:
  - `favicon.svg`: monochrome sumi square (`#1C1C1C`) with white `A`.
  - `hero-landscape.jpg`: full-width (`1281 × 400`) Chōjū-giga-style monochrome ink-brush landscape scroll of coastal waves and wetland channels on pure `#FFFFFF` (`alt=""`, no animals/text/diagrams).
  - `og-image.png`: unified white (`1200 × 630` RGB PNG) social card matching the site's palette, typography, and ink scroll.
