---
name: design-menorca-framer-media
description: Design system extracted from Menorca (https://menorca.framer.media/). Use when building UI that should match this brand's visual identity.
triggers:
  - "Menorca"
  - "menorca-framer-media"
  - "design like Menorca"
  - "Menorca風"
source: https://menorca.framer.media/
extractedAt: 2026-12-19T13:52:22.090Z
tags: ["light", "rounded", "accented", "sans-serif"]
---
# Design System Inspired by Menorca

> Auto-extracted from `https://menorca.framer.media/` on 2026-12-19

## 1. Visual Theme & Atmosphere

Friendly, approachable design with rounded shapes and generous whitespace.

The hero section leads with "Designed for Long Summer Days, Warm Nights and Endless Sun".

**Key Characteristics:**
- Inter Variable as the heading font (custom web font loaded via @font-face)
- sans-serif as the body font for all running text
- Heading weight 400, letter-spacing -2.8px
- Light/white background (#ffffff) as the primary canvas
- Primary accent `#0000ee` used for CTAs and brand highlights
- 3 shadow level(s) detected — standard shadows
- Rounded corners (64px+) creating a friendly, approachable feel
- Tags: light, rounded, accented, sans-serif

## 2. Color Palette & Roles

### Primary
- **Primary Accent** (`#0000ee`) · `--color-primary`: Brand color, CTA backgrounds, link text, interactive highlights.
- **Background** (`#ffffff`) · `--color-bg`: Page background, primary canvas.

### Text
- **Text Primary** (`#000000`) · `--color-text`: Headings and body text.
- **Text Secondary** (`#666666`) · `--color-text-secondary`: Muted text, captions, placeholders.

### Borders & Surfaces
- **Border** (`#f5f5f5`) · `--color-border`: Dividers, outlines, input borders.

### Full Extracted Palette

| # | Hex | CSS Variable | Role | Area | Contrast |
|---|---|---|---|---|---|
| 1 | `#f5f5f5` | `--palette-1` | section | large | text-dark |
| 2 | `#ffffff` | `--palette-2` | block | large | text-dark |
| 3 | `#000000` | `--palette-3` | button | medium | text-light |
| 4 | `#0000ee` | `--palette-4` | text-accent | small | text-light |

## 3. Typography Rules

- **Heading Font:** `Inter Variable` (web font)
- **Body Font:** `sans-serif`, sans-serif

### Type Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| H1 | Inter Variable | 56px | 400 | 67.2px | -2.8px |
| H2 | Inter | 16px | 400 | 19.2px | -0.64px |
| Body | Inter | 12px | 500 | 14.4px | -0.24px |

### Type Scale

| Token | Size | Suggested Usage |
|---|---|---|
| Display | `193.699px` | headings |
| H1 | `56px` | headings |
| H2 | `32px` | headings |
| H3 | `24px` | headings |
| H4 | `20px` | headings |
| Body L | `16px` | body / supporting text |
| Body | `14px` | body / supporting text |
| Small | `12px` | body / supporting text |
| XS | `10px` | body / supporting text |

## 4. Component Stylings

### Primary Button

```css
.btn-primary {
  background: #000000;
  color: #000000;
  border-radius: 105px;
  padding: 0px 0px;
  font-size: 12px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

## 5. Layout Principles

- **Base spacing unit:** `10px` — use multiples (20px, 30px, 40px, etc.)

### Spacing Scale (extracted from real elements)

| Token | Value | Role |
|---|---|---|
| spacing-1 | `10px` | element |
| spacing-2 | `6px` | element |
| spacing-3 | `1px` | element |
| spacing-4 | `40px` | card |
| spacing-5 | `4px` | element |
| spacing-6 | `20px` | element |
| spacing-7 | `12px` | element |
| spacing-8 | `8px` | element |

### Border Radius Scale

| Token | Value | Element |
|---|---|---|
| radius-card | `64px` | card |
| radius-button | `10px` | button |
| radius-button | `11px` | button |
| radius-card | `63px` | card |
| radius-subtle | `4px` | subtle |
| radius-button | `12px` | button |

## 6. Depth & Elevation

| Level | Shadow | Usage |
|---|---|---|
| Low | `rgb(0, 0, 0) 0px 0px 0px 1px inset` | Cards, subtle elevation |
| Deep | `rgba(0, 0, 0, 0.17) 0px 0.602187px 1.56569px -1.5px, rgba(0, 0, 0, 0.14) 0px 2.2...` | Hero sections, deep layers |
| Low | `rgba(0, 0, 0, 0.26) 0px 0.636953px 1.14652px -1.125px, rgba(0, 0, 0, 0.24) 0px 1...` | Cards, subtle elevation |


## 7. Do's and Don'ts

### Do
- Use `#ffffff` as the primary background color
- Use `Inter Variable` for all headings and `sans-serif` for body text
- Use `#0000ee` as the single dominant accent/CTA color
- Maintain `10px` as the base spacing unit — all gaps should be multiples
- Use rounded corners (`64px`+) consistently for all interactive elements
- Apply the shadow system for elevation — use the extracted shadow values
- Use weight 400 for headings to match the brand's typographic voice

### Don't
- Don't use colors outside the extracted palette without justification
- Don't substitute Inter Variable/sans-serif with generic alternatives
- Don't use irregular spacing — stick to 10px grid
- Don't use dark/black backgrounds — this is a light-themed design
- Don't use sharp corners — they feel hostile in this rounded design language
- Don't use pure black (#000000) for text — use `#000000` instead
- Don't add decorative elements not present in the original design — no badges, ribbons, banners, or ornaments unless the source site uses them
- Don't invent UI patterns the source site doesn't have — if the original has no NEW badge, don't add one just because a red is in the palette

## 8. Responsive Behavior

| Breakpoint | Width | Notes |
|---|---|---|
| Mobile | < 640px | Single column, stack sections, reduce font sizes ~80% |
| Tablet | 640–1024px | 2-column where appropriate, maintain spacing ratios |
| Desktop | 1024–1440px | Full layout as designed |
| Wide | > 1440px | Max-width container, center content |

- Touch targets: minimum 44×44px on mobile
- Maintain 10px base unit across breakpoints — only scale multipliers

## 9. Agent Prompt Guide

### Quick Color Reference

```
Background:  #ffffff
Text:        #000000
Accent:      #0000ee
Border:      #f5f5f5
```

### Example Prompts

1. "Build a hero section with a `#ffffff` background, `Inter Variable` heading in `#000000`, and a `#0000ee` CTA button with 105px radius."
2. "Create a pricing card using background `#ffffff`, border `#f5f5f5`, `sans-serif` for text, and 30px padding."
3. "Design a navigation bar — `#ffffff` background, `#000000` links, `#0000ee` for active state."
4. "Build a feature grid with 3 columns, 30px gap, each card using the card component style."
5. "Create a footer with `#000000` background, `#ffffff` text, and 20px padding."

### Iteration Guide

1. Start with layout structure (sections, grid, spacing)
2. Apply colors from the palette — background first, then text, then accents
3. Set typography — font families, sizes from the type scale, weights
4. Add components — buttons, cards, inputs using the specs above
5. Apply border-radius consistently across all elements
6. Add shadows for depth — use the extracted shadow values, not defaults
7. Check responsive behavior — test mobile and tablet layouts
8. Final pass — verify all colors match, spacing is consistent, fonts are correct
