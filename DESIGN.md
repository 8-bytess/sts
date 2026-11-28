---
version: alpha
name: Groth Studio
description: A stark editorial design system balancing architectural precision with warm accent color and oversized typography.
colors:
  primary: "#000000"
  secondary: "#bf551a"
  tertiary: "#e5e7eb"
  neutral: "#ffffff"
  surface: "#f5f1e4"
  on-surface: "#000000"
  error: "#bf551a"
typography:
  headline-display:
    fontFamily: "PP Object Sans"
    fontSize: "96px"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline-xl:
    fontFamily: "PP Neue Montreal"
    fontSize: "72px"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline-lg:
    fontFamily: "PP Neue Montreal"
    fontSize: "40px"
    fontWeight: 700
    lineHeight: "48px"
    letterSpacing: "0px"
  headline-md:
    fontFamily: "PP Neue Montreal"
    fontSize: "32px"
    fontWeight: 500
    lineHeight: "42px"
    letterSpacing: "0px"
  headline-sm:
    fontFamily: "PP Neue Montreal"
    fontSize: "25px"
    fontWeight: 500
    lineHeight: "30px"
    letterSpacing: "0px"
  body-lg:
    fontFamily: "PP Neue Montreal"
    fontSize: "20px"
    fontWeight: 500
    lineHeight: "30px"
    letterSpacing: "0px"
  body-md:
    fontFamily: "PP Neue Montreal"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "24px"
    letterSpacing: "0px"
  body-sm:
    fontFamily: "PP Neue Montreal"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
    letterSpacing: "0px"
  label-lg:
    fontFamily: "GT America Mono LCG"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "20px"
    letterSpacing: "0.02em"
  label-md:
    fontFamily: "GT America Mono LCG"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
    letterSpacing: "0.04em"
  label-sm:
    fontFamily: "GT America Mono LCG"
    fontSize: "10px"
    fontWeight: 400
    lineHeight: "14px"
    letterSpacing: "0.06em"
  eyebrow:
    fontFamily: "GT America Mono LCG"
    fontSize: "9px"
    fontWeight: 500
    lineHeight: "12px"
    letterSpacing: "0.08em"
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
spacing:
  xs: 6px
  sm: 22px
  md: 40px
  lg: 64px
  xl: 86px
  gutter: 24px
  margin: 40px
components:
  button-primary:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "0px"
    height: "48px"
    width: "135px"
  button-primary-hover:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "0px"
    height: "48px"
    width: "135px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "0px"
    height: "48px"
    width: "135px"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "0px"
    height: "auto"
    width: "auto"
  card:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: "16px"
  panel-accent:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "24px"
  input:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.none}"
    padding: "12px"
  chip:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "6px"
---

# Groth Studio

## Overview
Groth Studio feels architectural, editorial, and highly intentional. The composition is spacious and grid-driven, with oversized headlines, thin dividers, and a strong black-on-white foundation softened by a warm clay accent. The tone is professional and contemporary, but not cold: it combines design-studio rigor with a materially grounded, human sensibility.

## Colors
- **Primary (#000000):** The dominant ink color used for headlines, navigation, body copy, rules, and icons. It creates the high-contrast, architectural backbone of the system.
- **Secondary (#bf551a):** A saturated terracotta/clay accent used for the right-side feature panel and key calls to action. It adds warmth and a crafted, material quality without feeling playful.
- **Neutral (#ffffff):** The main canvas color for the hero and general page surfaces. It keeps the layout open, bright, and gallery-like.
- **Surface (#f5f1e4):** A soft parchment-beige tone for section breaks and project bands. It introduces quiet warmth and distinguishes content blocks from pure white.
- **Tertiary (#e5e7eb):** A subtle cool border tone suitable for light separators, card strokes, or neutral UI edges when a softer divider is needed.
- **Error (#bf551a):** Errors should inherit the accent family rather than introducing a new disruptive hue, preserving the restrained palette.

## Typography
The system uses two distinct voices: **PP Neue Montreal** for the primary editorial interface and **GT America Mono LCG** for metadata, timestamps, and compact system labels. Headlines are bold, large, and tightly set, with the display treatment pushing scale for impact. Body copy stays medium weight and clean, while labels use mono styling and increased letter spacing to reinforce a precise, studio-like cadence.

Use `headline-display` and `headline-xl` for hero moments and brand statements, `headline-lg` through `headline-sm` for section titles, and `body-lg` through `body-sm` for descriptive text. Reserve `label-lg`, `label-md`, `label-sm`, and `eyebrow` for clocks, locations, navigation utility text, and other low-emphasis metadata. Uppercase is not heavily emphasized in the screenshot, but tracking is important in the mono labels to preserve clarity at small sizes.

## Layout & Spacing
The layout is a rigid editorial grid with clear vertical and horizontal divisions rather than a fluid card mosaic. Large content regions are separated by thin rules, with a prominent right sidebar in the accent color and a wide white main column. The spacing rhythm is generous and asymmetric: small utility gaps appear in the header, while large sectional spacing supports the hero and project bands.

Use the `xs` to `xl` scale to maintain this progression: `xs` for tight metadata groupings, `sm` for small cluster spacing, `md` and `lg` for section breathing room, and `xl` for major visual separation. Cards and content blocks should typically use `16px` to `24px` internal padding, while full-width sections should rely on large outer margins and clear gutters instead of decorative framing. The structure should feel measured and architectural, not dense or compact.

## Elevation & Depth
The system is mostly flat. Rather than shadows or layered depth, hierarchy comes from contrast, scale, and hard-edged separation. Thin borders, strong color blocks, and large typographic shifts do the work that elevation would normally do.

If depth is needed, use tonal layering through the `surface` and `secondary` backgrounds rather than drop shadows. Keep cards and panels crisp and grounded; avoid soft blur or floating effects. The visual language should remain planar and materially honest.

## Shapes
The corner-radius language is restrained and mostly rectangular. Sharp corners dominate, especially in navigation, large panels, and structural containers, with only subtle rounding allowed for softer card treatments or small utility surfaces. The feel is architectural and exact rather than friendly or organic.

Use `rounded.none` for most interactive and structural components. `rounded.md` can be used for content cards, `rounded.lg` sparingly, and `rounded.full` only for pills or compact chips. Avoid circular or playful geometry unless the element is clearly metadata or a badge.

## Components
Buttons are minimal and text-led. `button-primary`, `button-secondary`, and `button-link` should all remain visually quiet: no filled backgrounds, no shadow, no heavy borders, and no rounded corners. Primary and secondary actions can differ more through placement, typography, or underline behavior than through shape. Button sizing should remain at about `48px` high for touch targets, with width around `135px` for standard utility actions.

Cards should follow the `card` token: white background, subtle border, `rounded.md`, and moderate internal padding. They should support editorial imagery and short descriptive copy without feeling elevated or material-heavy. Use `panel-accent` for the large terracotta sidebar or similar feature panels; it should act as a strong visual container for featured projects or announcements.

Inputs should stay aligned with the same architectural language: flat, rectangular, white-filled, and minimally styled. Prefer clear text contrast and simple boundaries over focus ornamentation. Chips can use `chip` styling for compact metadata, tags, or filters, with a full pill radius and mono-label typography to echo the small system text seen in the header.

Navigation should feel like text aligned to the grid, not like a separate control bar. Links and utility items should use `button-link` treatment or equivalent text-only styling, with clear spacing between items and no decorative chrome. Lists, timestamps, and project metadata should lean on the mono label styles for consistency.

## Do's and Don'ts
- Do keep the interface high-contrast, editorial, and spacious.
- Do use oversized typography for brand statements and section anchors.
- Do separate major regions with rules, bands, or tone shifts instead of shadows.
- Do keep interactive elements flat, text-first, and minimally decorated.
- Don't introduce playful colors beyond the terracotta accent and neutral grays.
- Don't over-round corners or add soft shadow depth.
- Don't crowd the layout with dense component groupings or tight line spacing.
- Don't mix in decorative UI patterns that dilute the architectural clarity.


Responsive Design — Highest Priority

The website must be fully responsive.

Design and test these screen sizes:

- Mobile: 375px and 430px
- Tablet: 768px
- Laptop: 1024px
- Desktop: 1440px
- Large desktop: 1920px

Requirements:

- No overlapping elements.
- No broken layouts.
- Responsive typography and spacing.
- Mobile-friendly navigation.
- Properly scaled images.
- Touch-friendly buttons and interactions.
- Consistent visual quality across every screen size.

Do not simply shrink the desktop design. Adapt the layout intelligently for mobile devices.