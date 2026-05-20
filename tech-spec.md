# galikDesign — Technical Specification

## Dependencies

No additional packages needed. The template already includes:
- `react`, `react-dom`, `react-router-dom`
- `gsap`
- `geist` (GeistMono font)
- `three` (available but not used for this build)
- `tailwindcss`
- `lucide-react`
- All shadcn/ui components

## Component Inventory

### Template Components (Reused)

| Component | Source | Reuse Plan |
|---|---|---|
| `AmberCascades` | `sections/AmberCascades.tsx` | **Unchanged** — Canvas-based amber digital rain + water physics. Perfect as hero background. |
| `Navigation` | `sections/Navigation.tsx` | **Unchanged** — Reads from `config.ts`. Fixed nav with scroll blur. |
| `Hero` | `sections/Hero.tsx` | **Restyle** — Keep layout structure (title + subtitles + CTA over AmberCascades). Update typography sizes and colors per design.md. |
| `LiquidGlassButton` | `components/LiquidGlassButton.tsx` | **Unchanged** — Used for hero CTA. |
| `Footer` | `sections/Footer.tsx` | **Restyle** — Update layout for galikDesign contact info (GitHub, Telegram links). |

### New / Rewritten Sections

| Component | Description |
|---|---|
| `Portfolio` | Replaces `Curriculum`. Three stacked project cards, each with a 16:9 iframe preview of live sites (Vse-Travel, Fern & Lotus, TigerGym). Hover shows acid-green overlay with tech stack. |
| `Services` | Replaces `CinematicVision`. Two-column pricing cards (Landing Page vs Multi-page). No video. Clean dark cards with neon accent borders. |
| `Process` | Replaces `AlumniArchives`. Horizontal 5-step process timeline (Briefing → Prototype → Design → Development → Launch). Scroll-triggered entrance animations. |

### Removed Components

| Component | Reason |
|---|---|
| `CapabilityDetail.tsx` | No sub-pages needed. Single-page portfolio. |
| `CinematicVision.tsx` | Replaced by `Services`. |
| `AlumniArchives.tsx` | Replaced by `Process`. |
| `Curriculum.tsx` | Replaced by `Portfolio`. |

## Animation Implementation

| Animation | Library | Approach | Complexity |
|---|---|---|---|
| Amber Digital Rain (Canvas) | Native Canvas 2D | **Template-provided**. Keep `initAmberCascades` entirely. Falling math symbols with water ripple physics. | 🔒 **Inherited** |
| Liquid Glass Button | SVG feDisplacementMap | **Template-provided**. Procedural displacement map generation. | 🔒 **Inherited** |
| Nav scroll blur | CSS + React state | **Template-provided**. `backdrop-filter: blur()` toggled on scroll. | 🔒 **Inherited** |
| Section fade-in | GSAP + IntersectionObserver | **Template pattern**. Staggered fade-up on scroll for each section. | Low |
| Portfolio card hover | CSS transitions | Acid-green overlay slides in, iframe scales slightly. Pure CSS. | Low |
| Process step entrance | GSAP ScrollTrigger | Pin the section, stagger in 5 steps with connecting line animation. | Medium |
| Portfolio iframe lazy-load | Native `loading="lazy"` + IntersectionObserver | Load iframe src only when card enters viewport. Improves performance. | Low |

## State & Logic Plan

- **No global state** needed. Single-page static site.
- **Nav scroll detection**: Template already handles via `useState` + scroll listener.
- **Portfolio iframe lazy loading**: Each card uses an `IntersectionObserver` to set `src` only when visible. Prevents all 3 sites from loading simultaneously.
- **No routing**: Remove `react-router-dom` routes. Keep `BrowserRouter` wrapper for compatibility but render only `HomePage`.

## Key Technical Decisions

1. **Keep AmberCascades over WebGL shader**: The template's Canvas 2D amber rain effect is already visually stunning, performant, and matches the "confident/brutalist" aesthetic perfectly. No need to replace with the more complex WebGL fluid shader from design.md.

2. **Iframe loading strategy**: Use `IntersectionObserver` to defer iframe src assignment. Each of the 3 project sites is a full external page — loading all at once would tank performance. Only load when the card scrolls within 200px of the viewport.

3. **No sub-pages**: The original template has capability detail pages. For this portfolio, we stay strictly single-page. Remove the `/capability/:slug` route and the `CapabilityDetail` component entirely.

4. **Process section animation**: Use GSAP's `ScrollTrigger` to create a horizontal-progress feel. A connecting line fills from left to right as the user scrolls, with each step node lighting up in sequence.

5. **Typography**: Template uses GeistMono for nav/labels, EB Garamond for headings, Inter for body. Update heading font to Inter (per user's brutalist preference) while keeping GeistMono for monospace accent text.
