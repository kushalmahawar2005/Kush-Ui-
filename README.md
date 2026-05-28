# Kush UI

> **"Components that don't look like components."**

Kush UI is a premium, open-source React component library and template gallery. Inspired by Framer websites, editorial prints, and clean dark interfaces, Kush UI is dark-first, expressive, and highly animated.

---

## ⚡ Highlights

- **Dark-First Always** — Tailored HSL dark modes and glow accents built into the core layout.
- **Glassmorphism Styling** — High-quality backdrop blur effects and subtle interactive borders.
- **Framer Motion Native** — Built-in spring physical animations on hover, tap, focus, and mount.
- **Tailwind CSS v4** — Future-proofed, zero-config styles compiling natively with Vite/PostCSS.
- **Accessible Primitives** — Built on top of Radix UI to ensure keyboard compliance and screen-reader access.
- **Signature Effects** — Spotlight cards, aurora borders, magnetic buttons, orbital glow, shimmer type, bento grids, film grain, and more — primitives you won’t find in typical UI kits.

### Component inventory (30+)

| Core | Signature | Forms & utility |
|------|-----------|-----------------|
| Button, Card, Badge, Avatar | SpotlightCard, AuroraBorder, MagneticButton | Switch, Checkbox, Select, Textarea |
| Navbar, Modal, Tabs | ShimmerText, RevealText, Marquee, BentoGrid | Tooltip, Skeleton, Progress, Separator |
| Input, Dropdown, Toast | OrbitalGlow, Dock, GrainOverlay, Kbd | Accordion, Sheet |

---

> **Full beta overview:** see [PROJECT.md](./PROJECT.md) · **Build spec:** [kush-ui-cursor-prompt.md](./kush-ui-cursor-prompt.md)

## 📂 Repository Structure

```
kush-ui/
├── packages/
│   ├── core/          → all React components (@kush-ui/core)
│   └── templates/     → full agency, portfolio & dashboard page templates
├── apps/
│   └── docs/          → documentation website & component playground
├── .github/
│   ├── CONTRIBUTING.md
│   └── ISSUE_TEMPLATE/
├── README.md
└── LICENSE (MIT)
```

---

## 🛠️ Local Development

Kush UI is set up as a **Turborepo** monorepo using **pnpm workspaces**.

### 1. Prerequisites
Ensure you have Node.js 18+ and pnpm 9+ installed.

### 2. Installation
Run the following command at the root of the workspace to install all dependencies:
```bash
pnpm install
```

### 3. Launch Development Server
Launch the Next.js 15 documentation website and workspace watcher:
```bash
pnpm dev
```

### 4. Build Package
To compile and build `@kush-ui/core` components and declarations:
```bash
pnpm build
```

---

## 🎨 Design System

| Color | Value | Purpose |
|---|---|---|
| **Background** | `#080808` | Primary background color |
| **Surface** | `#111111` | Card and interactive containers |
| **Border** | `#222222` | Subtle layout borders |
| **Primary** | `#ffffff` | High contrast headings and default buttons |
| **Accent** | `#7c6aff` | Glow effects, active triggers and links |
| **Muted** | `#666666` | Paragraphs and inactive states |

---

## 📄 License
Licensed under the [MIT License](./LICENSE).
