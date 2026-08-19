---
name: Elevated Editorial
colors:
  surface: '#fdf8f8'
  surface-dim: '#ddd9d8'
  surface-bright: '#fdf8f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f7f3f2'
  surface-container: '#f1edec'
  surface-container-high: '#ebe7e6'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#444748'
  inverse-surface: '#313030'
  inverse-on-surface: '#f4f0ef'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c9c6c5'
  secondary: '#5d5f5d'
  on-secondary: '#ffffff'
  secondary-container: '#e2e3e1'
  on-secondary-container: '#636563'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1d1b1a'
  on-tertiary-container: '#878381'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e2e3e1'
  secondary-fixed-dim: '#c6c7c5'
  on-secondary-fixed: '#1a1c1b'
  on-secondary-fixed-variant: '#454746'
  tertiary-fixed: '#e7e1df'
  tertiary-fixed-dim: '#cac5c3'
  on-tertiary-fixed: '#1d1b1a'
  on-tertiary-fixed-variant: '#494645'
  background: '#fdf8f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
  accent-blue: '#007AFF'
  surface-muted: '#F0F0EE'
  text-secondary: '#636363'
typography:
  display-lg:
    fontFamily: Libre Caslon Text
    fontSize: 88px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Libre Caslon Text
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-xl:
    fontFamily: Libre Caslon Text
    fontSize: 64px
    fontWeight: '400'
    lineHeight: '1.15'
  headline-lg:
    fontFamily: Libre Caslon Text
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Libre Caslon Text
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.8'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  section-gap-desktop: 120px
  section-gap-tablet: 80px
  section-gap-mobile: 64px
  grid-margin: 48px
  grid-gutter: 24px
  stack-unit: 8px
---

## Brand & Style

The brand personality is sophisticated, confident, and meticulously curated. It is designed for high-end real estate, luxury lifestyle brands, and architectural firms that prioritize visual storytelling over information density. The UI should evoke a sense of calm, exclusivity, and precision.

The design system utilizes a **Minimalist** foundation blended with **Modern Editorial** aesthetics. This is achieved through aggressive negative space, high-contrast typography, and a "photo-first" philosophy. The interface acts as a silent frame for cinematic imagery, using subtle asymmetrical balances to create a dynamic, art-directed rhythm that avoids the repetitive feel of standard property portals.

## Colors

The palette is anchored in a monochromatic "high-fashion" core. 

- **Primary Backgrounds**: Utilize `#F9F9F7` (Off-white) for a softer, more premium feel than pure white, reducing eye strain and adding warmth.
- **Primary Text & Accents**: Deep blacks (`#080808`) provide maximum contrast for typography and UI boundaries.
- **Accents**: A single vibrant blue is reserved for critical calls-to-action and functional highlights to ensure they pierce through the minimalist aesthetic.
- **Neutral Layers**: Low-saturation grays and warm beiges are used for metadata, borders, and secondary surfaces to maintain the "editorial" softness.

## Typography

This system relies on a high-contrast pairing of a traditional serif and a technical sans-serif.

- **Headlines**: Use **Libre Caslon Text**. This font brings a literary, historical authority to the page. It should be used with tight letter-spacing and generous leading for large-scale "hero" moments.
- **Body**: Use **Manrope**. Its modern, geometric construction ensures legibility even at smaller sizes or in high-density data contexts. 
- **Hierarchy**: Headlines are intentionally oversized to create "visual anchors" within the expansive white space. Body text utilizes increased line-height (1.8x) to enhance the airy, premium feel of the content.

## Layout & Spacing

The layout is built on an **8pt/16pt grid system** but implemented with an intentional "luxury" padding.

- **Rhythm**: Sections are separated by large vertical gaps (120px on desktop) to allow the eye to rest and to signify a transition in narrative.
- **Grid Strategy**: Use a 12-column fluid grid for desktop. Elements should occasionally break the alignment—for example, an image spanning 7 columns paired with text offset by 1 column—to create an asymmetrical, bespoke look.
- **Adaptation**: On mobile, margins reduce to 24px and section gaps to 64px, maintaining the feeling of space without making the user scroll excessively to reach the next content block.

## Elevation & Depth

To maintain a clean aesthetic, depth is used sparingly and purposefully.

- **Floating Cards**: Use very soft, ambient shadows. Instead of harsh dark blurs, use a low-opacity shadow (e.g., `rgba(0,0,0,0.04)`) with a high blur radius (40px-60px) to make cards feel like they are subtly hovering above the surface.
- **Tonal Layering**: Use background color shifts (`secondary_color_hex` vs `surface-muted`) to define content zones rather than borders.
- **Glassmorphism**: Apply backdrop blurs (20px) to navigation bars and floating action buttons when they pass over imagery, maintaining the "translucency" and light-filled nature of the design.

## Shapes

The shape language is "Rounded" but controlled.

- **Main Containers**: Cards and primary image containers use a `1rem` (16px) radius to soften the high-contrast typography.
- **Interactive Elements**: Buttons and input fields follow the `0.5rem` (8px) standard for a precise, professional feel.
- **Media**: Photography should always be contained in rounded rectangles; never use sharp corners for large cinematic assets to ensure they feel integrated into the "soft" editorial layout.

## Components

- **Buttons**: Primary buttons are high-contrast (Black background, White text). They should have generous horizontal padding (32px) and no border. Hover states should include a subtle scale-up (1.02x) rather than a color change.
- **Cards**: Property or content cards should feature a "bottom-heavy" typography stack. Imagery should fill the top 60% of the card, with metadata and titles in the bottom section using `body-md` and `label-sm`.
- **Inputs**: Use "ghost" style inputs with a 1px border (`#F0F0EE`) that darkens to black on focus. No heavy fills.
- **Chips/Tags**: Small, uppercase labels with a light grey background (`#F0F0EE`) and high letter-spacing. These are used for property categories or status indicators.
- **Navigation**: The header should be persistent (Sticky) with a backdrop blur. Use `label-sm` for nav links with a simple underline transition on hover.