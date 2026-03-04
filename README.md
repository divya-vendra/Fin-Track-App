## FinTrack – Personal Finance Dashboard

FinTrack is a modern, local-first personal finance dashboard built with React 18, TypeScript, Tailwind CSS, and Chart.js. It lets you track income and expenses, manage monthly budgets, visualize spending, and import/export CSV data – all stored in the browser via LocalStorage.

### 1. Project Setup (Vite) & Install Commands

If you are starting fresh, you would normally scaffold with:

```bash
npm create vite@latest fintrack-dashboard -- --template react-ts
cd fintrack-dashboard
```

For this project (already scaffolded), from the project root run:

```bash
npm install
```

Exact dependencies are declared in `package.json` and include:

- Runtime: `react`, `react-dom`, `react-chartjs-2`, `chart.js`, `uuid`
- Tooling: `vite`, `@vitejs/plugin-react-swc`, `typescript`, `tailwindcss`, `postcss`, `autoprefixer`, `vitest`

### 2. Tailwind Setup

Tailwind is configured via `tailwind.config.cjs`:

- `content` includes `index.html` and all `src/**/*.{ts,tsx,js,jsx}` files.
- `darkMode: "class"` enables class-based dark mode (`.dark` on `<html>`).
- Design tokens extend base theme with:
  - `primary` color scale
  - semantic colors `success`, `warning`, `danger`
  - elevated `card` box shadow
  - large radii (`2xl`, `3xl`) for premium fintech-style cards

Global styles live in `src/index.css` and include Tailwind directives plus:

- Light/dark body background and typography
- Shared card and focus styles via the `fintrack-card` and `fintrack-focus` utility classes

### 3. Folder Structure (Feature-First)

At a high level:

- `src/main.tsx` – React entry; wraps app with `FinanceProvider`
- `src/App.tsx` – top-level layout composition and section slots
- `src/app/AppShell.tsx` – sticky header, dark mode, responsive layout, mobile bottom nav
- `src/types/finance.ts` – core domain types
- `src/constants/*` – categories and theme/persistence constants
- `src/context/FinanceContext.tsx` – reducer, context, and action helpers
- `src/hooks/*` – custom hooks for context access, debouncing, dark mode, media queries
- `src/utils/*` – formatting, selectors, persistence (LocalStorage), CSV utilities
- `src/components/ui/*` – reusable UI primitives (buttons, inputs, cards, alerts, etc.)
- `src/features/dashboard/*` – executive dashboard, stats grid, budget summary, alerts
- `src/features/transactions/*` – CRUD engine, filters, table, modal, CSV controls
- `src/features/budget/*` – budget card, edit form, alerts
- `src/features/charts/*` – Chart.js configuration and individual chart components
- `src/utils/__tests__/*`, `src/context/__tests__/*` – Vitest unit tests
- `public/sample-transactions.csv` – downloadable sample CSV

### 4. LocalStorage Schema

Persistence uses key `fintrack_v1` with versioned schema:

```json
{
  "version": 1,
  "transactions": [
    {
      "id": "uuid",
      "title": "Salary",
      "amount": 5000,
      "category": "Salary",
      "type": "income",
      "date": "2024-08-01T00:00:00.000Z",
      "createdAt": "2024-08-01T00:00:00.000Z"
    }
  ],
  "budget": 2500
}
```

The storage layer (`src/utils/storage.ts`) provides:

- Safe JSON parsing with corruption recovery
- Schema versioning via `version` and `CURRENT_STORAGE_VERSION`
- Migration-ready `migrateState` to adapt older structures
- Debounced writes (`schedulePersist`) to avoid heavy LocalStorage churn
- Lazy initialization (`getInitialFinanceState`) so storage is only read once at startup

### 5. How to Run Locally

From the project root:

```bash
npm install
npm run dev
```

Then open the printed `http://localhost:5173` URL in your browser.

To run tests:

```bash
npm run test
```

To create a production build:

```bash
npm run build
```

### 6. Sample CSV

A ready-made sample file lives at `public/sample-transactions.csv`. From the UI you can:

- Download it via the “Download sample CSV” link in the Transactions section.
- Import it back using the “Import CSV” control.

CSV expectations:

- Headers: `id,title,amount,category,type,date,createdAt` (id/createdAt are optional on import).
- `amount` must be a positive number; `type` must be `"income"` or `"expense"`.
- `category` must be one of the predefined categories.

The CSV pipeline (`src/utils/csv.ts` + `CSVControls` component) performs:

- File-type and size validation
- Required-column checks
- Per-row parsing and validation
- Duplicate detection by id and in-batch duplicates
- Partial failure handling with an import summary and example error message

### 7. Performance Optimizations

- **Reducer + Context**: A single `FinanceContext` with pure reducer and memoized context value keeps state updates predictable and minimizes unnecessary renders.
- **Selectors and memoization**: Derived metrics for dashboard and charts are pure functions (`src/utils/selectors.ts`), and chart data is wrapped with `useMemo`.
- **React.memo**: Pure presentational components like `StatsGrid` and `TransactionRow` are memoized to avoid re-rendering when their inputs do not change.
- **Debounced writes**: LocalStorage persistence uses `schedulePersist` to batch updates after state changes, avoiding synchronous writes on every small change.
- **Search debouncing**: The transaction search box uses `useDebouncedValue` to reduce recomputation while the user is typing quickly.

### 8. Accessibility Considerations

- **Keyboard navigation**: All interactive elements are standard HTML controls (`button`, `input`, `select`) with clear focus styles via the `fintrack-focus` class.
- **Modals**: The `Modal` component uses `role="dialog"`, `aria-modal="true"`, focuses the dialog on open, restores focus on close, and closes on `Escape`.
- **Alerts**: Budget and import alerts use appropriate ARIA roles (`role="alert"` / `role="status"`) so screen readers announce them.
- **Charts**: Each chart is wrapped with semantic headings and `aria-label` on the chart container, plus plain-text fallbacks when there is no data.
- **Color contrast**: Colors are chosen from Tailwind’s slate/primary/emerald/red palettes, which provide good contrast in both light and dark modes.

### 9. Future Scalability Roadmap

The architecture is designed to evolve into a multi-user, backend-backed SaaS:

- **Backend integration**: Replace the LocalStorage persistence layer with API calls while keeping the `FinanceContext` and feature components unchanged.
- **Authentication and multi-account**: Extend the state model to include user and account IDs, then scope transactions and budgets per account.
- **Pagination and large data volumes**: Introduce server-side pagination and filtering in the transactions feature while preserving the existing filter/search UX.
- **Multi-currency support**: Generalize formatting utilities to accept a currency per account or per transaction.
- **Real-time sync**: Swap LocalStorage for a sync-aware client (e.g., React Query with WebSocket updates) without touching presentation components.

Overall, FinTrack is structured as a feature-first, context-driven app with clear separation between domain logic (types, selectors, storage), state management (context + reducer), and presentation (feature components + UI primitives), suitable as a senior-level portfolio project or as a foundation for a production-grade fintech dashboard.

