---
name: Lumina Script AI
colors:
  surface: '#0f131c'
  surface-dim: '#0f131c'
  surface-bright: '#353943'
  surface-container-lowest: '#0a0e17'
  surface-container-low: '#181b25'
  surface-container: '#1c1f29'
  surface-container-high: '#262a34'
  surface-container-highest: '#31353f'
  on-surface: '#dfe2ef'
  on-surface-variant: '#cbc3d7'
  inverse-surface: '#dfe2ef'
  inverse-on-surface: '#2c303a'
  outline: '#958ea0'
  outline-variant: '#494454'
  surface-tint: '#d0bcff'
  primary: '#d0bcff'
  on-primary: '#3c0091'
  primary-container: '#a078ff'
  on-primary-container: '#340080'
  inverse-primary: '#6d3bd7'
  secondary: '#4cd7f6'
  on-secondary: '#003640'
  secondary-container: '#03b5d3'
  on-secondary-container: '#00424e'
  tertiary: '#ffb0cd'
  on-tertiary: '#640039'
  tertiary-container: '#f751a1'
  on-tertiary-container: '#570032'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#d0bcff'
  on-primary-fixed: '#23005c'
  on-primary-fixed-variant: '#5516be'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#ffd9e4'
  tertiary-fixed-dim: '#ffb0cd'
  on-tertiary-fixed: '#3e0022'
  on-tertiary-fixed-variant: '#8c0053'
  background: '#0f131c'
  on-background: '#dfe2ef'
  surface-variant: '#31353f'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 11px
    fontWeight: '600'
    lineHeight: 14px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-desktop: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style
This design system defines an ultra-modern, high-velocity Micro-SaaS platform tailored for creators, performance marketers, and social media strategists producing viral short-form video content (TikTok, Reels, Shorts). 

The emotional tone balances high-tech computational precision with electrifying creative momentum. The interface evokes effortless mastery, speed, and cinematic production value. 

The aesthetic is **Dark-Mode Precision Glassmorphism** layered over a nocturnal slate foundation. It combines translucent smoked glass, ultra-crisp hairline strokes, deep atmospheric glows, and bidirectional typographic balance optimized natively for Latin (LTR) and Arabic (RTL) scripts without visual compromise.

## Colors
The palette is rooted in deep midnight hues, allowing synthetic electric accents to direct user focus toward high-value generative actions:

- **Canvas & Surface Tier:**
  - `canvas`: `#090D16` (Deep Obsidian)
  - `surface-base`: `#0F172A` (Rich Slate)
  - `surface-elevated`: `rgba(15, 23, 42, 0.65)` (Smoked Glass fill)
  - `surface-highlight`: `rgba(255, 255, 255, 0.05)` (Subtle interior reflection)
- **Brand & Accents:**
  - `primary`: `#8B5CF6` (Vivid Electric Violet) — Key CTA buttons, timeline tracks, primary selections.
  - `secondary`: `#06B6D4` (Laser Cyan) — Data highlights, AI processing states, analytical tags.
  - `tertiary`: `#EC4899` (Hot Magenta) — Viral hooks, retention warnings, alert states.
  - `gradient-accent`: `linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)` — AI generation triggers, premium indicators, active borders.
- **Borders & Strokes:**
  - `border-hairline`: `rgba(255, 255, 255, 0.08)`
  - `border-glass`: `rgba(255, 255, 255, 0.14)`
  - `border-glow`: `rgba(139, 92, 246, 0.35)`
- **Content & Text:**
  - `text-primary`: `#F8FAFC` (Pure High-Contrast White)
  - `text-secondary`: `#94A3B8` (Muted Slate)
  - `text-tertiary`: `#64748B` (Subtle Metadata Slate)

## Typography
Typographic discipline maintains rapid legibility across dense scriptwriting, shot-by-shot storyboarding, and prompt configuration.

### Multilingual & RTL Fallback Stack
- **LTR Primary:** `Plus Jakarta Sans`, system-ui, -apple-system, sans-serif.
- **Arabic / RTL Primary:** When `dir="rtl"` or Arabic script is rendered, prioritize `Noto Sans Arabic` or `IBM Plex Sans Arabic` through CSS font-family cascading. Arabic typography must adjust line heights by an additional `+4px` to accommodate ascenders and descenders without clipping.
- **Monospace & Metadata:** `JetBrains Mono` handles timing stamps (e.g., `00:03.20`), token counts, scene indexes, and retention velocity scores.

Headings leverage negative tracking to evoke tight, technical density, while body copy maintains expansive line heights for prolonged reading during iterative script edits.

## Layout & Spacing
The layout relies on a 12-column adaptive fluid grid engineered around a 4px modular spacing unit. The workspace utilizes a dual-pane creative split: prompt parameters/canvas input on one flank and real-time script preview/timeline telemetry on the other.

- **Breakpoints:**
  - **Desktop (≥ 1280px):** 12 columns, `gutter-desktop: 1.5rem`, `margin-desktop: 2rem`. Side-by-side prompt control and virtual phone-viewport preview.
  - **Tablet (768px – 1279px):** 8 columns, `gutter: 1rem`, stacked workspace with collapsible drawer panels.
  - **Mobile (< 768px):** 4 columns, `gutter: 0.75rem`, single-column segmented flow with sticky bottom action controls.

### Bidirectional (LTR / RTL) Mechanics
Spacing is built entirely on CSS logical properties (`margin-inline-start`, `padding-inline-end`, `inset-inline`). Directional indicators (arrow icons, play scrubbers, step counters) flip automatically in RTL environments, while temporal video scrubbers and timeline progress remain consistently left-to-right to align with global video playback conventions.

## Elevation & Depth
Depth is realized through structural luminescence, smoked backdrop blurs, and layered glass planes rather than traditional opaque shadows.

- **Plane 0 (Canvas):** Pure opaque `#090D16` with a subdued radial atmospheric gradient radiating from `#8B5CF608` to `#06B6D405`.
- **Plane 1 (Structural Shells & Navbars):** `#0F172A` at 70% opacity with `backdrop-filter: blur(16px)` and a single hairline lower border of `rgba(255, 255, 255, 0.06)`.
- **Plane 2 (Interactive Glass Cards & Panels):** Smoked translucent background `rgba(15, 23, 42, 0.65)`, `backdrop-filter: blur(20px)`, top-inner edge highlight `inset 0 1px 0 rgba(255, 255, 255, 0.1)`, bounded by `border: 1px solid rgba(255, 255, 255, 0.08)`.
- **Plane 3 (Modals & Flyout Inspectors):** `rgba(15, 23, 42, 0.85)` with `backdrop-filter: blur(24px)`, framed by an ambient violet-tinted glow: `box-shadow: 0 16px 36px -10px rgba(0, 0, 0, 0.6), 0 0 24px -4px rgba(139, 92, 246, 0.18)`.

## Shapes
A unified rounded aesthetic creates a balance between ergonomic comfort and software precision:

- **Tokens:** Base roundedness is `0.5rem` (8px). Large structural modules use `rounded-lg` (16px), and floating preview containers use `rounded-xl` (24px).
- **Pills:** Dynamic pills (`rounded-full`) are reserved exclusively for tags, micro-badges (e.g., "Hook", "CTA", "B-Roll"), and playback scrub heads.
- **Precision Trims:** Script block containers feature clean, uniform radii with flush inner divider borders to reinforce the feel of a precision editor.

## Components

### 1. Buttons
- **Primary Action (Generate/Export):** Backed by the vibrant violet-to-cyan gradient (`linear-gradient(135deg, #8B5CF6, #06B6D4)`), with crisp white text, subtle inner top bevel (`inset 0 1px 0 rgba(255,255,255,0.3)`), and an animated external glow on hover (`0 0 20px rgba(139, 92, 246, 0.4)`).
- **Secondary / Glass Button:** Background `rgba(255, 255, 255, 0.05)`, border `1px solid rgba(255, 255, 255, 0.12)`, hover state transitions to `rgba(255, 255, 255, 0.1)`.
- **Icon Controls:** Square 36x36px surfaces, rounded to 8px, supporting bidirectional auto-mirroring for chevron and undo/redo operations.

### 2. Glass Cards & Scene Blocks
- Multi-scene script containers with a 1px continuous border (`rgba(255, 255, 255, 0.08)`).
- Hovering a scene container sharpens the border to `rgba(139, 92, 246, 0.5)` with an ultra-subtle cyan background wash.
- Header bars within cards display timestamp chips, word counts, and drag-and-drop handles.

### 3. Input Fields & Prompt Terminals
- Deep inset background `#070A11` with `border: 1px solid rgba(255, 255, 255, 0.1)`.
- **Focus State:** 1px border colored `#8B5CF6` backed by a diffuse focus ring `0 0 0 3px rgba(139, 92, 246, 0.2)`.
- Typography aligns to the active language direction; placeholder text uses `text-tertiary` `#64748B`.

### 4. Interactive Chips & Filters
- Compact pill-shaped selectors for tone (e.g., "Aggressive Hook", "Storytelling", "Educational").
- Inactive: transparent slate with `rgba(255, 255, 255, 0.08)` stroke.
- Selected: saturated violet base `#8B5CF6` with a cyan dot status light.

### 5. Checkboxes, Radios & Switches
- Custom switches use a 44x24px track filled with deep obsidian when off, transitioning to full gradient fill when active.
- Thumb consists of a high-contrast white disc with smooth spring transition physics (`cubic-bezier(0.16, 1, 0.3, 1)`).

### 6. Script Beat / Retention Meter (Product Specific)
- A specialized vertical or horizontal segmented gauge visualizing estimated retention drops.
- Segments transition from Cyan (Safe / High Retention) to Violet (Average) to Magenta (Drop-off Risk).
- Paired with monospaced timestamps to highlight optimal hook timing (< 3 seconds).