### Quest Launch — Marketing Gamification UI

![Quest Launch Banner](https://img.shields.io/badge/Quest%20Launch-Marketing%20Gamification-7c3aed?style=for-the-badge&logo=github&logoColor=white)

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=next.js)](https://nextjs.org) [![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=000)](https://react.dev) [![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?logo=typescript&logoColor=fff)](https://www.typescriptlang.org/) [![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38b2ac?logo=tailwindcss&logoColor=fff)](https://tailwindcss.com/) [![Vitest](https://img.shields.io/badge/Vitest-1.6-6E9F18?logo=vitest&logoColor=fff)](https://vitest.dev/) [![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33?logo=playwright&logoColor=fff)](https://playwright.dev) [![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](./LICENSE)

Quest Launch turns your marketing into an engaging, game-like experience. It ships with a modern dashboard, quests, referrals, campaigns, analytics, and widgets using a polished UI kit (Radix primitives + shadcn styles), motion, charts, and accessibility baked in.

---

### ✨ Features
- **Next.js App Router**: File-based routing under `src/app` with colocated UI.
- **Modern UI**: Tailwind CSS with custom theme tokens, Radix UI primitives, shadcn style, and Geist fonts.
- **Motion & Feedback**: Framer Motion animations, toast notifications, and confetti celebration utilities.
- **Forms & Validation**: `react-hook-form` with `zod` schemas and accessible inputs.
- **State Management**: Lightweight global store via `zustand`.
- **Charts & Analytics**: `recharts` for visual insights.
- **Testing**: Unit/integration with Vitest + Testing Library; E2E with Playwright.
- **DX & Quality**: TypeScript, ESLint, Prettier, Tailwind plugin, Husky, lint-staged.

---

### 🧱 Tech Stack
- **Framework**: Next.js 15, React 19
- **Language**: TypeScript 5.9
- **Styling**: Tailwind CSS 3.4, `tailwindcss-animate`, shadcn config ("new-york"), Geist
- **UI/UX**: Radix UI, lucide-react icons, Framer Motion
- **State**: zustand
- **Forms/Validation**: react-hook-form, zod
- **Charts**: recharts
- **Testing**: Vitest (jsdom + Testing Library), Playwright (HTML reporter)

---

### 📦 Monorepo Path
This project lives at `quest-launch/` in your workspace.

Project structure (partial):

```text
quest-launch/
  src/
    app/
      (dashboard)/
        dashboard/           # Main dashboard
        analytics/           # Charts and KPIs
        campaigns/           # Create and manage campaigns
        playbooks/           # Strategy playbooks
        referrals/           # Referral workflows
        widgets/             # Embeddable widgets
        settings/            # App settings
      auth/                  # Auth screens (demo)
    components/              # UI components (ui/, domain components)
    lib/                     # Contexts, stores, utils
    hooks/                   # Custom hooks
```

---

### 🚀 Getting Started

Prerequisites:
- Node.js 20+ recommended
- pnpm 9+ (repo uses pnpm). Yarn commands are provided as an alternative.

Install dependencies:

```bash
# Using pnpm (preferred in this repo)
pnpm install

# or using Yarn (alternative)
yarn install --frozen-lockfile
```

Run the dev server:

```bash
pnpm dev
# http://localhost:3000
```

Build and start production server:

```bash
pnpm build && pnpm start
```

Static analysis and tests (CI-style):

```bash
pnpm check
# runs: typecheck → lint → unit tests → e2e (HTML report)
```

---

### 🧪 Testing

- **Unit/Integration (Vitest)**
  - Config: `vitest.config.ts` (jsdom, global, setup at `src/tests/setup.ts`)
  - Run interactive: `pnpm test`
  - Run CI mode: `pnpm test:ci`

- **E2E (Playwright)**
  - Tests in `e2e/`
  - Local run (spins `pnpm dev` automatically): `pnpm e2e`
  - CI mode (HTML reporter output): `pnpm e2e:ci`

Playwright is configured to reuse an existing local server when not in CI and to trace on the first retry. See `playwright.config.ts` for details.

---

### 🧰 Useful Scripts

```bash
pnpm dev           # Next.js dev server
pnpm build         # Production build
pnpm start         # Start production server
pnpm lint          # ESLint
pnpm typecheck     # TypeScript only
pnpm test          # Vitest (watch)
pnpm test:ci       # Vitest (run once)
pnpm e2e           # Playwright tests
pnpm e2e:ci        # Playwright tests (CI reporter)
pnpm format        # Prettier write
pnpm check         # Full CI check: types, lint, unit, e2e
```

Equivalent Yarn examples:

```bash
yarn dev
yarn build
yarn start
yarn lint
yarn test
```

---

### 🎨 Theming & UI

- Tailwind is configured in `tailwind.config.ts` with CSS variables for color tokens and radii.
- Fonts: Geist Sans and Mono via CSS variables.
- Radix UI primitives + shadcn style (schema in `components.json`).
- Animations via `tailwindcss-animate` and Framer Motion utilities.

To customize theme tokens, adjust CSS variables in `src/app/globals.css` and extend Tailwind theme in `tailwind.config.ts`.

---

### 🔒 Accessibility & Quality

- Accessible primitives (Radix UI) and form semantics.
- Testing Library assertions with `@testing-library/jest-dom`.
- Linting with `eslint-config-next`, `eslint-config-prettier`, and `eslint-plugin-tailwindcss`.
- Pre-commit hooks via Husky + lint-staged to keep diffs clean.

### 🗺️ Architecture (Mermaid)

```mermaid
flowchart LR
  Client[Browser / Next.js App Router]
  UI[UI Components\nRadix + Tailwind + shadcn]
  State[Zustand Store]
  Forms[react-hook-form + zod]
  Charts[recharts]

  Client --> UI
  UI --> State
  UI --> Forms
  UI --> Charts
```

#### CI/Test Flow (Mermaid)

```mermaid
sequenceDiagram
  participant Dev as Developer
  participant CI as CI Runner
  Dev->>CI: pnpm check
  CI->>CI: typecheck (tsc --noEmit)
  CI->>CI: lint (next lint)
  CI->>CI: unit (vitest run)
  CI->>CI: e2e (playwright test --reporter=html)
  CI-->>Dev: Report status & artifacts
```

---

### ⚙️ Configuration Notes

- `next.config.mjs`: default Next.js config.
- `vitest.config.ts`: jsdom environment, global setup at `src/tests/setup.ts`, aliases `@ -> ./src`.
- `playwright.config.ts`: runs `pnpm dev` on port 3000, retries on CI, traces on first retry.
- `components.json`: shadcn config (style: new-york, base color: slate, paths aliased to `@`).
- `tailwind.config.ts`: theme tokens (colors, radii), animations, fonts, and plugins.

---

### 🤝 Contributing

1. Create a feature branch.
2. Run `pnpm install` and `pnpm dev`.
3. Add tests (Vitest/Playwright) for your changes.
4. Run `pnpm check` before opening a PR.
5. Keep PRs focused and under ~500 LOC where possible.

---

### 📄 License

ISC © Quest Launch contributors

---

### 🙌 Acknowledgements

- Radix UI, shadcn styles, Tailwind CSS
- Framer Motion, Recharts, lucide-react
- Testing Library, Vitest, Playwright


