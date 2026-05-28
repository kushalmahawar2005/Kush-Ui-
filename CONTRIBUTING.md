# Contributing to Kush UI

Thank you for your interest in contributing to Kush UI! This project is open-source, and we welcome developers to submit new components, improvements, and templates.

---

## 🚀 Development Workflow

1. Fork the repository and clone it to your local machine.
2. Ensure you have `pnpm` installed (`npm i -g pnpm`).
3. Run `pnpm install` in the root folder to bootstrap dependencies.
4. Run `pnpm dev` to start the Next.js 15 docs site.
5. Create a new branch: `git checkout -b feature/your-feature-name`.

---

## 🎨 How to Add a New Component

All core components belong in `packages/core/src/components/`.

1. Create a folder named after your component (e.g. `src/components/MyComponent/`).
2. Implement your component inside `MyComponent.tsx`:
   - Use standard TypeScript interfaces for all props.
   - Use Framer Motion for hover, click, and transition animations.
   - Wrap components in `React.forwardRef` where applicable.
3. Export your component in `MyComponent/index.ts`:
   ```typescript
   export * from "./MyComponent";
   ```
4. Re-export the component in `packages/core/src/index.ts`:
   ```typescript
   export * from "./components/MyComponent";
   ```
5. Add a preview widget to `apps/docs/app/page.tsx` to demonstrate your component in action.

---

## 📐 Styling Guidelines

- Use Tailwind CSS v4 variables/utilities.
- Always implement clean dark styles. Use HSL/Hex variables (`--color-kush-bg`, `--color-kush-surface`, `--color-kush-border`) rather than hardcoding static styling values.
- Make borders thin and subtle (`border border-white/[0.04]` or `border-kush-border`).
- Ensure focus indicators are clear and use the accent color (`focus-visible:ring-kush-accent`).

---

## 📥 Pull Request Checklist

Before submitting a Pull Request:
1. Ensure TypeScript compilation passes: `pnpm --filter @kush-ui/core lint`.
2. Verify all package builds complete successfully: `pnpm build`.
3. Test that the docs site runs without errors: `pnpm --filter docs dev`.
4. Keep commits clean and descriptive: e.g., `feat(core): add toast notification system`.
