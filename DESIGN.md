---
name: Connect Mobile
colors:
  surface: '#10141a'
  surface-dim: '#10141a'
  surface-bright: '#353940'
  surface-container-lowest: '#0a0e14'
  surface-container-low: '#181c22'
  surface-container: '#1c2026'
  surface-container-high: '#262a31'
  surface-container-highest: '#31353c'
  on-surface: '#dfe2eb'
  on-surface-variant: '#bacabf'
  inverse-surface: '#dfe2eb'
  inverse-on-surface: '#2d3137'
  outline: '#85948a'
  outline-variant: '#3c4a42'
  surface-tint: '#2de0a1'
  primary: '#44efae'
  on-primary: '#003825'
  primary-container: '#00d294'
  on-primary-container: '#005439'
  inverse-primary: '#006c4a'
  secondary: '#97d3bf'
  on-secondary: '#00382c'
  secondary-container: '#135243'
  on-secondary-container: '#89c4b1'
  tertiary: '#5fedb0'
  on-tertiary: '#003824'
  tertiary-container: '#3cd096'
  on-tertiary-container: '#005438'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#57febc'
  primary-fixed-dim: '#2de0a1'
  on-primary-fixed: '#002114'
  on-primary-fixed-variant: '#005237'
  secondary-fixed: '#b2efda'
  secondary-fixed-dim: '#97d3bf'
  on-secondary-fixed: '#002018'
  on-secondary-fixed-variant: '#0f5041'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#10141a'
  on-background: '#dfe2eb'
  surface-variant: '#31353c'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 30px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.015em
  title-md:
    fontFamily: Inter
    fontSize: 17px
    fontWeight: '600'
    lineHeight: 22px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-lg:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.01em
  meta-time:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: '500'
    lineHeight: 12px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system defines an ultra-crisp, dark-first mobile communication environment built around focus, speed, and tactile precision. Rejecting visual clutter and decorative excess, the aesthetic combines technical minimalism with high-performance slate surfaces and an electric teal pulse.

The emotional tone balances end-to-end security with fluid, effortless interaction:
- **Tone:** Focused, direct, cryptographic, modern.
- **Target Audience:** Digital natives, power users, and security-minded communicators seeking zero visual friction and instant response.
- **Visual Stance:** Precision dark UI utilizing fine-edged midnight charcoal layers (#0B0F15, #131A24) illuminated by vivid emerald signals (#00D294), creating high contrast legibility without eye fatigue.

## Colors

The color architecture is built specifically for OLED displays and low-light environments, avoiding pure blacks in favor of layered, deep midnight slates that retain dimensionality.

### Palette Overview
- **Canvas Base:** `#0B0F15` (Deep Midnight Slate) — the infinite background canvas.
- **Surfaces & Tiers:**
  - Surface Level 1: `#131A24` (Nav bars, list backgrounds, toolbars).
  - Surface Level 2 / Elevated: `#1C2533` (Modals, bottom sheets, search panels).
  - Surface Level 3 / Incoming Bubbles: `#1A2230`.
- **Stroke & Outlines:** `#283548` (Structural borders, splitters, unfocused inputs).
- **Brand Accent:**
  - Primary Accent: `#00D294` (Electric Emerald) — interactive anchors, send icons, unread badges, toggles.
  - Active / Pressed State: `#00BA82`.
  - Accent Muted Fill: `rgba(0, 210, 148, 0.12)` (Pills, active segment highlights).
  - Outgoing Bubble Base: `#0A4D3E` with micro-stroke `#0D6B57`.
- **Typography & Icons:**
  - Primary Content: `#F1F5F9` (95% contrast off-white).
  - Secondary / Supporting: `#94A3B8`.
  - Muted / Meta / Time: `#64748B`.
- **System States:**
  - Success: `#10B981`
  - Warning: `#F59E0B`
  - Critical / Error: `#EF4444`

## Typography

Typography is governed by strict utility and screen density requirements. `Inter` provides neutral shapes, open apertures, and tall x-heights for optimal legibility at micro-scales (e.g., chat timestamps, status indicators).

- **Headings:** Set tight with subtle negative letter-spacing to command presence without taking vertical real estate away from message streams.
- **Message Content:** `body-lg` (16px) is reserved for conversational text, ensuring effortless reading without zoom shifts.
- **Metadata & Timestamps:** `label-sm` (11px) and `meta-time` (10px) maintain complete legibility inside colored bubble containers while preserving secondary visual status.

## Layout & Spacing

The layout operates on a 4px sub-grid with a strict 8px base rhythm (`space-xs` = 4px, `space-sm` = 8px, `space-md` = 16px, `space-lg` = 24px, `space-xl` = 32px).

### Structural Rules
- **Safe Area Insets:** Top headers adapt dynamically to device notches and status bars; bottom navigation and input bars clear the home indicator bar with 8px additional internal padding.
- **Screen Padding:** Standard horizontal screen margin is `margin` (16px).
- **Message Stream Rhythm:**
  - Grouped messages from the same sender: 4px vertical gap.
  - Alternating sender transition: 12px vertical gap.
  - Date breaks and cryptographic state notices: 24px vertical margin.
- **Horizontal Message Constraints:** Message bubbles occupy a maximum of 78% of the viewport width, anchoring decisively to the left or right screen boundaries with 12px minimum side clearance.

## Elevation & Depth

This system avoids heavy, blurry drop shadows in favor of **tonal layering**, **micro-borders**, and **focused luminescent rings**.

1. **Layer 0 (Canvas):** `#0B0F15` flat background.
2. **Layer 1 (Recessed/Standard Surface):** `#131A24` bordered by `#283548` (0.5px or 1px hairline).
3. **Layer 2 (Elevated Sheets & Floating Badges):** `#1C2533` with a top-lit 1px border stroke (`#283548`) and a directional ambient cast: `0 8px 24px rgba(0, 0, 0, 0.45)`.
4. **Accent Glow:** Interactive focal points (such as unread counters or active audio recording waves) utilize a subtle local luminescence: `0 0 12px rgba(0, 210, 148, 0.35)`.
5. **Backdrop Filters:** Modals and translucent top headers use a high-density blur (`blur(20px)`) over an 85% alpha midnight background (`rgba(11, 15, 21, 0.85)`).

## Shapes

The design system maintains a balanced rounded posture (`roundedness: 2`, where base components use 8px / 0.5rem radius, scaling smoothly to distinct circular and pill shapes).

- **Standard Surfaces & Cards:** 8px to 12px corner rounding.
- **Input Fields:** `rounded-xl` (16px - 20px) to balance soft ergonomics with content structure.
- **Chat Bubbles:** Asymmetric rounding:
  - **Incoming Bubble:** 18px on top-left, top-right, bottom-right; 4px on bottom-left.
  - **Outgoing Bubble:** 18px on top-left, top-right, bottom-left; 4px on bottom-right.
- **Interactive Controls (Pills & FAB):** Fully rounded pills (`borderRadius: 9999px`) for buttons, search chips, and floating creation triggers.
- **Avatars:** Strictly circular (`borderRadius: 9999px`).

## Components

### Top App Bar
- Fixed height of 56px plus device safe area.
- Background: `#131A24` at 90% opacity with backdrop blur. Bottom border 1px `#283548`.
- Left: Back chevron (`#F1F5F9`) paired with contact avatar (36px) and active status indicator.
- Center/Left: Title (`title-md`, `#F1F5F9`) and presence subtitle (`label-sm`, `#00D294` when online, `#64748B` when offline).
- Right: Action icons (Call, Video, Overflow) with 40x40px touch targets, color `#94A3B8`.

### Bottom Navigation Bar
- Height: 60px plus safe area bottom inset.
- Background: `#131A24` with top border 1px `#283548`.
- Tabs: Chats, Calls, Status, Profile.
- Active state: Icon & label colored `#00D294`. Includes an unread badge (18px pill, background `#00D294`, text `#0B0F15`, `label-sm` bold).
- Inactive state: Icon & label colored `#64748B`.

### Message Bubbles
- **Incoming:**
  - Surface: `#1A2230`, Border: 1px `#243042`.
  - Text: `#F1F5F9`.
  - Timestamp: `#64748B` positioned at bottom right of text flow.
- **Outgoing:**
  - Surface: `#0A4D3E`, Border: 1px `#0D6B57`.
  - Text: `#F1F5F9`.
  - Timestamp: `rgba(241, 245, 249, 0.65)`.
  - Read Status Indicators: Double checkmarks placed next to timestamp. Single gray check (`#64748B`) for sent, double gray (`#94A3B8`) for delivered, double emerald check (`#00D294`) for read.

### Input Toolbar
- Docked directly above the keyboard. Background: `#131A24`, border-top: 1px `#283548`.
- Media/Attachment button: `#94A3B8` icon on left.
- Input Container: Fully rounded (`rounded-xl`), background `#1C2533`, border: 1px `#283548`. Focus border shifts to `#00D294`.
- Send Action: 40px circular button. When empty: microphone icon (`#94A3B8`). When populated: `#00D294` background with `#0B0F15` send paper plane icon.

### Floating Action Button (FAB)
- 56x56px circle positioned 16px above bottom navigation.
- Fill: `#00D294`, icon: `#0B0F15` (+ or pen icon).
- Elevation: `0 4px 16px rgba(0, 210, 148, 0.4)`.

### Avatars & Status Rings
- Sizes: Small (32px), Medium (48px), Large (64px).
- Status Indicator: 10px dot positioned bottom-right, `#00D294` fill with 2px stroke matching canvas background (`#0B0F15`).
- Unseen Status Stories: 2px segmented border ring offset by 2px from the avatar using `#00D294`.

### Buttons & Pills
- **Primary Pill:** Full rounded height 44px, background `#00D294`, label `#0B0F15` (`label-lg`). Pressed state `#00BA82`.
- **Secondary Pill:** Full rounded, background `rgba(0, 210, 148, 0.12)`, border 1px `rgba(0, 210, 148, 0.24)`, label `#00D294`.
- **Tertiary/Ghost:** Transparent background, label `#94A3B8`.