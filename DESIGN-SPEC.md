# Bembex Lab – Design Spec (from screenshot)

## 1. Navbar

| Property | Spec |
|----------|------|
| **Background** | Solid black `#0a0a0a` (not pure `#000` – slight warmth). No gradient. |
| **Border** | No full glowing orange outline. Optional: very subtle bottom edge `1px solid rgba(255,255,255,0.06)` or none. |
| **Menu item spacing** | `gap: 2rem` (32px) between links. |
| **Active state (Home)** | Orange underline: `height: 2px`, `border-radius: 2px`, color `var(--accent)`. Glow: `box-shadow: 0 0 14px var(--accent-glow)`. Slight text highlight: `text-shadow: 0 0 20px rgba(249,115,22,0.25)`. |
| **Inactive links** | `color: rgba(255,255,255,0.88)`, hover `color: #ffffff`. |
| **Book a call button** | `border-radius: 9999px` (pill). Border: `2px solid var(--accent)`. Background: `#0a0a0a` or `rgba(20,20,20,0.9)`. Text white. Glow: `box-shadow: 0 0 20px var(--accent-glow)`. Hover: background `rgba(249,115,22,0.12)`, border glow stronger, `transition: all 0.25s ease`. |

---

## 2. Hero Section

| Property | Spec |
|----------|------|
| **Background** | Video (when provided) or animated gradient. Base: very dark black with dark red tone. |
| **Background colors** | Base: `#050505` to `#0d0505`. Gradient: radial, center soft orange-red glow, fading to black. |
| **Gradient (no video)** | `radial-gradient(ellipse 90% 60% at 50% 45%, rgba(180,50,30,0.12) 0%, rgba(249,115,22,0.06) 30%, transparent 60%)` + base `#050508`. |
| **Glow particles** | Subtle orange-red bokeh: small circles, `rgba(249,115,22,0.15)` to `rgba(220,80,40,0.2)`, blurred, scattered. Can be CSS pseudo-elements or small divs with `filter: blur()`. |

---

## 3. Arc / Curve

| Property | Spec |
|----------|------|
| **Shape** | Large semi-circle (arc) behind the main heading, curved upward. |
| **Stroke color** | Orange–red gradient: `#f97316` (orange) to `#ea580c` / `#c2410c` (deeper orange-red). Can be single orange with red glow. |
| **Thickness** | Visual stroke ~2–3px. In 3D/R3F: render 2 layers (glow + core) for thickness. |
| **Glow** | Strong: `box-shadow` equivalent in 3D = wider, softer line with opacity; color `rgba(249,115,22,0.5)` to `rgba(234,88,12,0.4)`. Brighter points along the path (hot spots). |
| **Implementation** | SVG or CSS border-arc or Three.js (current). For SVG: `stroke: url(#arcGradient)`, `stroke-width: 2`, `filter: drop-shadow(0 0 12px var(--accent-glow))`. |

---

## 4. Gradient & Glow Values

| Use | Value |
|-----|--------|
| **Primary brand** | `#f97316` (orange). |
| **Accent glow** | `rgba(249, 115, 22, 0.55)` and `rgba(234, 88, 12, 0.45)`. |
| **Background gradient** | Radial: center `rgba(180,50,30,0.1)` → `rgba(249,115,22,0.06)` → `transparent`; base `#050508`. |
| **Button glow** | `0 0 20px rgba(249,115,22,0.4)`. Hover: `0 0 28px rgba(249,115,22,0.5)`. |
| **Arc glow** | `0 0 24px rgba(249,115,22,0.5)`, hot spots `rgba(255,140,66,0.8)`. |

---

## 5. Typography

| Element | Spec |
|---------|------|
| **Main heading "Bembex Lab"** | Font-weight: 700 (bold). Size: clamp(2.5rem, 5vw, 3.75rem). Color: pure white `#ffffff`. Letter-spacing: -0.02em. Line-height: 1.1. |
| **Sub-heading lines** | Font-weight: 600. Size: clamp(1.25rem, 2.5vw, 1.875rem). Color: off-white `rgba(255,255,255,0.96)`. Line-height: 1.25. Spacing between lines: 0.25rem. |
| **Body/description** | Font-weight: 400. Size: 0.9375rem–1rem. Color: off-white `rgba(255,255,255,0.82)`. Line-height: 1.6. |

---

## Extracted Tokens

```css
/* Primary brand */
--brand: #f97316;
--brand-dark: #ea580c;
--brand-red: #c2410c;

/* Accent glow */
--accent: #f97316;
--accent-glow: rgba(249, 115, 22, 0.55);
--accent-glow-strong: rgba(249, 115, 22, 0.45);

/* Background */
--bg-base: #050508;
--bg-nav: #0a0a0a;
--gradient-hero: radial-gradient(ellipse 90% 60% at 50% 45%, rgba(180,50,30,0.12) 0%, rgba(249,115,22,0.06) 30%, transparent 60%);

/* Button hover */
--btn-hover-bg: rgba(249, 115, 22, 0.12);
--btn-glow: 0 0 20px rgba(249, 115, 22, 0.4);
--btn-glow-hover: 0 0 28px rgba(249, 115, 22, 0.5);
--transition-btn: all 0.25s ease;
```

---

## Button Hover Transition

- `transition: color 0.2s ease, background-color 0.25s ease, box-shadow 0.25s ease, border-color 0.2s ease`
- Hover: background → `var(--btn-hover-bg)`, box-shadow → `var(--btn-glow-hover)`.
