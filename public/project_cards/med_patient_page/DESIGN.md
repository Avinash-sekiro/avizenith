# Design System Strategy: The Precision Architect

## 1. Overview & Creative North Star
In the high-stakes world of Indian healthcare automation, "clean" is not enough. This design system is built on the Creative North Star of **"The Precision Architect."** 

Standard medical software is often a cluttered mess of grids and borders. This system rejects that chaos. We move beyond the "template" look by treating data as a structured editorial layout. We use high-density information architecture—crucial for hospital admins and phlebotomists—but we wrap it in a sophisticated, layered atmosphere. By utilizing **tonal depth** instead of structural lines, we create a UI that feels like a premium instrument: authoritative, calm, and impeccably organized.

## 2. Colors & Surface Philosophy
We utilize a sophisticated palette that balances the authority of `primary` (#00288e) with a high-performance neutral scale.

### The "No-Line" Rule
To achieve a high-end, bespoke feel, **1px solid borders are prohibited for sectioning.** Boundaries must be defined through background shifts.
- Use `surface-container-low` (#f3f4f6) for the main workspace background.
- Place a `surface-container-lowest` (#ffffff) card on top of it to define an area.
- This creates a soft, architectural break that feels more "custom-built" than a standard bordered box.

### Surface Hierarchy & Nesting
Think of the UI as physical layers of fine paper. 
- **Layer 0 (Background):** `surface` (#f8f9fb).
- **Layer 1 (Layout Sections):** `surface-container-low` (#f3f4f6).
- **Layer 2 (Primary Cards):** `surface-container-lowest` (#ffffff).
- **Layer 3 (Floating Overlays/Modals):** Glassmorphism using `surface-container-lowest` at 80% opacity with a `backdrop-blur-md` (12px).

### Signature Textures
Avoid flat, "dead" buttons. For Primary CTAs, use a subtle vertical gradient:
- **From:** `primary_container` (#1e40af) 
- **To:** `primary` (#00288e)
This provides a "soul" to the action items, making them feel tactile and responsive.

## 3. Typography: Editorial Clarity
We use **Inter** for its mathematical precision in UI and **Noto Sans** for regional script support (Hindi/Kannada), ensuring no "layout shifts" when switching languages.

- **Display & Headlines:** Use `display-md` (2.75rem) with tight letter-spacing (-0.02em) for dashboard hero numbers (e.g., Daily Lab Revenue). This creates an "Editorial Dashboard" feel.
- **The Numbers Rule:** For Indian currency (₹) and counts (Lakhs/Crores), use `font-medium` Inter. The tabular-nums feature must be enabled to ensure numbers align perfectly in lists.
- **Labels:** Use `label-md` (0.75rem) in `on-surface-variant` (#444653) for captions. This high-contrast pairing ensures "The Precision Architect" look—bold data, quiet labels.

## 4. Elevation & Depth
In this design system, shadows are a whisper, not a shout.

- **Tonal Layering:** 90% of your hierarchy should come from stacking `surface-container` tiers. 
- **Ambient Shadows:** For floating elements (e.g., a patient profile preview), use a "Ghost Shadow":
  - `shadow-color`: `on-surface` (#191c1e) at 4% opacity.
  - `blur`: 24px.
  - `spread`: -4px.
  - This mimics soft hospital lighting rather than a digital drop-shadow.
- **The Ghost Border Fallback:** If a container lacks contrast (e.g., a white card on a white background), use a "Ghost Border": `outline-variant` (#c4c5d5) at **15% opacity**. Never 100%.

## 5. Components & High-Density UI

### Input Fields
- **Radius:** `md` (0.375rem / 6px).
- **Style:** Use `surface-container-highest` (#e1e2e4) for the background with a `primary` (#00288e) 2px bottom-stroke on focus. This keeps the high-density dashboard feeling grounded.

### Buttons
- **Primary:** Gradient-filled, `lg` radius (0.5rem / 8px).
- **Secondary:** `surface-container-high` (#e7e8ea) background, no border.
- **Ghost Action:** `on-surface` text with a 0% background that shifts to `surface-container-low` on hover.

### Cards & High-Density Lists
- **Forbid Dividers:** Do not use `<hr>` or border-bottom to separate lab results or patient lists.
- **The Spacer Rule:** Use `spacing-3` (0.6rem) or `spacing-4` (0.9rem) of vertical whitespace combined with alternating `surface` and `surface-container-low` backgrounds for "Zebra" stripes that don't feel like a spreadsheet.

### India-Specific Components
- **The Lakhs/Crores Formatter:** Use `title-md` for the integer and `label-sm` for the "Lakh" or "Cr" suffix. 
- **IST Time Stamp:** Always display in 12-hour format (e.g., 02:30 PM IST) using `body-sm` to ensure phlebotomists can read collection times at a glance on mobile PWAs.

## 6. Do’s and Don'ts

### Do
- **Do** prioritize Inter's "tabular nums" for lab values and pricing.
- **Do** use `tertiary_fixed` (#6ffbbe) for "Success/Stable" states to provide a more sophisticated green than the standard "Success" hex.
- **Do** use `spacing-20` (4.5rem) as a minimum margin for desktop dashboard sidebars to allow the data to "breathe" despite high density.

### Don't
- **Don't** use black (#000000). Use `on-surface` (#191c1e) for all text to maintain the clinical, premium feel.
- **Don't** use the `lg` (8px) radius on inputs. Inputs must remain `md` (6px) to distinguish them from Cards (`lg`).
- **Don't** use standard 1px borders. If you find yourself reaching for a border, try a `surface-container` shift instead.