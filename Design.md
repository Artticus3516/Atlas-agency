# Atlas Solutions - Frontend Design Specification

This document details the branding, layout, spacing, and styling tokens for Atlas Solutions.

---

## 1. Branding & Color System

To achieve a **clean, professional corporate tech** aesthetic, the palette is based on cool greys, slate/charcoal backgrounds, and bright cobalt blue accent highlights.

| Token | Hex/Value | CSS Variable / Tailwind | Usage |
|---|---|---|---|
| **Primary Background** | `#0b0f19` | `--color-bg-primary` / `bg-[#0b0f19]` | Deep navy-slate main backdrop |
| **Secondary Background** | `#161d2f` | `--color-bg-secondary` / `bg-[#161d2f]` | Card and secondary panel backdrop |
| **Primary Accent** | `#2563eb` | `--color-accent` / `text-blue-600` | Cobalt blue CTAs, links, and borders |
| **Accent Hover** | `#1d4ed8` | `--color-accent-hover` / `hover:bg-blue-700` | Active state hover overlays |
| **Text Primary** | `#f8fafc` | `--color-text-primary` / `text-slate-50` | Headers and high-readability text |
| **Text Secondary** | `#94a3b8` | `--color-text-secondary` / `text-slate-400` | Sub-labels, body copy, and secondary info |
| **Border Primary** | `#334155` | `--color-border-primary` / `border-slate-700` | Structured grid divider borders |

---

## 2. Typography

- **Primary Font Family**: `Inter` or `Outfit` (imported via `next/font/google`).
- **Headings Hierarchies**:
  - `h1`: `text-4xl md:text-5xl font-extrabold tracking-tight text-slate-50`
  - `h2`: `text-2xl md:text-3xl font-bold tracking-tight text-slate-100`
  - `h3`: `text-xl font-semibold text-slate-200`
  - `body`: `text-base text-slate-400 leading-relaxed`

---

## 3. Spacing & Structure

- **Section Spacing**: Generous vertical pads using `py-16 md:py-24`.
- **Layout Max Width**: Centered main container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`.
- **Card Designs**:
  - Bordered container with secondary background: `bg-[#161d2f] border border-slate-800 rounded-lg p-6`.
  - Hover states: Subtle scaling and border highlight transition: `transition-all duration-300 hover:border-blue-600 hover:-translate-y-1`.

---

## 4. UI Layout Component Spec

### Navbar
- Sticky, translucent glassmorphism backdrop (`backdrop-blur-md bg-[#0b0f19]/80`).
- Strict horizontal padding alignment with the rest of the page.
- Simple, professional bold typography logo: **ATLAS**`SOLUTIONS`.

### Hero Section
- Clean vertical flow.
- A glowing radiant background gradient (`bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 via-slate-900/0 to-slate-900/0`).
- Prominent call-to-actions (CTAs) with smooth transition effects.

### Services Grid & Case Studies Tab-filter
- Multi-column grids (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8`).
- Clean visual hierarchy ensuring metrics stand out using large text size (`text-4xl md:text-5xl font-bold text-blue-500`).

### Consultation Contact Form
- Form fields with a cool slate outline and transition styling.
- Responsive grid arrangement.
