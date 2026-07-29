# Premium Coconut-Oil Brand & Digital Home Platform

## 1. Project Overview

A sophisticated, high-end digital home and brand showcase for a premium coconut-oil line. The platform prioritizes branding, storytelling, and elegant UI/UX over direct e-commerce sales. Featuring clean typography, generous white space, muted tropical hints, and high-contrast imagery to let the rich golden oil shine. It includes an 'About Us' brand story section, flexible product detail templates, external retailer/social CTAs, and a user-friendly content management workflow.

## 2. Tech Stack

- **Framework:** Next.js 15 (App Router, Server Actions, TypeScript)
- **Styling & UI:** Tailwind CSS, shadcn/ui components, Lucide React Icons
- **Database & ORM:** PostgreSQL via Prisma ORM (for managing dynamic product details and brand stories)
- **Validation & Forms:** Zod & React Hook Form
- **Performance & SEO:** Server-Side Rendering (SSR), optimized image handling, and built-in on-page SEO metadata

## 3. Directory Structure

/
├── app/                      # Next.js 15 App Router
│   ├── (brand)/              # Public brand pages (Home, About Us, Products, Contact)
│   ├── admin/                # Simple content management dashboard for future products
│   ├── api/                  # Backend API endpoints (Inquiries, Content Sync)
│   ├── layout.tsx            # Root layout with Tailwind, custom fonts & theme providers
│   └── page.tsx              # Luxury Home Page Hero & Brand Showcase
├── components/               # Shared components
│   ├── ui/                   # shadcn/ui primitives (Buttons, Dialogs, Cards)
│   ├── sections/             # Modular luxury sections (Hero, BrandStory, ProductShowcase, CTA)
│   └── shared/               # Navigation, Footers, Contact Forms
├── lib/                      # Utilities, database connection, and helpers
│   ├── prisma.ts             # Prisma client instance
│   └── validations.ts        # Zod validation schemas
├── prisma/                   # Database Schema and Migrations
│   └── schema.prisma
├── public/                   # Static tropical brand assets, high-res imagery
├── .cursorrules              # AI coding guidelines and rules
└── package.json              # Dependencies and scripts

## 4. Core Setup Steps

1. Clone the repository and install dependencies: `npm install`
2. Configure environment variables in `.env` (Database URL, Site Metadata).
3. Run database migrations: `npx prisma migrate dev`
4. Start the local development server: `npm run dev`
