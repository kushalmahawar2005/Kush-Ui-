# KUSH UI — CURSOR MASTER BUILD PROMPT

> Paste this entire prompt to Cursor. This is a complete implementation blueprint for a premium React component library called **Kush UI**. Execute everything below with zero shortcuts.

---

## PROJECT CONTEXT

You are building **Kush UI** — a dark-first, premium open-source React component library. Think: Framer meets Linear meets a high-end editorial magazine. Every component should feel like it was designed by a senior product designer at a top-tier studio. No generic UI kit aesthetics. No cookie-cutter shadows. No boring hover states.

**Stack:**
- React 18 + TypeScript (strict mode)
- Tailwind CSS v4 (native CSS variables, no config file)
- Framer Motion v11 (primary animation)
- GSAP v3 + ScrollTrigger (for scroll-linked & advanced animations)
- Radix UI primitives (accessibility base)
- Lenis (smooth scroll)
- Turborepo monorepo + pnpm workspaces
- Next.js 15 (docs site)
- Vite (core package build)
- Changesets (versioning)

**Design Tokens (do NOT deviate):**
```css
--kush-bg: #080808;
--kush-surface: #111111;
--kush-surface-2: #1a1a1a;
--kush-border: #222222;
--kush-border-subtle: #181818;
--kush-primary: #ffffff;
--kush-accent: #7c6aff;
--kush-accent-glow: rgba(124, 106, 255, 0.15);
--kush-muted: #666666;
--kush-muted-2: #444444;
--kush-success: #22c55e;
--kush-warning: #f59e0b;
--kush-danger: #ef4444;

--kush-radius-sm: 6px;
--kush-radius-md: 12px;
--kush-radius-lg: 20px;
--kush-radius-xl: 32px;

--kush-font-display: 'Syne', sans-serif;
--kush-font-body: 'DM Sans', sans-serif;
--kush-font-mono: 'JetBrains Mono', monospace;
```

---

## MONOREPO STRUCTURE

```
kush-ui/
├── packages/
│   ├── core/                    → @kush-ui/core (all components)
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── primitives/  → Button, Card, Badge, Avatar, Input, etc.
│   │   │   │   ├── signature/   → SpotlightCard, MagneticButton, etc.
│   │   │   │   ├── motion/      → KineticText, SplitReveal, CountUp, etc.
│   │   │   │   ├── layout/      → BentoGrid, Dock, Navbar, etc.
│   │   │   │   └── effects/     → GrainOverlay, AuroraBorder, OrbitalGlow
│   │   │   ├── hooks/
│   │   │   ├── utils/
│   │   │   └── index.ts
│   │   ├── package.json
│   │   └── vite.config.ts
│   └── templates/
│       ├── agency/
│       ├── portfolio/
│       └── dashboard/
├── apps/
│   └── docs/                    → Next.js 15 docs + playground
├── turbo.json
├── pnpm-workspace.yaml
└── package.json
```

---

## PHASE 1: CORE INFRASTRUCTURE

### 1.1 Turborepo + pnpm Setup
- `turbo.json` with pipelines: `build`, `dev`, `lint`, `typecheck`
- `pnpm-workspace.yaml` linking `packages/*` and `apps/*`
- Root `package.json` with scripts: `pnpm dev`, `pnpm build`, `pnpm changeset`

### 1.2 `@kush-ui/core` Package
- Vite library mode build → ESM + CJS dual output
- TypeScript declarations via `vite-plugin-dts`
- Peer deps: `react`, `react-dom`, `framer-motion`
- All tokens exported as JS object: `import { tokens } from '@kush-ui/core'`

### 1.3 Global Providers
```tsx
// <KushProvider /> — wrap app with this
// Sets up:
// - Lenis smooth scroll
// - Custom magnetic cursor
// - Global grain overlay
// - Theme (dark by default)
// - Toast context
```

---

## PHASE 2: PRIMITIVE COMPONENTS

Build each with: TypeScript props, Radix base where applicable, Framer Motion animations, full variant support via `cva` (class-variance-authority).

### Button
Variants: `solid`, `ghost`, `outline`, `glow`, `magnetic`
- `glow` variant: animated `box-shadow` pulse on `--kush-accent`
- `magnetic` variant: uses `useMagnetic` hook (mouse attraction physics)
- All: spring scale on tap `{ scale: 0.96, transition: { type: 'spring', stiffness: 500 } }`

### Card
Variants: `default`, `glass`, `spotlight`, `bordered`
- `glass`: `backdrop-filter: blur(20px)`, `background: rgba(17,17,17,0.7)`
- `spotlight`: radial gradient follows mouse cursor within card bounds
- `bordered`: animated gradient border on hover

### Badge
Variants: `default`, `accent`, `success`, `warning`, `danger`, `outline`
- Subtle shimmer animation on `accent` variant

### Avatar
- Image with fallback initials
- Online indicator with animated pulse
- Stack variant for groups

### Input / Textarea
- Floating label animation (label moves up on focus/filled)
- Focus ring: `--kush-accent` glow
- Error state with shake animation
- Character count for Textarea

### Select / Dropdown
- Built on Radix `Select`
- Custom styled trigger + portal dropdown
- Smooth open/close with `AnimatePresence`

### Switch / Checkbox
- Radix base
- Spring physics on toggle
- Checkbox: custom checkmark SVG draws on check

### Modal / Sheet
- Radix `Dialog` base
- Modal: scale + fade entrance `{ scale: 0.95 → 1, opacity: 0 → 1 }`
- Sheet: slides from right/left/bottom
- Backdrop blur overlay

### Tabs
- Animated indicator that slides between tabs (layout animation)
- Variants: `underline`, `pill`, `bordered`

### Tooltip
- Radix `Tooltip`
- Smooth fade + slight translate entrance
- Arrow pointer

### Toast
- Custom provider + `useToast()` hook
- Positions: top-right (default), bottom-center
- Variants: `default`, `success`, `error`, `warning`
- Stacked with exit animations

### Accordion
- Radix `Accordion`
- Smooth height animation with spring

### Skeleton
- Shimmer animation across `--kush-surface-2`
- Variants matching all major components

### Progress
- Smooth animated fill
- Indeterminate loading variant

### Separator
- Horizontal + vertical
- Optional label in center

### Kbd
- Keyboard key display component
- Slight 3D pressed effect on click

### Navbar
- Variants: `floating` (glassmorphic, detached), `docked` (full width)
- Scroll-aware: changes opacity/blur on scroll
- Mobile: animated hamburger → slide-in drawer

---

## PHASE 3: SIGNATURE COMPONENTS

These are the components that make Kush UI unforgettable. No other library has these.

### SpotlightCard
```tsx
// Mouse-tracking radial gradient that follows cursor within card
// Creates a "flashlight" / spotlight effect on the card surface
// Props: spotlightColor, spotlightSize, children
```

### AuroraBorder
```tsx
// Animated conic-gradient border that rotates continuously
// Gives a holographic/aurora borealis effect around any element
// Props: borderWidth, speed, colors[], children
```

### MagneticButton
```tsx
// Button that physically attracts to the cursor when nearby
// Uses mousemove distance calculation + GSAP quickSetter
// Returns to origin with spring physics on mouseleave
// Props: strength, radius, children
```

### HolographicCard
```tsx
// 3D card tilt with CSS perspective on mouse move
// Rainbow foil gradient overlay that shifts with tilt angle
// Specular highlight follows cursor
// Props: foilIntensity, tiltMax, children
```

### ShimmerText
```tsx
// Text with animated shimmer/shine passing through it
// Like a light reflection sweeping across text
// Props: children, shimmerColor, duration, className
```

### KineticText
```tsx
// Splits text into individual characters
// Each letter animates independently on mount/scroll trigger
// Variants: 'wave', 'stagger', 'scramble', 'typewriter', 'split-reveal'
// Props: text, variant, trigger ('mount' | 'scroll' | 'hover'), staggerDelay
```

### RevealText
```tsx
// Text reveal with a sliding mask (the premium cinema effect)
// Mask slides away revealing text underneath
// Direction: 'up', 'down', 'left', 'right'
// GSAP ScrollTrigger for scroll-linked variant
```

### SplitReveal
```tsx
// Element splits in half (top/bottom or left/right)
// Two halves slide apart revealing content behind
// Works on images, cards, any element
// Props: direction, duration, children
```

### Marquee
```tsx
// Infinite scrolling marquee
// Props: speed, direction, pauseOnHover, gap, children
// Items clone seamlessly
```

### BentoGrid
```tsx
// CSS Grid-based bento box layout system
// Props: cols (2-6), gap, items[{ span, rowSpan, children }]
// Responsive collapse to single column
// Each cell: SpotlightCard behavior
```

### OrbitalGlow
```tsx
// Glowing orb that orbits around an element
// SVG circle path animation
// Props: size, color, speed, radius, children
```

### Dock
```tsx
// macOS dock-style icon row
// Magnification effect on hover (neighboring icons scale up too)
// Spring physics for smooth magnification
// Props: items[{ icon, label, onClick }], magnification
```

### GrainOverlay
```tsx
// SVG feTurbulence noise overlay
// Animated (noise pattern shifts over time)
// Adds premium film grain texture to any container
// Props: opacity, animated, blendMode
```

### CountUp
```tsx
// Animated number counter
// Eases from 0 to target number
// Scroll-triggered via IntersectionObserver
// Supports: prefix, suffix, decimals, duration
// Props: to, from, duration, prefix, suffix, decimals
```

### NoiseMesh (Advanced)
```tsx
// WebGL canvas background with animated simplex noise
// Color interpolation between 2-4 colors
// Responds to mouse position (subtle warp)
// Fallback: CSS gradient for no-WebGL
// Props: colors[], speed, mouseInfluence, className
```

### LiquidButton (Advanced)
```tsx
// SVG filter feMorphology creates liquid/blob distortion on hover
// The button outline morphs and gurgles like liquid
// Props: children, liquidIntensity, color
```

---

## PHASE 4: HOOKS

```ts
useMagnetic(ref, { strength, radius })
// Returns { x, y } motion values for magnetic attraction

useMousePosition()
// Global mouse position as { x, y } motion values

useSmoothScroll()
// Returns Lenis instance for programmatic scroll

useScrollProgress(ref?)
// Returns scroll progress 0-1 for element or page

useInView(ref, { threshold, once })
// IntersectionObserver hook

useCountUp({ to, from, duration, trigger })
// Animated counter hook

useMediaQuery(query)
// Reactive media query hook

useLocalStorage<T>(key, initialValue)
// Type-safe localStorage hook

useMounted()
// Returns true after hydration (SSR safe)
```

---

## PHASE 5: ANIMATION UTILITIES

```ts
// src/utils/animations.ts

export const springPresets = {
  gentle: { type: 'spring', stiffness: 120, damping: 14 },
  snappy: { type: 'spring', stiffness: 400, damping: 30 },
  bouncy: { type: 'spring', stiffness: 600, damping: 15 },
  slow:   { type: 'spring', stiffness: 80,  damping: 20 },
}

export const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -10 },
}

export const fadeScale = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit:    { opacity: 0, scale: 0.95 },
}

export const staggerContainer = (staggerChildren = 0.08) => ({
  animate: { transition: { staggerChildren } }
})

// GSAP helpers
export const gsapFadeUp = (targets, options = {}) => { ... }
export const gsapRevealText = (element, options = {}) => { ... }
export const gsapParallax = (element, speed = 0.5) => { ... }
```

---

## PHASE 6: CLI TOOL — `kush` (npx kush-ui add)

Build a Node.js CLI in `packages/cli/`:

```bash
npx kush-ui add button
npx kush-ui add spotlight-card
npx kush-ui add --all
```

**How it works (shadcn-style):**
1. User runs `npx kush-ui add <component>`
2. CLI detects framework (Next.js/Vite/CRA)
3. Copies component file into `src/components/ui/`
4. Auto-installs missing peer deps via pnpm/npm/yarn
5. Prints usage example

**CLI implementation:**
- `commander` for argument parsing
- `prompts` for interactive mode
- `fs-extra` for file copying
- `chalk` for colored terminal output
- Component registry JSON maps name → file + deps

---

## PHASE 7: DOCS SITE (apps/docs)

Next.js 15 App Router documentation website.

### Pages:
```
/                    → Landing page (premium, animated)
/docs                → Introduction
/docs/installation   → Getting started
/docs/components     → Component index
/docs/[component]    → Individual component page
/templates           → Template gallery
```

### Landing Page Requirements:
- Hero: Full viewport, `NoiseMesh` or `AuroraBorder` background
- Headline: `KineticText` with split reveal animation
- Component showcase: floating 3D cards (HolographicCard)
- Stats section: `CountUp` animated numbers
- Marquee of component names
- CTA: `MagneticButton`
- NO stock photos. NO purple gradients. NO generic hero illustrations.

### Component Doc Page Structure:
```
/docs/[component]
├── Preview (live rendered component in dark container)
├── Props table (TypeScript interface → rendered table)
├── Code snippet (syntax highlighted, copy button)
├── Variants showcase (all variant props rendered)
└── Usage examples
```

### Code Highlighting:
- `shiki` for syntax highlighting (theme: `github-dark`)

### Search:
- `fuse.js` for client-side fuzzy search across all components

---

## PHASE 8: TEMPLATES

### 1. Agency Template
- Fullscreen sections with scroll-snapping
- GSAP ScrollTrigger for section transitions
- `NoiseMesh` hero
- `BentoGrid` work showcase
- `KineticText` headlines

### 2. Portfolio Template
- Single-page scroll
- Case study cards with `HolographicCard`
- `SplitReveal` on image transitions
- Minimal typography-led design

### 3. Dashboard Template
- Sidebar + main content layout
- Data visualization cards
- `CountUp` stats
- `Skeleton` loading states
- Toast notifications

---

## PHASE 9: PUBLISHING

### NPM
```bash
# Packages to publish:
@kush-ui/core      → components
@kush-ui/cli       → CLI tool
```

### Changesets
```bash
pnpm changeset        # describe changes
pnpm changeset version # bump versions
pnpm changeset publish # publish to npm
```

### GitHub Actions
```yaml
# .github/workflows/release.yml
# Trigger: push to main
# Steps: install → build → test → publish
```

---

## PHASE 10: QUALITY STANDARDS

### Every component MUST have:
- [ ] TypeScript props interface with JSDoc comments
- [ ] `displayName` set (for DevTools)
- [ ] `forwardRef` support
- [ ] `className` prop passthrough
- [ ] Keyboard navigation (where applicable)
- [ ] ARIA attributes (where applicable)
- [ ] `data-kush-*` attributes for targeting

### Performance:
- Components lazy-importable
- GSAP: use `gsap.context()` for cleanup in useEffect
- Framer Motion: `LazyMotion` with `domAnimation` for smaller bundles
- No layout thrash — use `will-change: transform` on animated elements

### Accessibility:
- All interactive: keyboard focusable
- `prefers-reduced-motion`: disable/simplify animations
```css
@media (prefers-reduced-motion: reduce) {
  /* All transitions and animations: duration 0.01ms */
}
```

---

## IMPLEMENTATION ORDER

Execute in this exact sequence:

1. **Monorepo setup** — Turborepo, pnpm workspaces, tsconfig paths
2. **Design tokens** — CSS variables in `packages/core/src/styles/tokens.css`
3. **KushProvider** — Lenis + cursor + grain setup
4. **Primitive components** (Phase 2) — all 15+ components
5. **Hooks** (Phase 4) — all utility hooks
6. **Animation utilities** (Phase 5)
7. **Signature components** (Phase 3) — start with SpotlightCard, MagneticButton, KineticText
8. **Advanced signature** — NoiseMesh, LiquidButton, HolographicCard
9. **CLI tool** (Phase 6)
10. **Docs site** (Phase 7) — landing page first, then component pages
11. **Templates** (Phase 8)
12. **Publishing pipeline** (Phase 9)

---

## CRITICAL RULES FOR CURSOR

- NEVER use `any` in TypeScript
- NEVER hardcode colors — always use CSS custom properties
- NEVER skip the `prefers-reduced-motion` check in animations
- ALWAYS clean up GSAP contexts and Framer Motion listeners in useEffect return
- ALWAYS use `AnimatePresence` for mount/unmount animations
- Components in `packages/core` MUST be framework-agnostic (no Next.js imports)
- The docs site imports from `@kush-ui/core` like a real user would

---

*Start with Phase 1. Confirm completion of each phase before proceeding.*
