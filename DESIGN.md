---
name: Obsidian & Amber
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353534'
  on-surface: '#e5e2e1'
  on-surface-variant: '#dec1b1'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#a68b7d'
  outline-variant: '#574237'
  surface-tint: '#ffb68b'
  primary: '#ffb68b'
  on-primary: '#522300'
  primary-container: '#f47c20'
  on-primary-container: '#582600'
  inverse-primary: '#994700'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#c7c6c6'
  on-tertiary: '#2f3131'
  tertiary-container: '#9d9d9d'
  on-tertiary-container: '#343535'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbc8'
  primary-fixed-dim: '#ffb68b'
  on-primary-fixed: '#321300'
  on-primary-fixed-variant: '#743400'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e3e2e2'
  tertiary-fixed-dim: '#c7c6c6'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353534'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 80px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
  button:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '700'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-desktop: 80px
  margin-tablet: 40px
  margin-mobile: 20px
---

## Brand & Style

This design system is built for a premium automotive detailing and restoration service, targeting high-net-worth individuals and car enthusiasts who view their vehicles as investments and art. The brand personality is authoritative, meticulous, and sophisticated.

The visual style blends **Modern Corporate** precision with **High-Contrast Bold** accents. It utilizes a dark-mode-first approach to evoke the atmosphere of a luxury private garage or a professional detailing studio at night. The aesthetic relies on the interplay between "Obsidian" surfaces (matte and gloss blacks) and "Amber" focal points (metallic orange/gold), mirroring the look of studio lighting reflecting off polished paintwork. Large-scale typography and immersive photography are central to the identity.

## Colors

The palette is designed to maximize contrast and focus attention on the vehicle's craftsmanship.

- **Primary (Amber/Orange):** Used sparingly for calls to action, active states, and critical highlights. It mimics high-performance automotive indicators and premium detailing equipment.
- **Neutral (Obsidian Black):** The primary background color. Use `#0A0A0A` for main canvas areas to create a deep, endless void that makes imagery pop.
- **Secondary (Charcoal/Carbon):** Used for elevated surfaces like cards, headers, and section dividers. It provides subtle depth against the pure black background.
- **Accents (Metallic Silver/Gray):** Used for secondary text and borders to maintain a mechanical, high-precision feel without competing with the primary orange.

## Typography

The typographic hierarchy emphasizes power and precision. **Montserrat** provides the "bold" automotive presence for headings, while **Inter** ensures technical readability for service descriptions and fine print. **JetBrains Mono** is introduced for labels and technical specifications to lean into the "engineered" aspect of detailing.

- **Headings:** Use uppercase for primary headlines to command authority. Use the `display-lg` scale for hero sections where the text interacts directly with car photography.
- **Body:** Keep line lengths between 60-80 characters for optimal readability against dark backgrounds. Use slightly increased line height to prevent "bleeding" of white text on black.
- **Labels:** Always use uppercase with wide letter spacing for sub-headers and metadata.

## Layout & Spacing

This design system uses a **Fluid Grid** with generous safe margins to give the content a "gallery" feel. 

- **Grid:** 12-column layout for desktop, 8-column for tablet, and 4-column for mobile.
- **Rhythm:** An 8px linear scale governs all padding and margins. 
- **Section Spacing:** Heavy vertical padding (120px+) between sections is encouraged to allow the eye to rest and to emphasize the "premium" nature of the service—nothing should feel crowded.
- **Photography:** Images should frequently break the grid or bleed to the edge of the viewport to create an immersive, cinematic experience.

## Elevation & Depth

In a dark-themed luxury UI, depth is achieved through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows.

- **Surface Levels:** 
    - Level 0 (Background): `#0A0A0A`
    - Level 1 (Cards/Sections): `#161616`
    - Level 2 (Popovers/Modals): `#222222`
- **Borders:** Use subtle 1px borders in `#2A2A2A` for card definitions. This mimics the tight shut-lines of a luxury vehicle.
- **Highlight:** A "Rim Light" effect can be used on primary buttons or active cards, using a very faint top-border of `#F47C20` at 30% opacity to suggest a metallic edge catching the light.
- **Interaction:** On hover, surfaces should slightly increase in lightness rather than gaining a shadow.

## Shapes

The shape language is **Soft (0.25rem)**. This choice balances the aggressive, sharp nature of automotive design with the modern, approachable feel of a high-end service provider.

- **Buttons:** Small radius for a "machined" look.
- **Images:** Should remain sharp (0px) when full-width, but can use the system roundedness when presented as floating cards.
- **Inputs:** Strictly adhere to the 0.25rem radius to maintain a consistent technical aesthetic.

## Components

- **Primary Button:** Solid `#F47C20` background with black uppercase text. No border. On hover, darken the orange slightly.
- **Secondary Button:** Transparent background with a 1px `#F47C20` border. Text in `#F47C20`.
- **Service Cards:** Use `#161616` background. High-resolution imagery should take up the top 60% of the card. Titles in Montserrat Bold. Include a "Price Starting At" label in JetBrains Mono.
- **Input Fields:** Dark gray background (`#1A1A1A`) with a subtle `#333333` border. Focus state changes the border to the primary orange.
- **Status Chips:** Small, pill-shaped markers for "Available" or "Booked," using a high-saturation version of the status color (e.g., green, red) but kept very small to not distract from the primary palette.
- **Detailing Icons:** Use thin-stroke (1.5px) vector icons in white or light gray. Icons should feel technical and precise.