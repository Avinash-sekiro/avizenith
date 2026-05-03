# design.md — Ascend Marketing (ascendmarketing.xyz)

> A complete design breakdown of the Ascend Marketing website covering layout, visual identity, parallax effects, navbar behavior, and scroll animations.

---

## 1. Overview

**Brand:** Ascend.  
**Category:** Web3 / Crypto Marketing Agency  
**Tagline:** *Powering the next generation of web3 brands.*  
**Tech Stack (Inferred):** Next.js / React, GSAP (ScrollTrigger), Tailwind CSS or custom CSS, Framer Motion (possibly)  
**Contact:** contact@ascendmarketing.xyz

---

## 2. Visual Identity & Design Language

### Color Palette

| Role             | Description                          |
|------------------|--------------------------------------|
| Background       | Deep black / near-black (`#0a0a0a`)  |
| Primary Text     | Pure white (`#ffffff`)               |
| Accent           | Muted white / light gray             |
| CTA Button       | White or neon-accent fill            |
| Borders/Dividers | Subtle low-opacity white lines       |

### Typography

- **Brand Name / Hero Title:** Large serif or bold modern sans-serif (display weight)
- **Section Headings (H2):** Medium-weight, large size, line-height relaxed
- **Body / Paragraph:** Small, light-weight, high letter-spacing for elegance
- **Labels (e.g., `OUR AGENCY`, `CLIENTS`):** Uppercase small caps, tracked out — `letter-spacing: 0.2em`

### Design Principles

- **Minimalism** — Very low element count per viewport; whitespace dominates
- **Dark luxury** aesthetic — common in Web3/crypto agencies
- **High contrast** — White text on black background
- **Typographic hierarchy** as the main design element
- **Section-based scrolling** — Each section is full or near-full viewport height

---

## 3. Page Layout & Sections

```
┌──────────────────────────────────┐
│         NAVBAR (Fixed)           │
├──────────────────────────────────┤
│                                  │
│     HERO SECTION (100vh)         │
│   "Ascend."  / Scroll down ↓     │
│   Tagline + CTA Buttons          │
│                                  │
├──────────────────────────────────┤
│                                  │
│     ABOUT / AGENCY SECTION       │
│   "OUR AGENCY" label             │
│   Long H2 paragraph copy         │
│                                  │
├──────────────────────────────────┤
│                                  │
│     CLIENTS SECTION              │
│   "CLIENTS" label                │
│   "Trusted by Leading Innovators"│
│   Partner logos / names          │
│                                  │
├──────────────────────────────────┤
│                                  │
│     CTA SECTION                  │
│   "Ready to ascend your project?"│
│   "Get in Touch" button          │
│                                  │
├──────────────────────────────────┤
│         FOOTER                   │
│   Ascend. | Nav links | © 2026   │
└──────────────────────────────────┘
```

---

## 4. Navbar Design

### Structure

```html
<nav>
  <div class="brand">Ascend.</div>
  <ul class="nav-links">
    <li><a href="#about">About</a></li>
    <li><a href="#clients">Clients</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <a class="cta-btn" href="#contact">Get in Touch</a>
</nav>
```

### Behavior

| State              | Effect                                                       |
|--------------------|--------------------------------------------------------------|
| **Initial**        | Transparent background, white text, positioned at top        |
| **On Scroll Down** | Background becomes semi-transparent black / frosted blur     |
| **Scroll Trigger** | Usually activates after ~80–100px of scroll                  |
| **Active Link**    | Subtle underline or opacity shift on current section link    |
| **CTA Button**     | Bordered white pill button — hover inverts to white fill     |
| **Mobile**         | Hamburger menu (hidden on desktop)                           |

### CSS Pattern (Sticky Scroll Behavior)

```css
nav {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  padding: 1.5rem 4rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background 0.4s ease, backdrop-filter 0.4s ease;
}

nav.scrolled {
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
```

### JavaScript (Scroll Detection)

```js
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 80) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});
```

---

## 5. Parallax Effect

The **parallax effect** creates a sense of depth by moving different page layers at different scroll speeds.

### Types Used on Ascend

#### 5.1 Hero Text Parallax
The main hero headline `"Ascend."` and tagline move **slower than the scroll speed**, creating a floating effect.

```js
// GSAP ScrollTrigger — Hero Parallax
gsap.to(".hero-title", {
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true
  },
  y: 150,       // moves down 150px at scroll speed fraction
  opacity: 0    // fades out as user scrolls past
});
```

#### 5.2 Background Layer Parallax
A background element (gradient, noise texture, or abstract shape) moves at a **different rate** than the foreground content.

```css
.hero-bg {
  position: absolute;
  inset: 0;
  background-attachment: fixed;   /* CSS parallax method */
  background-size: cover;
  background-position: center;
  will-change: transform;
}
```

#### 5.3 Section Reveal Parallax
Content in each section fades in and rises from below when entering the viewport — a subtle **translateY + opacity** pattern:

```js
// GSAP ScrollTrigger — Section content reveal
gsap.from(".section-content", {
  scrollTrigger: {
    trigger: ".section-content",
    start: "top 85%",
    toggleActions: "play none none none"
  },
  y: 60,
  opacity: 0,
  duration: 1,
  ease: "power3.out"
});
```

#### 5.4 Speed Breakdown

| Layer              | Scroll Speed | Effect                          |
|--------------------|--------------|---------------------------------|
| Background texture | 0.2× scroll  | Moves slowest — creates depth   |
| Hero text          | 0.5× scroll  | Medium drift                    |
| Body content       | 1× scroll    | Normal scroll speed             |
| Foreground accent  | 1.2× scroll  | Moves slightly faster           |

---

## 6. Scroll Effects

### 6.1 Scroll-Down Indicator

The `"/ Scroll down"` text in the hero is animated:

```css
.scroll-hint {
  position: absolute;
  bottom: 2rem;
  writing-mode: vertical-rl;    /* Rotated text */
  animation: bounce 2s infinite ease-in-out;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(8px); }
}
```

### 6.2 Fade-In on Scroll (Intersection Observer)

For sections that don't use GSAP, a simple Intersection Observer approach is used:

```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
```

```css
.animate-on-scroll {
  opacity: 0;
  transform: translateY(40px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.animate-on-scroll.visible {
  opacity: 1;
  transform: translateY(0);
}
```

### 6.3 Smooth Scroll (Page-level)

```css
html {
  scroll-behavior: smooth;
}
```
Or using Lenis / locomotive-scroll for buttery smooth momentum scrolling:

```js
import Lenis from '@studio-freight/lenis';

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);
```

### 6.4 Scroll-Based Text Reveal (Stagger)

The section headings likely use GSAP's `SplitText` or a custom character-by-character stagger:

```js
gsap.from(".section-heading .char", {
  scrollTrigger: {
    trigger: ".section-heading",
    start: "top 80%"
  },
  y: 100,
  opacity: 0,
  stagger: 0.03,
  duration: 0.8,
  ease: "power4.out"
});
```

---

## 7. CTA Buttons

### "Get in Touch" Button

```css
.cta-btn {
  display: inline-block;
  padding: 0.75rem 2rem;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 999px;           /* pill shape */
  color: #fff;
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  transition: background 0.3s ease, color 0.3s ease;
}

.cta-btn:hover {
  background: #ffffff;
  color: #000000;
}
```

---

## 8. Footer Design

```
Ascend.

Discover   About   Clients

© 2026 Ascend Marketing. All rights reserved.
contact@ascendmarketing.xyz
```

- **Brand name** left or centered, large
- **Navigation links** repeated for convenience
- **Copyright line** small, low opacity
- Simple, no-clutter — consistent with overall minimal aesthetic

---

## 9. Recommended Libraries to Replicate

| Library              | Purpose                              | CDN / Package                        |
|----------------------|--------------------------------------|--------------------------------------|
| GSAP + ScrollTrigger | Parallax & scroll animations         | `gsap` + `ScrollTrigger`             |
| Lenis                | Smooth momentum scroll               | `@studio-freight/lenis`              |
| Framer Motion        | React-based entrance animations      | `framer-motion`                      |
| Tailwind CSS         | Utility-first styling                | `tailwindcss`                        |
| Next.js              | React framework (likely used)        | `next`                               |

---

## 10. Responsive Behavior

| Breakpoint   | Behavior                                               |
|--------------|--------------------------------------------------------|
| Desktop      | Full layout, side-by-side nav items, large headings    |
| Tablet       | Slightly reduced font sizes, condensed padding         |
| Mobile       | Hamburger nav, single-column stacked layout, no parallax (disabled for perf) |

```css
@media (max-width: 768px) {
  .parallax-layer {
    background-attachment: scroll; /* Disable parallax on mobile */
  }
  nav .nav-links {
    display: none; /* Replaced by hamburger */
  }
}
```

---

*Generated from design analysis of https://ascendmarketing.xyz — April 2026*
