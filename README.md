<div align="center">✦ FOODIE ✦

THE ART OF DINING, REIMAGINED.

A sophisticated restaurant experience designed to make every interaction feel as refined as the food — discover the menu, reserve your table, order your favorites, and enjoy a seamless checkout.

<br>BUILT WITH

""React" (https://img.shields.io/badge/React_19-111111?style=for-the-badge&logo=react&logoColor=white)" (https://react.dev)
""TanStack Start" (https://img.shields.io/badge/TanStack_Start-111111?style=for-the-badge&logo=react&logoColor=white)" (https://tanstack.com/start)
""TanStack Router" (https://img.shields.io/badge/TanStack_Router-111111?style=for-the-badge&logo=react&logoColor=white)" (https://tanstack.com/router)
""Tailwind CSS" (https://img.shields.io/badge/Tailwind_CSS_v4-111111?style=for-the-badge&logo=tailwindcss&logoColor=white)" (https://tailwindcss.com)
""TypeScript" (https://img.shields.io/badge/TypeScript_6-111111?style=for-the-badge&logo=typescript&logoColor=white)" (https://www.typescriptlang.org)
""Vite" (https://img.shields.io/badge/Vite_8-111111?style=for-the-badge&logo=vite&logoColor=white)" (https://vitejs.dev)

<br>"DISCOVER" · "RESERVE" · "ORDER" · "ENJOY"

</div>
---

## ✨ Overview

**Foodie** is a fully file-routed restaurant frontend built with **TanStack Start**, **TanStack Router**, and **Tailwind CSS v4**. It features a bold, high-contrast black-and-white design language, smooth page transitions, and a complete flow from *browsing the menu* → *booking a table* → *placing an order* → *checking out*, plus a passwordless OTP authentication flow.

## 🧭 Features

| Area | Description |
|---|---|
| 🏠 **Landing Page** | Hero section with tagline and quick call-to-action into the menu |
| 📖 **Menu** | Paginated dish grid, ready to be wired up to a real API |
| 🪑 **Book a Table** | Reservation form (guests, date, time) with a contact section |
| 🛍️ **Order Online** | Category-based online ordering experience |
| 🛒 **Cart** | Live subtotal/total calculation for selected items |
| ℹ️ **About** | Story-driven layout with alternating text and image bands |
| 🔐 **Auth** | Email + 6-digit OTP flow for both **Login** and **Register**, with auto-advancing OTP inputs and masked email display |
| 📱 **Responsive Header/Footer** | Collapsible mobile nav, social links, and store hours |

## 🛠️ Tech Stack

- **[React 19](https://react.dev)** — UI library
- **[TanStack Start](https://tanstack.com/start)** — full-stack React framework
- **[TanStack Router](https://tanstack.com/router)** — type-safe, file-based routing
- **[Tailwind CSS v4](https://tailwindcss.com)** — utility-first styling
- **[Lucide](https://lucide.dev) / [React Icons](https://react-icons.github.io/react-icons/)** — iconography
- **[Vite 8](https://vitejs.dev)** — build tooling & dev server
- **[Vitest](https://vitest.dev)** + **Testing Library** — testing

## 📂 Project Structure

```
foodie/
├── public/                    # Static images
├── src/
│   ├── components/
│   │   ├── Header.tsx         # Responsive nav bar
│   │   └── Footer.tsx         # Footer with hours, address & socials
│   ├── routes/
│   │   ├── __root.tsx         # Root layout / shell
│   │   ├── auth/
│   │   │   ├── login.tsx      # Email login → sends OTP
│   │   │   ├── Register.tsx   # Registration → sends OTP
│   │   │   └── verifyOtp.tsx  # 6-digit OTP verification
│   │   └── public/
│   │       ├── index.tsx      # Landing page
│   │       ├── About.tsx      # About page
│   │       ├── Menu.tsx       # Menu grid with pagination
│   │       ├── BookATable.tsx # Reservation form
│   │       ├── OrderOnline.tsx
│   │       └── Cart.tsx       # Cart summary
│   ├── router.tsx
│   └── styles.css             # Tailwind entry point
├── package.json
└── vite.config.ts
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm**, **pnpm**, or **bun**

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/foodie.git
cd foodie

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

The app will be available at **http://localhost:3000**.

### Build for Production

```bash
npm run build
npm run preview
```

### Run Tests

```bash
npm run test
```

## 🧩 Adding a Route

Routes are file-based, powered by `@tanstack/router-plugin`. Add a file under `src/routes/`, and the route tree is generated automatically:

```bash
npm run generate-routes
```

```tsx
import { Link } from '@tanstack/react-router'

<Link to="/public/Menu">View Menu</Link>
```

## 🗺️ Roadmap

- [ ] Connect `Menu` and `OrderOnline` to a real backend/API
- [ ] Persist cart state (context or store)
- [ ] Wire up OTP verification to a real email/SMS provider
- [ ] Add payment integration to checkout
- [ ] Table reservation confirmation & availability logic

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is available under the **MIT License**.

---

<div align="center">

Built with 🖤 using **TanStack Start**

</div>
