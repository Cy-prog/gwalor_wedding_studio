# Gwalior Wedding Photography & Cinematography Agency — Monorepo

A complete, production-ready web application for a wedding storytelling agency based in **Gwalior, Madhya Pradesh, India**.

- **Frontend (`/frontend`)**: React + TypeScript (Vite), Tailwind CSS, Framer Motion (minimal scroll reveals), React Router, `react-i18next` (English + Hindi with Devanagari font support).
- **Backend (`/backend`)**: Spring Boot 3.4 (Java 21, Maven), Spring Security (JWT for `/api/admin/**`), Spring Data JPA, Flyway migrations, PostgreSQL (with local H2 PostgreSQL-mode `dev` profile), OpenPDF quotation generation, pluggable SMTP email notifications, and signed Cloudinary image uploads.

---

## Monorepo Structure

```text
├── frontend/                  # Vite + React + TypeScript + Tailwind CSS
│   ├── public/                # robots.txt, sitemap.xml
│   ├── src/
│   │   ├── api/               # Typed public & admin API clients
│   │   ├── components/        # Header, Footer, OptimizedImage, LiteVideoEmbed, Lightbox, EnquiryForm, SeoHead
│   │   ├── config/siteConfig.ts # Default placeholder branding & contact config
│   │   ├── context/           # PublicDataContext, SiteConfigContext, EnquiryModalContext
│   │   ├── data/seedData.ts   # Initial fallback demo content
│   │   ├── i18n/              # English (en.ts) and Hindi (hi.ts) translations
│   │   └── pages/             # Public pages + lazy-loaded Admin Dashboard (/admin)
│   ├── .env.example
│   └── vercel.json
├── backend/                   # Spring Boot 3.4 + Java 21 + Flyway
│   ├── src/main/resources/
│   │   ├── application.yml
│   │   ├── application-dev.yml
│   │   ├── application-prod.yml
│   │   └── db/migration/      # V1__init.sql, V2__seed_data.sql
│   ├── .env.example
│   └── Dockerfile
├── render.yaml                # Render Blueprint for PostgreSQL + Backend
└── README.md
```

---

## Quick Start (Local Development)

### Prerequisites
- **Node.js 20+** and **npm**
- **Java 21** and **Maven 3.6+**
- **PostgreSQL 15+** (optional for local dev — the `dev` Spring profile uses an embedded file-backed H2 database in PostgreSQL compatibility mode with Flyway migrations so you can run immediately without local DB setup)

### 1. Start the Backend (`/backend`)

Set the first admin account via environment variables (credentials are never hardcoded in source code):

```powershell
# PowerShell (Windows)
$env:ADMIN_USERNAME="studioadmin"
$env:ADMIN_PASSWORD="ChooseAStrongPassword!"
cd backend
mvn spring-boot:run
```

```bash
# macOS / Linux
export ADMIN_USERNAME=studioadmin
export ADMIN_PASSWORD="ChooseAStrongPassword!"
cd backend
mvn spring-boot:run
```

To run locally against a real PostgreSQL instance instead of the `dev` H2 file database:

```bash
export SPRING_PROFILES_ACTIVE=prod
export DATABASE_URL=jdbc:postgresql://localhost:5432/wedding_studio
export DATABASE_USER=postgres
export DATABASE_PASSWORD=your_password
export ADMIN_USERNAME=studioadmin
export ADMIN_PASSWORD="ChooseAStrongPassword!"
mvn spring-boot:run
```

Backend runs on `http://localhost:8080`. Health check: `GET http://localhost:8080/api/public/health`.

### 2. Start the Frontend (`/frontend`)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` and automatically proxies `/api/*` requests to `http://localhost:8080`.

### 3. Run Tests & Production Builds

```bash
# Backend integration tests (Public API, Flyway, JWT Auth, Enquiry, Quotation PDF & Email)
cd backend
mvn test

# Frontend TypeScript check & production build
cd frontend
npm run build
```

---

## Environment Variables

### Backend (`backend/.env.example`)
| Variable | Required | Description |
| --- | --- | --- |
| `SPRING_PROFILES_ACTIVE` | Yes (prod) | `dev` (local H2 PostgreSQL-mode) or `prod` (PostgreSQL) |
| `PORT` | No | Server port (default `8080`) |
| `DATABASE_URL` | Yes (prod) | JDBC URL, e.g. `jdbc:postgresql://host:5432/wedding_studio` |
| `DATABASE_USER` | Yes (prod) | PostgreSQL username |
| `DATABASE_PASSWORD` | Yes (prod) | PostgreSQL password |
| `CORS_ALLOWED_ORIGINS` | Yes (prod) | Comma-separated frontend origins, e.g. `https://your-site.vercel.app` |
| `JWT_SECRET` | Yes (prod) | Random secret string (minimum 32 characters) |
| `ADMIN_USERNAME` | First boot | Username for the seeded initial admin account |
| `ADMIN_PASSWORD` | First boot | Password for the seeded initial admin account (BCrypt-hashed) |
| `ADMIN_FULL_NAME` | No | Display name for the seeded admin (default `Studio Admin`) |
| `CLOUDINARY_CLOUD_NAME` | Optional | Cloudinary cloud name for `/admin` photo uploads |
| `CLOUDINARY_API_KEY` | Optional | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Optional | Cloudinary API secret |
| `CLOUDINARY_FOLDER` | Optional | Folder prefix (default `gwalior-wedding-studio`) |
| `MAIL_ENABLED` | Optional | `true` to send SMTP emails, `false` to preview in server logs |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USERNAME` / `SMTP_PASSWORD` | If mail enabled | SMTP server credentials |
| `MAIL_FROM` / `OWNER_NOTIFICATION_EMAIL` | If mail enabled | Sender address and studio owner email for new enquiry alerts |

### Frontend (`frontend/.env.example`)
| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Yes (prod) | Full HTTPS URL of the deployed Spring Boot backend (leave empty in local dev to use Vite proxy) |

---

## Deployment Guide

### Frontend -> Vercel
1. Import the repository in Vercel and set **Root Directory** to `frontend`.
2. Framework Preset: **Vite** (Build command: `npm run build`, Output directory: `dist`).
3. Add Environment Variable: `VITE_API_BASE_URL=https://<your-render-service>.onrender.com`.
4. `frontend/vercel.json` handles React Router SPA rewrites and immutable caching for `/assets/*`.

### Backend + PostgreSQL -> Render
1. Create a **PostgreSQL** database on Render (or deploy via `render.yaml`).
2. Create a **Web Service** with **Root Directory** set to `backend` and **Runtime** set to **Docker** (uses `backend/Dockerfile`).
3. Set `SPRING_PROFILES_ACTIVE=prod`, `DATABASE_URL=jdbc:postgresql://<render-db-host>:5432/<db-name>`, `DATABASE_USER`, `DATABASE_PASSWORD`.
4. Set `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `CORS_ALLOWED_ORIGINS=https://<your-vercel-domain>.vercel.app`, and Cloudinary / SMTP env vars.
5. Set Health Check Path to `/api/public/health`.

---

## Design & Technical Assumptions
- **No fabricated claims**: All studio details, team bios, client testimonials, and sample wedding stories use clearly marked placeholder text until replaced via `siteConfig.ts` or `/admin`.
- **Enquiry-only pricing**: Packages never display numeric prices publicly; all tiers show `"Price on Enquiry"` / `"पूछताछ पर मूल्य"`, while the owner creates custom INR quotations with PDF & email delivery inside `/admin`.
- **Spam & Upload Protection**: Public enquiry submission enforces honeypot validation, IP rate limiting (max 8 requests / 10 minutes), and Indian 10-digit mobile validation (`^[6-9]\d{9}$`). Image uploads enforce JPEG/PNG/WebP/AVIF MIME types and a 10 MB limit.
- **Local Frontend Build Note**: `frontend/package.json` includes an `overrides` entry for `@rollup/wasm-node` to ensure Vite builds cleanly even on Windows systems with strict Application Control policies on unsigned `.node` binaries.

---

## Client Supply Checklist (Before Going Live)
- [ ] **Agency Name & Wordmark/Logo**: Replace `"Agency Name"` in `siteConfig.ts` and `/admin` → *About & Settings* (and supply SVG/PNG logo if moving beyond text wordmark).
- [ ] **Contact Details**: Final phone number, WhatsApp Business number (`91...`), email address, studio address in Gwalior, and exact Google Maps embed URL.
- [ ] **Social Media Links**: Instagram, YouTube, and Facebook URLs.
- [ ] **Real Portfolio Photos & Stories**: Upload compressed high-res wedding photos via `/admin` → *Stories & Photos* (with alt text, couple stories, locations, and categories).
- [ ] **Wedding Film Links**: Real YouTube/Vimeo links for featured films and stories.
- [ ] **Confirmed Package Inclusions**: Verify/adjust Silver, Gold, Platinum, and Diamond inclusions in `/admin` → *Packages*.
- [ ] **Team Bios & Studio Story**: Update About Us paragraphs, real team member names/photos, and verified years of experience in `/admin` → *About & Settings*.
- [ ] **Client Testimonials**: Replace sample reviews with real verified family testimonials.
- [ ] **Production Accounts**: Cloudinary credentials, SMTP email credentials, domain name (`sitemap.xml` & `robots.txt` URLs), and production `ADMIN_USERNAME` / `ADMIN_PASSWORD`.
