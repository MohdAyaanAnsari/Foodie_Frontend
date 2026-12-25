# Foodie — Frontend

A modern restaurant ordering and table booking web app built with **React 19**, **TypeScript**, **Vite 7**, **TanStack Router**, and **Tailwind CSS v4**.

- **Live Demo:** `https://foodie.appwrite.network`
- **Repository:** `https://github.com/MohdAyaanAnsari/Foodie_Frontend`

---

## About

**Foodie** is a customer-facing restaurant web app where users can browse a dynamic menu, add dishes to their cart, book a table, and manage their profile — all wrapped in a smooth, animated UI. The app uses **TanStack Router's file-based routing** with **automatic code splitting**, a typed **Axios** API layer, and **OTP-based authentication**.

---

## Architecture

```text
Browser (React 19 + TanStack Router + Framer Motion)
                        │
                        ▼
     Typed Axios Client (src/api/*.ts)
                        │
                        ▼
      Backend API (VITE_API_URL)
```

---

## Features

| Feature | Description |
| :--- | :--- |
| **Authentication** | Register, login, and OTP verification flow |
| **Dynamic Menu** | Browse dishes by category with live data from the API |
| **Cart System** | Add, update, and manage cart items with reusable cart controls |
| **Table Booking** | Search and reserve available restaurant tables in real time |
| **Profile Management** | View and manage user profile (auth-protected) |
| **Smooth Animations** | Page and component transitions powered by Framer Motion |
| **File-based Routing** | Auto code-split routes via `@tanstack/router-plugin` |
| **Responsive UI** | Mobile-first layout styled with Tailwind CSS v4 |

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Core** | React 19, TypeScript, Vite 7 |
| **Routing** | TanStack Router (file-based) |
| **Styling** | Tailwind CSS v4 |
| **HTTP Client** | Axios |
| **Animations** | Framer Motion |
| **Icons** | Lucide React, React Icons, Heroicons |
| **Notifications** | Sonner |
| **Testing** | Vitest, Testing Library |

---

## Project Structure

```text
Foodie_Frontend-main/
├── public/                    # Static assets (images, favicon)
├── src/
│   ├── api/                   # Axios API modules
│   │   ├── auth.ts            # Login, register, OTP
│   │   ├── base.ts            # Axios instance & base config
│   │   ├── cart.ts            # Cart endpoints
│   │   ├── category.ts        # Menu categories
│   │   ├── dishes.ts          # Dish/menu endpoints
│   │   └── table.ts           # Table booking endpoints
│   ├── components/            # Shared UI components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── LoginRequired.tsx
│   │   └── cartControls.tsx
│   ├── hooks/                 # Custom React hooks
│   │   └── useAuth.ts
│   ├── routes/                # File-based routes (TanStack Router)
│   │   ├── __root.tsx
│   │   ├── index.tsx
│   │   ├── auth/              # /auth — login, register, OTP
│   │   └── public/            # /public — menu, cart, booking, profile
│   │       └── dishes/$menu.tsx
│   ├── types/                 # TypeScript type definitions
│   ├── utils/                 # Helpers (e.g. auth checker)
│   ├── styles.css
│   └── main.tsx               # App entry point
├── vite.config.ts
├── tsconfig.json
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+
- **npm**, **bun**, or your preferred package manager

### Installation

```bash
git clone https://github.com/MohdAyaanAnsari/Foodie_Frontend.git
cd Foodie_Frontend
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_URL=https://your-backend-api-url.com
```

### Run the Dev Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

### Build & Test

```bash
npm run build      # Production build
npm run preview    # Preview production build
npm run test       # Run tests with Vitest
```

---

## Routing Overview

This project uses **TanStack Router's file-based routing** with `autoCodeSplitting` enabled, meaning each route is automatically split into its own JS chunk.

| Route | Description |
| :--- | :--- |
| `/` | Landing / home page |
| `/public` | Public layout (Header + Footer wrapper) |
| `/public/Menu` | Browse the dish menu |
| `/public/dishes/$menu` | Dynamic dish detail page |
| `/public/Cart` | Shopping cart |
| `/public/BookATable` | Table availability & booking |
| `/public/About` | About the restaurant |
| `/public/profile` | User profile (auth-protected) |
| `/auth/login` | Login |
| `/auth/Register` | Sign up |
| `/auth/verifyOtp` | OTP verification |

> **Deployment note:** Since this is a client-side rendered SPA, configure your hosting platform with a **fallback rewrite to `index.html`** for all unmatched routes (Appwrite Sites: set **Fallback file** to `index.html`; Vercel: `vercel.json` rewrite; Netlify: `_redirects`). Without this, refreshing on any non-root route will return a 404.

---

## Contributing

1. Fork the repo
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## License

This project is private and intended for personal/organizational use.
