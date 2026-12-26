# PUCCI — Men's Fashion Store

A responsive men's fashion storefront built with React and TypeScript, featuring product discovery, category pages, product details, and a dedicated administration interface.

## Project overview

PUCCI is presented as a modern essentials store focused on T-shirts and pants. The storefront uses a video-led hero section, category campaigns, and product cards. The application also includes a separate admin area for managing store operations.

## Features

### Storefront
- Landing page with collection-focused hero section
- T-shirt and pants category routes
- Product detail route
- Shared header and footer layout
- Responsive product browsing UI

### Administration interface
- Dashboard overview
- Product and category management
- Order and customer views
- Coupon management
- Analytics and settings screens

> **Implementation note:** The current admin dashboard contains hard-coded example metrics and order data. Treat those figures as demo content, not live business analytics. Backend integrations and production workflows should be verified separately.

## Technology

- React 19
- TypeScript
- Vite
- React Router
- Tailwind CSS
- Motion
- Recharts
- Lucide React

## Run locally

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/omar-adryano/P.git
cd P
npm install
npm run dev
```

Vite starts the development server on port 3000.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the application |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run the TypeScript check |

## Project structure

```text
src/
├── components/   Shared layout and UI components
├── data.ts       Product and category data
├── lib/          Shared utilities
├── pages/        Storefront and admin pages
├── App.tsx       Application routes and layouts
└── types.ts      Shared TypeScript types
```

## Project status

This repository currently represents the storefront and administration UI. Verify data persistence, authentication, payment processing, and server-side authorization before presenting it as a production commerce platform.

## License

No license is currently specified. All rights reserved unless a license is added to this repository.
