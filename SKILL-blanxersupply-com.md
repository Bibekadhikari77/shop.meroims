---
name: design-blanxersupply-com
description: Design system extracted from Blanxer Supply (https://blanxersupply.com/). Use when building UI that should match this brand's visual identity.
triggers:
  - "Blanxer Supply"
  - "blanxersupply-com"
  - "design like Blanxer Supply"
  - "Blanxer Supply風"
source: https://blanxersupply.com/
extractedAt: 2026-12-25T17:13:16.953Z
tags: ["light", "rounded", "accented", "sans-serif"]
---
# Design System Inspired by Blanxer Supply

> Auto-extracted from `https://blanxersupply.com/` on 2026-12-25

## 1. Visual Theme & Atmosphere

Friendly, approachable design with rounded shapes and generous whitespace.

The hero section leads with "Blanxer Printer" followed by "Experience the future of personal technology. Engineered for performance, designed for life.".

**Key Characteristics:**
- Poppins as the heading font
- Poppins as the body font for all running text
- Heading weight 600, letter-spacing -1.2px
- Light/white background (#ffffff) as the primary canvas
- Primary accent `#007ace` used for CTAs and brand highlights
- 6 shadow level(s) detected — tinted shadows
- Rounded corners (12px+) creating a friendly, approachable feel
- Tags: light, rounded, accented, sans-serif

## 2. Color Palette & Roles

### Primary
- **Primary Accent** (`#007ace`) · `--color-primary`: Brand color, CTA backgrounds, link text, interactive highlights.
- **Secondary Accent** (`#069af1`) · `--color-secondary`: Secondary brand, hover states, complementary highlights.
- **Background** (`#ffffff`) · `--color-bg`: Page background, primary canvas.
- **Background Secondary** (`#dff0ff`) · `--color-bg-secondary`: Cards, surfaces, alternating sections.

### Text
- **Text Primary** (`#000000`) · `--color-text`: Headings and body text.
- **Text Secondary** (`#666666`) · `--color-text-secondary`: Muted text, captions, placeholders.

### Borders & Surfaces
- **Border** (`#181819`) · `--color-border`: Dividers, outlines, input borders.

### Full Extracted Palette

| # | Hex | CSS Variable | Role | Area | Contrast |
|---|---|---|---|---|---|
| 1 | `#ffffff` | `--palette-1` | block | large | text-dark |
| 2 | `#dff0ff` | `--palette-2` | section | large | text-dark |
| 3 | `#007ace` | `--palette-3` | text-accent | medium | text-light |
| 4 | `#181819` | `--palette-4` | badge | small | text-light |
| 5 | `#069af1` | `--palette-5` | text-accent | small | text-light |
| 6 | `#0061a7` | `--palette-6` | text-accent | small | text-light |

## 3. Typography Rules

- **Heading Font:** `Poppins`, sans-serif
- **Body Font:** `Poppins`, sans-serif

### Type Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| H1 | Poppins | 60px | 600 | 66px | -1.2px |
| H2 | Poppins | 30px | 700 | 36px | normal |
| H3 | Poppins | 14px | 400 | 20px | 0.7px |
| Body | Poppins | 14px | 400 | 20px | normal |
| Small | Poppins | 14px | 400 | 20px | normal |

### Type Scale

| Token | Size | Suggested Usage |
|---|---|---|
| Display | `72px` | headings |
| H1 | `60px` | headings |
| H2 | `48px` | headings |
| H3 | `36px` | headings |
| H4 | `32px` | headings |
| Body L | `30px` | body / supporting text |
| Body | `24px` | body / supporting text |
| Small | `20px` | body / supporting text |
| XS | `18px` | body / supporting text |
| Caption | `16px` | body / supporting text |

## 4. Component Stylings

### Primary Button

```css
.btn-primary {
  background: #ffffff;
  color: #000000;
  border-radius: 0px;
  padding: 0px 0px;
  font-size: 16px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Ghost Button

```css
.btn-ghost {
  background: transparent;
  color: #000000;
  border-radius: 0px;
  padding: 0px 0px;
  font-size: 16px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Filled Button

```css
.btn-filled {
  background: #007ace;
  color: #ffffff;
  border-radius: 6px;
  padding: 14px 32px;
  font-size: 12px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Outline Button

```css
.btn-outline {
  background: transparent;
  color: #0061a7;
  border-radius: 6px;
  padding: 14px 32px;
  font-size: 12px;
  font-weight: 400;
  border: 1px solid rgb(120, 205, 255);
  cursor: pointer;
}
```

### Pill Button

```css
.btn-pill {
  background: #dff0ff;
  color: #000000;
  border-radius: 33554400px;
  padding: 0px 0px;
  font-size: 16px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Ghost Button 2

```css
.btn-ghost-2 {
  background: transparent;
  color: #007ace;
  border-radius: 0px;
  padding: 0px 0px;
  font-size: 14px;
  font-weight: 400;
  border: none;
  cursor: pointer;
}
```

### Card

```css
.card {
  background: #ffffff;
  border-radius: 16px;
  padding: 12px;
  box-shadow: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px;
}
```

## 5. Layout Principles

- **Base spacing unit:** `16px` — use multiples (32px, 48px, 64px, etc.)

### Spacing Scale (extracted from real elements)

| Token | Value | Role |
|---|---|---|
| spacing-1 | `16px` | element |
| spacing-2 | `24px` | card |
| spacing-3 | `3px` | element |
| spacing-4 | `12px` | element |
| spacing-5 | `4px` | element |
| spacing-6 | `8px` | element |
| spacing-7 | `80px` | section |
| spacing-8 | `14px` | element |

### Border Radius Scale

| Token | Value | Element |
|---|---|---|
| radius-button | `12px` | button |
| radius-card | `16px` | card |
| radius-button | `6px` | button |
| radius-button | `8px` | button |
| radius-card | `32px` | card |
| radius-subtle | `4px` | subtle |

## 6. Depth & Elevation

| Level | Shadow | Usage |
|---|---|---|
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0...` | Cards, subtle elevation |
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0...` | Cards, subtle elevation |
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0...` | Cards, subtle elevation |
| Deep | `rgba(0, 0, 0, 0.3) 0px 20px 60px -15px` | Hero sections, deep layers |
| Low | `rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0...` | Cards, subtle elevation |


## 7. Do's and Don'ts

### Do
- Use `#ffffff` as the primary background color
- Use `Poppins` for all headings and `Poppins` for body text
- Use `#007ace` as the single dominant accent/CTA color
- Maintain `16px` as the base spacing unit — all gaps should be multiples
- Use rounded corners (`12px`+) consistently for all interactive elements
- Apply the shadow system for elevation — use the extracted shadow values
- Use weight 600 for headings to match the brand's typographic voice

### Don't
- Don't use colors outside the extracted palette without justification
- Don't substitute Poppins/Poppins with generic alternatives
- Don't use irregular spacing — stick to 16px grid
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
- Maintain 16px base unit across breakpoints — only scale multipliers

## 9. Agent Prompt Guide

### Quick Color Reference

```
Background:  #ffffff
Text:        #000000
Accent:      #007ace
Secondary:   #069af1
Border:      #181819
```

### Example Prompts

1. "Build a hero section with a `#ffffff` background, `Poppins` heading in `#000000`, and a `#007ace` CTA button with 0px radius."
2. "Create a pricing card using background `#dff0ff`, border `#181819`, `Poppins` for text, and 48px padding."
3. "Design a navigation bar — `#ffffff` background, `#000000` links, `#007ace` for active state."
4. "Build a feature grid with 3 columns, 48px gap, each card using the card component style."
5. "Create a footer with `#000000` background, `#ffffff` text, and 32px padding."

### Iteration Guide

1. Start with layout structure (sections, grid, spacing)
2. Apply colors from the palette — background first, then text, then accents
3. Set typography — font families, sizes from the type scale, weights
4. Add components — buttons, cards, inputs using the specs above
5. Apply border-radius consistently across all elements
6. Add shadows for depth — use the extracted shadow values, not defaults
7. Check responsive behavior — test mobile and tablet layouts
8. Final pass — verify all colors match, spacing is consistent, fonts are correct

## 10. CSS Custom Properties

> 25 custom properties extracted from `:root` / `html` stylesheets.

### Color Variables

| Variable | Value |
|---|---|
| `--btn-gradient` | `linear-gradient(92.73deg,#ff5872 5.58%,#e20bc3 51.02%,#883fff 94.61%)` |
| `--dark-primary-background` | `#181818` |
| `--dark-secondary-background` | `#161519` |
| `--dark-card-bg` | `#282828` |
| `--dark-card-bg-2` | `#242424` |
| `--dark-card-bg-3` | `#202020` |
| `--dark-card-bg-hover` | `#2a2a2a` |
| `--dark-card-bg-2-hover` | `#2a2a2a` |
| `--dark-card-border` | `#ffffff0f` |
| `--dark-card-2-border` | `#ffffff14` |
| `--dark-primary-text` | `#edffff` |
| `--dark-secondary-text` | `#b2b2b2` |
| `--gradient-luxury` | `linear-gradient(90deg,#e92063,#f1b47e)` |
| `--color-custom-50` | `#eff8ff` |
| `--color-custom-100` | `#dff0ff` |
| `--color-custom-200` | `#b8e3ff` |
| `--color-custom-300` | `#78cdff` |
| `--color-custom-400` | `#1aabff` |
| `--color-custom-500` | `#069af1` |
| `--color-custom-600` | `#007ace` |
| `--color-custom-700` | `#0061a7` |
| `--color-custom-800` | `#02528a` |
| `--color-custom-900` | `#084572` |

### Typography Variables

| Variable | Value |
|---|---|
| `--font` | `Poppins` |

### Other Variables

| Variable | Value |
|---|---|
| `--currency` | `"Rs "` |
