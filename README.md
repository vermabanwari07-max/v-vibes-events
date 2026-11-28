# V Vibes Events & Services

Full-stack luxury event management website and operations platform for **V Vibes Events & Services** (Jaipur, Rajasthan, India) — *"Creating Experiences. Building Memories."*

## Features

- **Public Website**: Luxury Royal Black, Champagne Gold & Elegant White design with `Cormorant Garamond` + `Plus Jakarta Sans` typography, video hero banner, interactive service vertical explorer, and full mobile responsiveness.
- **Pages**:
  - `/` — Homepage (13 sections including video hero, services, vendor network, gallery, testimonials, FAQs, and live enquiry form)
  - `/about` — Company vision, mission, values, approach, and quality commitments
  - `/events` — 6 Event Management Categories (Weddings, Birthdays, Corporate, Private Parties, Musical & Ghazal Shows, Social & Cultural)
  - `/services` — 6 Complete Event Service Verticals under one roof
  - `/vendors` — Join Our Vendor Network (14-field registration with portfolio upload + admin-approved public vendor directory)
  - `/owners` — Editable leadership / owner profiles
  - `/gallery` — 10-category photo & video gallery with keyboard lightbox and HTML5 video playback
  - `/contact` — Click-to-call numbers (`0141-4014373`, `9314429277`, `8696948897`), WhatsApp integration, Jaipur map, and booking enquiry system
  - `/admin` — Role-based Admin Dashboard (`super_admin`, `manager`, `editor`) for enquiries, booking statuses, vendor approvals, owners, gallery uploads, testimonials, and live site settings
- **SEO & Analytics**: Dynamic `/sitemap.xml`, `/robots.txt`, JSON-LD `EventPlanner` structured data, OpenGraph metadata, and Google Analytics (`NEXT_PUBLIC_GA_MEASUREMENT_ID`) readiness.

## Tech Stack

- **Framework**: Next.js (App Router), React 19, TypeScript, Tailwind CSS v4
- **Database**: Built-in Node.js `node:sqlite` (`data/vvibes.db`) out of the box + optional Supabase integration ([supabase-schema.sql](./supabase-schema.sql))
- **Email**: Optional Nodemailer SMTP acknowledgements
- **Validation & Auth**: Zod schemas, `scrypt` password hashing, HMAC-SHA256 HTTP-only session cookies

## Local Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` (Admin login at `/admin/login`).

> **Deployment Note**: Because this is a full-stack Next.js application with API routes, server-side authentication, and database storage, deploy on a Node/Next.js host such as **Vercel** (rather than static-only GitHub Pages) and configure your environment variables from `.env.example`.
