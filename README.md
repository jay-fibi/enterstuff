# The GF Enterprise — E-Commerce Storefront

A full-featured, production-grade e-commerce clothing store built with the latest tech stack. Beautiful UI, smooth animations, fully responsive, and admin-ready.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) + TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion |
| Icons | Lucide React |
| ORM | Prisma |
| Database | PostgreSQL (schema ready, mock data layer active) |
| Fonts | Geist Sans + Geist Mono |
| Utilities | clsx, tailwind-merge, zod, react-hook-form |

---

## 📁 Project Structure

```
gfent/
├── app/
│   ├── layout.tsx              # Root layout — Header + Footer + fonts + metadata
│   ├── page.tsx                # Homepage — Hero, Featured Products, Categories
│   ├── globals.css             # Global styles, custom scrollbar, Tailwind imports
│   ├── products/
│   │   ├── page.tsx            # Product listing — filter, sort, grid/list toggle
│   │   └── [slug]/page.tsx     # Product detail — gallery, variants, add to cart
│   └── admin/
│       ├── layout.tsx          # Admin shell — dark sidebar, no storefront layout
│       ├── page.tsx            # Dashboard — stats, quick actions, recent products
│       ├── products/page.tsx   # Product management table
│       ├── inventory/page.tsx  # Inventory — stock levels, low stock alerts
│       └── pricing/page.tsx    # Pricing — variant prices, compare-at, discounts
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── header.tsx      # Sticky glass-morphism header, mobile menu, search
│   │   │   └── footer.tsx      # Newsletter, links grid, social icons
│   │   ├── products/
│   │   │   └── product-card.tsx # Animated card, quick-view, color swatches
│   │   ├── home/
│   │   │   ├── hero.tsx        # Split-screen hero, animated heading, stats
│   │   │   ├── featured-products.tsx
│   │   │   └── categories.tsx
│   │   └── ui/
│   │       ├── button.tsx      # Button variants: primary/secondary/outline/ghost
│   │       └── badge.tsx       # Badge variants: default/success/warning/danger
│   ├── data/
│   │   └── products.ts         # Mock data layer — 8 products, 4 categories, helpers
│   └── lib/
│       └── utils.ts            # cn(), formatPrice(), slugify(), truncate()
├── prisma/
│   └── schema.prisma           # Full PostgreSQL schema — ready for production
├── next.config.ts
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🏃 Getting Started

### Prerequisites
- Node.js 18+
- npm / pnpm
- PostgreSQL (optional — mock data works without it)

### Install & Run

```bash
# Clone the repo
git clone <your-repo-url>
cd gfent

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Admin Panel

Visit [http://localhost:3000/admin](http://localhost:3000/admin) for the admin dashboard.

---

## 🗄️ Database Setup (Optional)

The storefront runs on **mock data** by default — no database required for development.

To connect a real PostgreSQL database:

```bash
# 1. Copy env template
cp .env.example .env

# 2. Set your database URL
# DATABASE_URL="postgresql://user:password@localhost:5432/gfent"

# 3. Push schema to database
npx prisma db push

# 4. (Optional) Open Prisma Studio
npx prisma studio
```

---

## 📐 Architecture Decisions

### Mock Data Layer → Production DB
All pages use `src/data/products.ts` as the data source. When you're ready to connect the database, replace the helper function calls (`getProductBySlug`, `getFeaturedProducts`, etc.) with Prisma queries in Server Components — no UI changes required.

### App Router Conventions
- **Server Components** for pages that can be static (product listings, detail pages at build time)
- **`"use client"`** only where interactivity is needed (header search, product filters, cart interactions, admin tables)

### Admin vs Storefront
The admin section (`/admin/*`) uses a completely separate layout (`app/admin/layout.tsx`) with a dark sidebar, totally isolated from the storefront's header/footer.

### Image Handling
All product images are served from Unsplash. `next.config.ts` has `remotePatterns` configured for `images.unsplash.com`. In production, replace with your own CDN/S3 bucket.

---

## 🎨 Design System

- **Primary action:** Black buttons with white text
- **Accent:** Neutral tones + contextual colors (amber for warnings, emerald for success, red for danger)
- **Typography:** Geist Sans (body/UI), Geist Mono (SKUs, code)
- **Animations:** Framer Motion — staggered entrance, hover lift, view-triggered reveal
- **Glassmorphism:** Sticky header with `backdrop-blur` + semi-transparent background

---

## 📦 Build

```bash
npm run build
npm start
```

---

## 🔮 Roadmap

- [ ] Cart & Wishlist (localStorage → database)
- [ ] User authentication (NextAuth.js)
- [ ] Checkout flow (Stripe integration)
- [ ] Order management in admin
- [ ] Product search (Algolia or Postgres full-text)
- [ ] Image uploads (Cloudinary / S3)
- [ ] Email notifications (Resend)
- [ ] Analytics dashboard

---

## 📄 License

MIT © The GF Enterprise
