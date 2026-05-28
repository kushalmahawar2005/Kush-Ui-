# Kush UI — Project Overview (Beta)

> **Tagline:** *"Components that don't look like components."*  
> **Status:** Beta / MVP — core library + docs site + 4 templates live; npm publish & full docs pending.

---

## 1. Project kya hai?

**Kush UI** ek **premium, dark-first, open-source React component library** hai. Framer-style motion, glassmorphism, editorial layouts, aur Radix-based accessibility — sab ek monorepo mein.

| Layer | Package / App | Role |
|-------|----------------|------|
| **Core** | `@kush-ui/core` | Saare React components + design tokens |
| **Templates** | `@kush-ui/templates` | Placeholder (abhi empty — templates docs app mein hain) |
| **Docs** | `apps/docs` | Next.js 15 playground, live demos, template previews |

---

## 2. Tech stack

| Tool | Version / Note |
|------|----------------|
| **React** | 19 |
| **Next.js** | 15.5 (docs app) |
| **TypeScript** | 5.5+ |
| **Tailwind CSS** | v4 (`@theme`, `@source`) |
| **Framer Motion** | 11.x — hover, spring, layout |
| **Radix UI** | Dialog, Dropdown, Toast, Select, Switch, Checkbox, Accordion, Tooltip, Separator |
| **Vite** | Core package build + DTS |
| **Turborepo** | Monorepo orchestration |
| **pnpm** | Workspaces (v9) |
| **Lucide React** | Icons |

---

## 3. Repository structure

```
Kush Ui/
├── apps/
│   └── docs/                          # Next.js documentation + playground
│       ├── app/
│       │   ├── layout.tsx             # Root: GrainOverlay, TooltipProvider, ToastProvider
│       │   ├── page.tsx               # Home: hero, playground, templates grid
│       │   ├── globals.css            # Tailwind + Kush animations (shimmer, marquee, etc.)
│       │   └── templates/
│       │       ├── page.tsx           # Templates gallery
│       │       ├── saas/page.tsx      # SaaS landing template
│       │       ├── agency/page.tsx    # Agency / portfolio template
│       │       ├── dashboard/page.tsx # Admin dashboard template
│       │       └── dev-tool/page.tsx  # Developer / CLI landing template
│       └── components/
│           └── SignatureShowcase.tsx  # Premium signature components demo section
│
├── packages/
│   ├── core/                          # @kush-ui/core
│   │   ├── src/
│   │   │   ├── index.ts               # Public exports (30+ components)
│   │   │   ├── styles.css             # Design tokens + utility classes
│   │   │   ├── utils/cn.ts            # clsx + tailwind-merge
│   │   │   └── components/
│   │   │       └── <Name>/
│   │   │           ├── <Name>.tsx
│   │   │           └── index.ts
│   │   ├── vite.config.ts
│   │   └── package.json
│   │
│   └── templates/                     # @kush-ui/templates (stub only)
│       └── package.json
│
├── .github/ISSUE_TEMPLATE/            # Bug, component request, new template
├── CONTRIBUTING.md
├── README.md
├── PROJECT.md                         # ← Ye file (poora overview)
├── LICENSE                            # MIT
├── package.json                       # Root scripts (turbo)
├── pnpm-workspace.yaml
└── turbo.json
```

---

## 4. Kaam kya ho chuka hai (Done)

### Phase 1 — Core components (10)

| Component | File | Highlights |
|-----------|------|------------|
| **Button** | `Button/Button.tsx` | solid, glow, outline, ghost, destructive; sizes; loading |
| **Card** | `Card/Card.tsx` | default, glass, elevated, bordered; hover lift |
| **Navbar** | `Navbar/Navbar.tsx` | Brand, links, `asChild` |
| **Modal** | `Modal/Modal.tsx` | Radix Dialog + spring; high-level `<Modal />` helper |
| **Badge** | `Badge/Badge.tsx` | Variants + interactive hover |
| **Input** | `Input/Input.tsx` | Label, error, left/right icons |
| **Avatar** | `Avatar/Avatar.tsx` | Image + fallback initials |
| **Dropdown** | `Dropdown/Dropdown.tsx` | Radix menu primitives |
| **Toast** | `Toast/Toast.tsx` | `useToast`, `ToastProvider`, variants |
| **Tabs** | `Tabs/Tabs.tsx` | Custom (pill / underline) + Framer layout indicator |

### Phase 1.5 — Signature / premium (12)

Ye woh cheezein hain jo typical shadcn kits mein **nahi** milti:

| Component | Kya karta hai |
|-----------|----------------|
| **SpotlightCard** | Cursor ke saath radial spotlight follow |
| **AuroraBorder** | Rotating conic-gradient animated border |
| **MagneticButton** | Mouse magnetic pull physics |
| **ShimmerText** | Animated gradient typography |
| **RevealText** | Word-by-word cinematic reveal (in-view) |
| **Marquee** | Infinite horizontal scroll strip |
| **BentoGrid** + **BentoItem** | Asymmetric marketing grid (`colSpan`, `featured`) |
| **OrbitalGlow** | Spinning orbital halo decoration |
| **Dock** | macOS-style dock + magnification on hover |
| **GrainOverlay** | Film grain texture (full-page overlay) |

### Phase 1.6 — Forms & utility (10)

| Component | Base |
|-----------|------|
| **Switch** | Radix Switch |
| **Checkbox** | Radix Checkbox + spring check |
| **Textarea** | Native + label, error, char count |
| **Select** | Radix Select + motion dropdown |
| **Tooltip** | Radix Tooltip + `TooltipProvider` |
| **Skeleton** | Shimmer loading placeholder |
| **Progress** | Linear bar; glow / gradient; indeterminate |
| **Separator** | Radix; glow / gradient; optional label |
| **Accordion** | Radix Accordion |
| **Sheet** + **SheetPanel** | Side panel (Radix Dialog); controlled lifecycle |
| **Kbd** | Keyboard shortcut chips |

**Total exports:** **32 components / primitives** (`packages/core/src/index.ts`)

### Phase 2 — Website templates (docs app)

| # | Route | Template |
|---|--------|----------|
| 01 | `/templates/saas` | SaaS landing — pricing toggle, features, testimonials, waitlist |
| 02 | `/templates/agency` | Editorial agency — projects, contact form |
| 03 | `/templates/dashboard` | Product console — stats, charts, API logs, sidebar |
| 04 | `/templates/dev-tool` | Dev platform — code tabs, terminal, CLI |

Gallery: `/templates` — saari templates ki list + preview links.

### Docs site (apps/docs)

| Section | Location | Description |
|---------|----------|-------------|
| **Hero** | `/` | ShimmerText headline, CTAs |
| **Signature Collection** | `/#signature` | `SignatureShowcase.tsx` — sab premium effects live |
| **Component Playground** | `/#components` | Buttons, badges, tabs, toast, dropdown, modal, form |
| **Templates** | `/#templates` + `/templates/*` | 4 full-page previews |

**Global providers** (`layout.tsx`):
- `GrainOverlay` — subtle film grain
- `TooltipProvider`
- `ToastProvider`

### Build & quality

- `pnpm build` — **pass** (`@kush-ui/core` Vite + `docs` Next.js)
- `pnpm --filter @kush-ui/core lint` — TypeScript `tsc --noEmit` **pass**
- **Sheet close bug fix** — `forceMount` hata kar `SheetPanel` se controlled open/close theek kiya

---

## 5. Design system

### Colors (HSL / Hex)

| Token | Value | Use |
|-------|--------|-----|
| `--color-kush-bg` | `#080808` | Page background |
| `--color-kush-surface` | `#111111` | Cards, panels |
| `--color-kush-border` | `#222222` | Borders |
| `--color-kush-primary` | `#ffffff` | Headings, solid buttons |
| `--color-kush-accent` | `#7c6aff` | Glow, links, active states |
| `--color-kush-muted` | `#666666` | Body / secondary text |

### Fonts (CSS variables)

- `--font-sans` — Inter  
- `--font-heading` — Cal Sans / Inter fallback  
- `--font-mono` — Geist Mono  

*(Docs layout abhi sirf Inter Google Font load karta hai.)*

### Custom CSS utilities

Defined in `packages/core/src/styles.css` + duplicated in `apps/docs/app/globals.css`:

| Class | Effect |
|-------|--------|
| `.kush-glass` | Glassmorphism card surface |
| `.kush-shimmer` | Gradient text animation |
| `.kush-marquee-track` | Infinite scroll |
| `.kush-aurora-spin` | Rotating border gradient |
| `.kush-skeleton-shimmer` | Loading shimmer |
| `.kush-grain` | SVG noise overlay |
| `.kush-orbit` | Orbital rotation |

---

## 6. Kaise chalayein (Development)

### Prerequisites

- Node.js **18+**
- pnpm **9+**

### Commands

```bash
cd "/Users/kushalmahawar/Desktop/Kush Ui "

# Dependencies
pnpm install

# Dev server (docs + turbo watch)
pnpm dev

# Production build
pnpm build

# Typecheck core only
pnpm --filter @kush-ui/core lint

# Clean node_modules
pnpm clean
```

**Docs URL:** usually `http://localhost:3000` (ya jo port Next assign kare — e.g. `3002`).

### Import example

```tsx
import {
  Button,
  SpotlightCard,
  ShimmerText,
  MagneticButton,
  SheetPanel,
  useToast,
} from "@kush-ui/core";
```

---

## 7. Component add karne ka pattern

1. Folder banao: `packages/core/src/components/MyComponent/`
2. Implement: `MyComponent.tsx` — `"use client"`, `forwardRef`, Framer + Tailwind
3. Export: `index.ts` → `export * from "./MyComponent"`
4. Barrel: `packages/core/src/index.ts` mein add karo
5. Demo: `apps/docs/app/page.tsx` ya `SignatureShowcase.tsx` mein preview
6. Styles: agar nayi animation ho to `styles.css` + `globals.css` dono mein

Details: `CONTRIBUTING.md`

---

## 8. Beta — abhi kya **nahi** hua (Backlog)

### High priority

| Item | Status |
|------|--------|
| **Full documentation site** (`/docs` routes, install guide, props tables) | ❌ Navbar `#docs` pehle broken tha; ab `#signature` hai |
| **`@kush-ui/templates` package** | ❌ Sirf empty `package.json` |
| **npm publish** / `dist` consumer setup | ❌ Exports abhi `src/index.ts` (workspace dev) |
| **Git repo + GitHub remote** | ❌ `.git` initialize nahi (local project) |
| **CI/CD** (GitHub Actions) | ❌ |
| **Copy-paste / CLI** (shadcn-style `add`) | ❌ Marketing copy only |
| **Template export / download** | ❌ Modal mein "Guest mode" placeholder |

### Medium priority

| Item | Status |
|------|--------|
| Aur components: **Table, Carousel, Command palette (⌘K), Popover, Radio, Slider** | ❌ |
| Per-component doc pages (`/docs/button`, etc.) | ❌ |
| Unit / a11y tests | ❌ |
| ESLint config (project-level) | ❌ |
| Light theme / theme switcher | ❌ |
| Storybook | ❌ |

### Low priority / polish

| Item | Status |
|------|--------|
| Cal Sans / Geist Mono font files load karna | ❌ |
| Real GitHub URL (abhi placeholder `https://github.com`) | ❌ |
| `vite-plugin-dts` path warning fix | ⚠️ Minor |
| Tabs full Radix migration (abhi custom) | Optional |

---

## 9. Phase roadmap (summary)

```
Phase 1   Core (10)              ████████████████████  Done
Phase 1.5 Signature (12)         ████████████████████  Done
Phase 1.6 Forms/utility (10)     ████████████████████  Done
Phase 2   Templates (4 pages)    ████████████████████  Done (in docs app)
Phase 3   Docs + npm publish     ██░░░░░░░░░░░░░░░░░░  ~10%
Phase 4   CLI + tests + CI       ░░░░░░░░░░░░░░░░░░░░  Not started
```

---

## 10. Dependencies (`@kush-ui/core`)

**Runtime:**
- `@radix-ui/react-dialog`, `dropdown-menu`, `toast`, `select`, `switch`, `checkbox`, `accordion`, `tooltip`, `separator`, `slot`
- `framer-motion`, `clsx`, `tailwind-merge`, `lucide-react`

**Peer:**
- `react`, `react-dom` (^18 || ^19)

---

## 11. Important files (quick reference)

| File | Purpose |
|------|---------|
| `packages/core/src/index.ts` | Saare public exports |
| `packages/core/src/styles.css` | Tokens + animations |
| `apps/docs/app/page.tsx` | Main landing + playground |
| `apps/docs/components/SignatureShowcase.tsx` | Premium demo section |
| `packages/core/src/components/Sheet/Sheet.tsx` | Sheet + `SheetPanel` (close fix) |
| `turbo.json` | `build`, `dev`, `lint` pipeline |
| `pnpm-workspace.yaml` | `packages/*`, `apps/*` |

---

## 12. License

**MIT** — see `LICENSE`.

---

## 13. Changelog (recent)

| Date | Change |
|------|--------|
| May 2026 | Initial monorepo: 10 core components + docs |
| May 2026 | 4 templates (saas, agency, dashboard, dev-tool) |
| May 2026 | +20 components (signature, forms, utility) |
| May 2026 | `SignatureShowcase` + hero ShimmerText + grain overlay |
| May 2026 | **Fix:** Sheet panel X / overlay / Esc close (`forceMount` removed, `SheetPanel` added) |

---

## 14. Cursor master prompt progress (`kush-ui-cursor-prompt.md`)

| Phase | Status | Notes |
|-------|--------|-------|
| 1 Infrastructure | ✅ Partial | `KushProvider`, `tokens.css`, `tokens` export, `typecheck` turbo task |
| 2 Primitives | ✅ Mostly | 15+ primitives; Button `magnetic` variant added |
| 3 Signature | ✅ Partial | + HolographicCard, LiquidButton, NoiseMesh |
| 4 Motion | ✅ Partial | KineticText, SplitReveal, CountUp |
| 5 Hooks | ✅ Done | useMagnetic, useMousePosition, useSmoothScroll, useScrollProgress, useKushInView, useCountUp, useMediaQuery, useLocalStorage, useMounted |
| 6 Animations utils | ✅ Done | `springPresets`, `fadeUp`, `fadeScale`, `prefersReducedMotion` |
| 7 CLI | ✅ Beta | `packages/cli` — `kush-ui add` registry stub |
| 8 Docs site | ✅ Partial | `/docs`, `/docs/installation`, `/docs/components`, `/docs/[component]` |
| 9 Templates in packages | ❌ | Still in `apps/docs` only |
| 10 Publishing | ❌ | No changesets publish / GitHub Actions yet |
| GSAP ScrollTrigger | ❌ | Not added (Framer + Lenis used) |
| Full cva on all components | ❌ | cva dep added, migration pending |

---

*Last updated: May 2026 — Kush UI Beta (post cursor-prompt pass)*
