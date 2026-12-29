# TAS — CEO Portal (`CEO_TAS-ORG`)

Executive web application for the **Task & Project Management (TAS)** platform. Provides leadership with organization-wide visibility into project health, Kanban delivery workflows, performance analytics, operational reporting, team lead assignments, and escalated project tickets.

---

## Architecture & Tech Stack

| Layer | Technologies |
| --- | --- |
| UI & Styling | React 18, TypeScript 5.5, Tailwind CSS 3, Ant Design 5, Framer Motion, Lucide React |
| Build & Tooling | Vite 5, ESLint 9, PostCSS, Autoprefixer |
| State & Routing | Zustand 4, React Router DOM v6 |
| Backend Services | Firebase Authentication, Cloud Firestore |
| Reporting & Docs | React Quill, FullCalendar, Recharts, Chart.js (`react-chartjs-2`), `xlsx` |
| Testing | Vitest 2, React Testing Library, `@testing-library/jest-dom`, `jsdom` |

---

## Repository Layout

```text
CEO_TAS-ORG/
├── public/                     # Static assets
├── src/
│   ├── components/             # Shared UI components & ErrorBoundary
│   ├── lib/                    # Firebase client initialization & shared helpers
│   ├── pages/                  # Route-level feature modules
│   ├── store/                  # Zustand state stores
│   └── test/                   # Vitest test environment setup
├── firebase.json               # Local Auth & Firestore emulator configuration
├── firestore.rules             # Local emulator security rules (non-production)
├── vercel.json                 # Hosting & SPA rewrite configuration
├── vite.config.ts              # Vite build configuration
└── vitest.config.ts            # Vitest test runner configuration
```

---

## Prerequisites

- **Node.js** >= 18 LTS
- **npm** >= 9
- **Firebase CLI** (optional, required only for local Auth/Firestore emulator workflows)

---

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:5173` by default.

---

## Configuration & Environment Variables

Create a `.env.local` file at the repository root. Never commit `.env*` files or credentials to version control.

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_FIREBASE_API_KEY` | Yes (deployed) | Firebase Web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Yes (deployed) | Firebase Auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Yes (deployed) | Firebase project identifier |
| `VITE_FIREBASE_STORAGE_BUCKET` | Yes (deployed) | Firebase Storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Yes (deployed) | Firebase Cloud Messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Yes (deployed) | Firebase Web App ID |
| `VITE_FIREBASE_MEASUREMENT_ID` | No | Firebase Analytics measurement ID |
| `VITE_USE_FIREBASE_EMULATOR` | No | Set to `"true"` to route Auth (`127.0.0.1:9099`) and Firestore (`127.0.0.1:8080`) to local emulators |

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local Vite development server |
| `npm run build` | Run `tsc` type-checking and output production bundle to `dist/` |
| `npm run lint` | Run ESLint with `--max-warnings 0` |
| `npm run preview` | Serve the `dist/` production build locally |
| `npm test` | Execute Vitest unit test suite (`vitest run`) |
| `npm run test:watch` | Run Vitest in watch mode |

---

## Core Modules

- **Infrastructure (`src/lib/firebase.ts`, `src/components/ErrorBoundary.tsx`):** Firebase SDK initialization, emulator routing, and application error boundary with network-failure classification.
- **Projects & Delivery (`ProjectDashboard.tsx`, `ProjectDetail.tsx`, `KanbanPage.tsx`, `AllTasksPage.tsx`, `TaskDetail.tsx`):** Project lifecycle management, Kanban boards, and task validation.
- **Analytics & Scheduling (`Analytics.tsx`, `Reports.tsx`, `PerformMatrix.tsx`, `Calendar.tsx`):** Firestore timestamp normalization, 7-day trend reporting, and Monday-first calendar views.
- **Administration & Documentation (`TeamLeadAssignment.tsx`, `TeamManager.tsx`, `RaiseProjectTicket.tsx`, `ViewTickets.tsx`, `ProjectDocCreator.tsx`):** Team lead assignment, user/team ticket routing, and rich-text document authoring.

---

## Security & Contribution Standards

- **Firestore Rules:** `firestore.rules` in this repository is configured strictly for local emulator convenience (`allow read, write: if true`). **Do not deploy this file to staging or production Firebase projects.**
- **Pull Request Gate:** All PRs targeting `main` must pass:
  1. `npm test`
  2. `npm run lint`
  3. `npm run build`
