# Visual identity — Caramel and Rust

English version of the owner's visual identity document (originally written in Spanish). The color direction and the proportions are agreed decisions; the complementary tokens, suggested typefaces, measurements and theme policy are implementation proposals that can be adjusted with a justification, as long as the identity is preserved. How it is implemented and verified is recorded in [Implementation](#implementation) and in D-036.

## 1. Goal and aesthetic direction

Build a software development portfolio with a minimalist, editorial, elegant and contemporary identity. It must convey maturity, trust, technical competence, attention to detail and a personality of its own. Projects that solve real problems, and their impact, come before piling up technologies or visual effects.

The intent is to show a professional who builds software products, not to reproduce the usual look of a programmer's portfolio.

## 2. Palette

**Caramel and Rust** was chosen for its warmth, contrast and distinctiveness, and because it is the owner's personal favorite. Rejected as the main direction: Aquamarine and turquoise (more technological, but less distinctive), Terracotta and camel (less contrast, more associated with interior design) and Sapphire and navy (more conventional in tech portfolios).

These HEX values approximate the original visual reference and are the adopted design base:

| Color      | HEX       | General role                                |
| ---------- | --------- | ------------------------------------------- |
| Cream      | `#F1E2C1` | Light, light surfaces and text in dark mode |
| Caramel    | `#D69F55` | Warm accent, calls to action in dark mode   |
| Ochre      | `#AF641B` | Secondary details and decoration            |
| Rust       | `#89391B` | Deep accent, actions in light mode          |
| Deep brown | `#56291C` | Identity, details and text in light mode    |

Do not use the five tones with equal intensity. Complement them with warm neutrals for hierarchy, legibility and visual rest.

## 3. Colors per theme

Dark mode is the preferred initial proposal; light mode must be a complete, carefully designed experience, not an automatic inversion. Both share identity, structure and hierarchy. The following neutrals and variants are complementary design decisions.

| Semantic token      | Dark mode | Light mode | Use                                 |
| ------------------- | --------- | ---------- | ----------------------------------- |
| `background`        | `#191613` | `#FAF6EE`  | Page background                     |
| `surface`           | `#27211C` | `#F1E2C1`  | Cards and secondary surfaces        |
| `surface-subtle`    | `#211C17` | `#FFFCF7`  | Low-emphasis surfaces               |
| `text-primary`      | `#F1E2C1` | `#39271F`  | Headings and body text              |
| `text-secondary`    | `#B5A89B` | `#725B49`  | Descriptions and metadata           |
| `accent`            | `#D69F55` | `#89391B`  | Links, emphasis and calls to action |
| `accent-hover`      | `#E4B474` | `#702D15`  | Hover of primary actions            |
| `on-accent`         | `#191613` | `#FFFFFF`  | Text on primary buttons             |
| `accent-decorative` | `#89391B` | `#D69F55`  | Non-informative details             |
| `accent-secondary`  | `#AF641B` | `#AF641B`  | Occasional ornamentation            |
| `border`            | `#49372A` | `#DFCFB8`  | Separators and decorative borders   |
| `border-strong`     | `#8C755C` | `#94765D`  | Control outlines                    |
| `focus`             | `#D69F55` | `#89391B`  | Focus indicator                     |

## 4. Visual proportions

Approximate distribution of visual weight on a representative screen; not mandatory CSS or pixel percentages.

| Role                 | Share | Dark      | Light                 |
| -------------------- | ----: | --------- | --------------------- |
| Page background      |   60% | `#191613` | `#FAF6EE`             |
| Surfaces and cards   |   20% | `#27211C` | `#F1E2C1` / `#FFFCF7` |
| Text and headings    |   12% | `#F1E2C1` | `#39271F`             |
| Actions and emphasis |    6% | `#D69F55` | `#89391B`             |
| Decorative details   |    2% | `#89391B` | `#D69F55` / `#AF641B` |

Keep about 80% of the screen as a neutral base or soft surfaces. In light mode, keep the more intense cream surfaces for selected blocks; do not tint every card if they compete with the project screenshots.

## 5. Applying it to the interface

- **Navigation:** neutral background, the brand or name with a small accent, secondary links and a subtle separator. Mark the active section with more than color when relevant.
- **Hero:** a heading with strong hierarchy, a phrase or highlighted fragment in `accent`, a description in `text-secondary` and generous negative space. Example, not final copy: "I build software. I solve problems."
- **Primary call to action:** `accent` background, `on-accent` text, a distinct hover and a visible focus. Example: "See projects".
- **Secondary call to action:** transparent background, `border-strong` border, `text-primary` text. Example: "Contact me".
- **Projects:** cards with soft surfaces, discreet borders, clear titles and real screenshots without color filters that distort the products. Put first the problem, the solution, the personal contribution, verifiable impact and the relevant technologies. Never invent metrics or users.
- **About:** convey technical judgment, discipline and problem solving through concrete evidence, avoiding generic claims.
- **Contact and footer:** a sober composition, recognizable links and a clear call to action.
- **Icons and tags:** use the accent sparingly; do not make every icon, chip and text golden or orange.

## 6. Typography, composition and motion

- Editorial and minimalist: expressive headings, very legible body text and a clear typographic hierarchy. Initial proposal: a contemporary sans serif (for example Inter or Manrope), and optionally a monospace for occasional technical metadata.
- Generous spacing, a consistent grid, precise alignment and a regular vertical rhythm. Flexible reference: a 4/8 px scale, a maximum content width of 1120–1200 px and discreet 8–12 px radii.
- Prefer subtle borders to heavy shadows; in light mode, soft shadows can be used when they help separate planes.
- Avoid excessive gradients, glow, glassmorphism, constant animation and effects that compete with the projects. Transitions are short and functional; respect `prefers-reduced-motion`.
- Avoid a coffee-shop, architecture or craft-product look: no rustic textures, overall sepia, vintage ornaments or too much saturated brown. Composition and typography keep the character contemporary and technological.

## 7. Technical guidelines

Use centralized semantic tokens in CSS. Adapt them to the existing architecture, without imposing a framework or restructuring the project unnecessarily. With Tailwind, bind its utilities to these tokens instead of repeating HEX values in components.

### Theme management

- An accessible light/dark selector, usable with the keyboard, with an understandable label.
- On the first visit, respect the system preference (`prefers-color-scheme`); use dark as the fallback when it cannot be determined. (A technical proposal, not a decision previously made by the owner.)
- Persist the visitor's explicit choice and give it priority over the system preference. Avoid a flash of the wrong theme while loading.
- Keep the same content and functionality in both themes. Check icons, transparent images, states and third-party components.

## 8. Accessibility and quality control

Target WCAG AA contrast: at least 4.5:1 for normal text and 3:1 for large text and essential graphical components, as applicable. Check every real foreground/background combination, including hover, focus and disabled states when they apply. Decorative borders do not replace a functional control outline. Do not use light caramel as text on cream, or dark rust as text on the dark background, without checking contrast. Never communicate success, error or warning with color alone; define independent status tokens if needed.

### Acceptance criteria

- [ ] The Caramel and Rust identity is recognizable in both modes.
- [ ] Neutrals dominate; accents highlight actions without saturating the interface.
- [ ] Every component consumes semantic tokens; no scattered HEX values.
- [ ] The theme selector works, persists and avoids an initial flash.
- [ ] Contrast and keyboard navigation are verified in both modes.
- [ ] The interface is reviewed on mobile and desktop, paying attention to text, cards and calls to action.
- [ ] Projects and their value stand out more than visual effects.
- [ ] The existing architecture and content are respected; additional decisions and the checks performed are documented.

## Implementation

_Filled in as the identity is implemented (phase 1)._
