# Luxaria — Hotel Booking Frontend

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)](https://tailwindcss.com)
[![React Query](https://img.shields.io/badge/TanStack_Query-5-FF4154?logo=reactquery)](https://tanstack.com/query)
[![Zustand](https://img.shields.io/badge/Zustand-5-000000)](https://github.com/pmndrs/zustand)

A production-grade hotel booking platform built with React 19, TypeScript, and Vite. Features a public booking flow with Stripe payment integration and a full admin dashboard with analytics, CRUD management, and reporting.

---

## Features

- **Authentication & Authorization** — JWT-based login/register with email verification, token refresh, and route-level guards for public, authenticated, verified, and admin users.
- **Room Browsing** — Paginated room listing with filters (price range, dates, category, amenities). Dedicated room detail pages with image galleries and booking widgets.
- **Booking Flow** — End-to-end reservation pipeline: guest info collection via slide-over panel, reservation creation, Stripe Checkout Session redirect, and payment status polling.
- **Payments** — Server-side Stripe integration. Dedicated success, cancel, and failure pages with real-time payment status verification.
- **Reviews** — Guest reviews with listing and submission tied to completed reservations.
- **Admin Dashboard** — Overview with occupancy rate, monthly revenue, total reservations, active guests. Includes SVG-based revenue line chart, reservation status breakdown, top booked rooms bar chart, recent activity feed, and reservations table.
- **Admin CRUD** — Full management for reservations (status updates, delete), rooms (create, edit, toggle availability), guests, users, and payments. Paginated tables throughout.
- **Admin Reports** — Analytics with weekly/monthly/yearly range selector covering revenue trends, top booked rooms, and reservation status distribution.
- **Responsive UI** — Mobile-first design with luxury brand aesthetic (gold/beige/navy palette, serif typography).

---

## Tech Stack

### Framework & Runtime

| Technology | Purpose |
|---|---|
| **React 19** | UI library |
| **TypeScript 5.9** | Type safety |
| **Vite 8** | Build tool & dev server |
| **React Router v7** | Client-side routing with guards |

### State Management

| Library | Usage |
|---|---|
| **TanStack React Query 5** | Server state (all API data fetching & mutations) |
| **Zustand 5** | Client state — `authStore` (session/token) and `bookingStore` (booking flow) |

### Styling

| Technology | Notes |
|---|---|
| **Tailwind CSS v4** | Utility-first via `@tailwindcss/vite` plugin |
| **Lucide React** | Icon set used throughout |

### API Communication

| Library | Notes |
|---|---|
| **Axios** | Instance with request interceptor (auth token) and response interceptor (401 refresh flow) |

### Forms & Notifications

| Library | Usage |
|---|---|
| **react-hook-form** | Form state management in login, register, and guest details forms |
| **react-toastify** | Toast notifications |

---

## Project Structure

```
src/
├── app/
│   ├── providers.tsx              # Global providers (QueryClient, Router, Toast)
│   ├── router.tsx                 # All route definitions
│   └── routeGuards.tsx            # ProtectedRoute, AdminRoute, VerifiedRoute
├── entities/                      # Domain type definitions
│   ├── rooms/room.type.ts
│   └── user/user.types.ts
├── features/                      # Feature modules (auth, rooms, booking, payments, etc.)
│   ├── auth/          # Login, register, logout, verification hooks + API + store
│   ├── guest/         # Guest creation, booking store
│   ├── room/          # Room listing, filtering, detail queries
│   ├── reservation/   # Reservation creation
│   ├── payment/       # Stripe checkout session, payment status
│   ├── reviews/       # Review list & creation
│   ├── admin/         # Admin CRUD hooks (rooms, guests, users, payments, reservations)
│   └── dashboard/     # Dashboard stats, charts, reports, admin layout components
├── pages/
│   ├── home/          # Landing page, Navbar, Footer, Layout
│   ├── auth/          # Login/Register page with tab switcher
│   ├── suite/         # Room listing & detail pages
│   ├── payment/       # Success, cancel, failure pages
│   ├── admin/         # Dashboard, reservations, rooms, guests, users, payments, reports
│   ├── about/         # About page + review submission
│   ├── contact/       # Contact page
│   ├── profile/       # User profile
│   ├── not-found/     # 404 page
│   └── error/         # Route error boundary
├── shared/
│   ├── api/axios.ts         # Axios instance with interceptors
│   ├── config/env.ts        # Environment variable access
│   ├── config/queryClient.ts # React Query defaults
│   ├── hooks/useLocalStorage.ts
│   └── ui/                  # Button, Input, Card components
├── types/                    # Shared type definitions
├── interfaces/               # Shared interface definitions
├── constants/                # App-wide constants
├── assets/                   # Static assets
├── App.tsx
└── main.tsx                  # Entry point
```

---

## Installation

### Prerequisites

- **Node.js** >= 20
- **pnpm** >= 8

### Setup

```bash
# Clone the repository
git clone https://github.com/moawedmohamed/hotel-frontend.git
cd hotel-frontend

# Install dependencies
pnpm install

# Configure environment variables
cp .env.example .env
# Edit .env with your backend URL (see Environment Variables section)

# Start development server
pnpm dev
```

The app will be available at `http://localhost:5173`.

---

## Available Scripts

| Script | Description |
|---|---|
| `pnpm dev` | Start Vite dev server with HMR |
| `pnpm build` | Type-check with `tsc -b`, then production build with Vite |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint` | Run ESLint across the project |

---

## Environment Variables

| Variable | Default | Required | Description |
|---|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:5000` | Yes | Backend API base URL |

The variable is accessed via `import.meta.env.VITE_API_BASE_URL` in `src/shared/config/env.ts` and the Axios base URL is set to `${VITE_API_BASE_URL}/api`.

---

## API Integration

The frontend communicates with a RESTful backend API through a centralized Axios instance:

- **Base URL**: `{VITE_API_BASE_URL}/api`
- **Auth Header**: Bearer token from auth store attached via request interceptor.
- **Token Refresh**: On 401 responses, the response interceptor automatically attempts a refresh via `POST /users/refresh`. On failure, the session is cleared.
- **All server state** is managed through TanStack React Query hooks, with automatic caching, background refetching, and optimistic updates.

### Key API Endpoints

| Endpoint | Purpose |
|---|---|
| `POST /users/login` | Authenticate user |
| `POST /users/register` | Create account |
| `POST /users/logout` | End session |
| `GET /users/profile` | Fetch current user |
| `POST /users/refresh` | Refresh access token |
| `GET /rooms` | List rooms (paginated, filterable) |
| `GET /rooms/:id` | Room details |
| `POST /guests` | Create guest record |
| `POST /reservations` | Create reservation |
| `POST /payments/checkout-session` | Create Stripe checkout session |
| `GET /payments/status` | Poll payment status |
| `GET /reviews` | List reviews |
| `POST /reviews` | Submit review |
| `GET /admin/dashboard` | Dashboard stats |
| `GET /admin/reports` | Reports data |
| `GET/PATCH/DELETE /admin/reservations` | Admin reservation management |
| `GET/PATCH/DELETE /admin/rooms` | Admin room management |
| `GET/DELETE /admin/guests` | Admin guest management |
| `GET/DELETE /users/admin` | Admin user management |
| `GET/DELETE /admin/payments` | Admin payment management |

---

## UI / UX

### Design Language

The interface follows a luxury hospitality aesthetic: a warm beige and navy palette with gold accents, serif typography for headings, generous whitespace, and subtle shadows. All styling is applied via Tailwind utility classes — no custom CSS.

### Responsive Strategy

- **Mobile-first** with breakpoints at `md` (768px) and `lg` (1024px).
- The navbar collapses to a hamburger menu on mobile with a full-screen overlay.
- The admin sidebar switches to icons-only on smaller screens.
- Room grids and dashboard charts adapt column counts based on viewport.

### Booking Flow

1. Browse rooms with filters on `/rooms`
2. View details on `/room/:roomId`
3. Select dates and click "Reserve Now"
4. Complete guest details in the slide-over panel
5. Redirect to Stripe Checkout for payment
6. Return to success/cancel/failure page

### Admin Dashboard

The admin section at `/admin/*` provides a sidebar with navigation to all management pages. The dashboard home features key performance metrics and four data visualization widgets built with inline SVG — no charting library required.

---

## Deployment

```bash
# Build the application
pnpm build

# Output is in the dist/ directory
# Serve with any static file server
```

The `dist/` folder contains the production build (vanilla HTML/CSS/JS). Deploy to any static hosting:

- **Vercel** — Connect the repo, set `VITE_API_BASE_URL` as an environment variable, build command `pnpm build`, output directory `dist`.
- **Netlify** — Same pattern with build command `pnpm build` and publish directory `dist`.
- **Docker** / **Nginx** — Serve the `dist/` folder as static files and configure the SPA fallback (`try_files $uri $uri/ /index.html`).

Ensure the `VITE_API_BASE_URL` environment variable is set at build time or runtime depending on your hosting provider.

---

## Future Improvements

- **Social Authentication** — Google and Facebook login buttons exist in the UI; wire them to the backend OAuth endpoints.
- **Internationalization** — Add i18n support for multi-language content.
- **Room Image Gallery** — Enhance room detail pages with a full-featured image carousel/lightbox.
- **Advanced Filtering** — Add map view, availability calendar, and dynamic pricing display.
- **Email Notifications** — UI for booking confirmations and promotional emails.
- **Dark Mode** — Theme toggle with persisted preference.
- **E2E Testing** — Add Playwright or Cypress tests for critical booking and admin flows.
- **Performance** — Code-split admin routes, lazy-load chart components, and add image optimization.

---

## License

This project is private and not licensed for public use.
