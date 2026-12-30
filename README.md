# ParcelPilot

**Logistics & Delivery Route Dispatch Console** — a last-mile delivery workflow application built with Next.js, TypeScript, Material UI, Redux Toolkit, and Firebase Authentication.

- **Live Preview:** https://parcelpilot-flame.vercel.app/
- **Strict 3-Route Architecture:** `/login`, `/workspace` (Driver), and `/admin` (Dispatch Manager), with `/` redirecting to `/login`.

---

## Demo Credentials

Both accounts are pre-configured in Firebase Authentication and can also be signed in with one click using the **Admin Demo** and **Driver Demo** buttons on `/login`:

| Role | Route | Email | Password |
| --- | --- | --- | --- |
| **Dispatch Manager (Admin)** | `/admin` | `admin@dispatch.demo` | `Admin@1234` |
| **Delivery Driver (Normal User)** | `/workspace` | `driver@dispatch.demo` | `Driver@1234` |

---

## Features

### Authentication & Role-Based Route Guards (`/login`)
- Firebase Email/Password sign-in with `TextField` validation, password visibility toggle, loading indicator, and friendly MUI `Alert` error feedback.
- One-click **Admin Demo** and **Driver Demo** sign-in buttons.
- Client-side `RouteGuard` backed by `onAuthStateChanged`: unauthenticated visitors are redirected to `/login`, wrong-role access is redirected to the user's own route, and protected UI never flashes while auth is loading.
- Shared `AppBar` with role badge, signed-in email, and **Logout**.

### Delivery Driver Workspace (`/workspace`)
- **Live KPI Cards & Progress Bar:** Assigned Stops, Completed Deliveries, Remaining COD Cash, and Route Completion Progress with animated number transitions.
- **Drag-and-Drop Route Sequencing:** Reorder assigned stops vertically via `@hello-pangea/dnd` drag handles, dynamically updating `routeOrder` (`1..n`) in Redux.
- **Expandable Parcel Manifests:** Collapsible per-stop product table (Title, Qty, Unit Price, Subtotal) and full-address `Tooltip`.
- **Delivery Execution:** Mark stops as **Delivered** or **Failed** (opens a `Dialog` requiring a failure reason), or **Undo** back to **Out for Delivery**.

### Dispatch Manager Console (`/admin`)
- **Collapsible Sidebar:** Switch between **Overview**, **Dispatch Board**, and **Master Table** with live status counts (`Unassigned`, `Out for Delivery`, `Delivered`, `Failed`).
- **Split-Screen Drag-and-Drop Dispatch Board:** Drag parcels between the searchable **Unassigned Shipments Pool** and the **Active Driver Queue**, reorder stops, or use keyboard/mobile **Assign** and **Remove** buttons. Includes a **Reset Demo Data** confirmation dialog.
- **Master Shipment Table (MUI Table):** 10-column operational table with pinned **Tracking ID** (left) and **Actions** (right), sticky header, container-only horizontal scroll, text truncation with `Tooltip`s, item-list `Popover`, expandable nested manifest rows, instant search (`Tracking ID` / `Recipient`), **Status** / **Priority** / **City** filters, and inline **Priority** / **Status** editing (selecting **Failed** opens the failure-reason dialog).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **UI & Motion:** Material UI (`@mui/material`, `@mui/icons-material`, `@mui/material-nextjs`), `motion`
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`, `react-redux`)
- **Drag & Drop:** `@hello-pangea/dnd`
- **Authentication:** Firebase Authentication (`firebase/auth`)
- **Seed Data:** DummyJSON REST API (`users?limit=25` & `carts?limit=20`)

---

## Local Setup

1. **Clone and install dependencies:**
   ```bash
   git clone <your-repo-url>
   cd ParcelPilot
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your Firebase project values and demo account credentials:
   ```bash
   cp .env.example .env.local
   ```

   Required variables (matching `.env.example`):
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=
   NEXT_PUBLIC_FIREBASE_APP_ID=

   NEXT_PUBLIC_ADMIN_EMAIL=
   NEXT_PUBLIC_ADMIN_PASSWORD=

   NEXT_PUBLIC_DRIVER_EMAIL=
   NEXT_PUBLIC_DRIVER_PASSWORD=
   NEXT_PUBLIC_DRIVER_UID=
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.

4. **Lint and production build:**
   ```bash
   npm run lint
   npm run build
   ```

---

## Vercel Deployment

1. Push the repository to GitHub (`.env.local` and `docs/requirements.pdf` are gitignored; `.env.example` is tracked).
2. Import the repository in [Vercel](https://vercel.com/).
3. Add all 9 `NEXT_PUBLIC_*` environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. In Firebase Console (**Authentication → Settings → Authorized domains**), add your Vercel domain (`parcelpilot-flame.vercel.app`).
5. Deploy (`next build`).

---

## Folder Structure

```text
src/
├── app/                     # Thin App Router pages (/login, /workspace, /admin)
├── components/              # Shared UI (AppHeader)
├── features/
│   ├── auth/                # AuthProvider, RouteGuard, LoginForm, auth logic & types
│   ├── shipments/           # Redux slice, DummyJSON seeding, selectors, localStorage sync
│   ├── driver/              # DriverWorkspaceView, KPIs, StopCard, FailReasonDialog
│   └── admin/               # AdminConsoleView, AdminSidebar, DispatchBoard, MasterShipmentTable
├── lib/                     # Firebase client initialization
├── store/                   # Redux store, typed hooks, ReduxProvider
└── theme/                   # Forest & Gold tokens, fonts, MUI theme, ThemeRegistry
```

---

## How Redux State Works

- **Normalized Entity Store:** `shipmentsSlice` uses `createEntityAdapter` keyed by `trackingId` (`TRK-1001`–`TRK-1020`).
- **Client-Side Seeding & Persistence:** On mount, `ReduxProvider` checks `localStorage` (`parcelpilot_shipments_v1`). If empty or invalid, `seedShipments` fetches `https://dummyjson.com/users?limit=25` and `https://dummyjson.com/carts?limit=20`, merges 20 shipments, assigns the first 5 to `NEXT_PUBLIC_DRIVER_UID` as `Out for Delivery`, and leaves the rest `Unassigned`.
- **Business Rules in Reducers:** Assigning, unassigning, reordering, and status/priority updates run inside slice reducers—keeping `routeOrder` contiguous (`1..n` for assigned stops, `0` for unassigned), enforcing failure notes on `Failed`, and clearing notes on other statuses.
- **Cross-Tab Sync:** Every store update persists to `localStorage`, and a `storage` event listener hydrates open tabs immediately so `/admin` and `/workspace` stay in sync.
- **Memoized Selectors:** `createSelector` derives the driver route, unassigned pool, KPIs, unique city list, and filtered table rows.

---

## Architecture & Design Decisions

- **Next.js as the React framework (no backend):** Used for App Router structure, TypeScript bundling, font optimization, and static deployment—with no API routes, server actions, or custom backend.
- **MUI `Table` over `DataGrid`:** Built with core MUI `Table` primitives to achieve exact `position: sticky` left/right pinned columns, nested `Collapse` rows, and custom `Popover`/`Tooltip` triggers.
- **Remaining COD counts only `Out for Delivery`:** Delivered parcels are already collected and failed parcels were not collected, so Remaining COD sums only `Out for Delivery` stops.
- **Browser-local persistence:** Shipment state lives in each browser's `localStorage` (with cross-tab sync via `storage` events) rather than a shared remote database.
- **Client-side route guards:** Firebase Auth runs in the browser via `onAuthStateChanged`, so `RouteGuard` enforces role and session redirects on the client before rendering protected views.
