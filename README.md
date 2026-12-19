# Inso Theme — Next.js Setup Guide

---

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create a `.env.local` file in the project root:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/inso-theme
SESSION_SECRET=replace-with-a-long-random-secret-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000/
```

| Variable | Purpose |
| :--- | :--- |
| `MONGODB_URI` | Local MongoDB or Atlas URI (use a new DB name per theme) |
| `SESSION_SECRET` | Secret key used to sign & verify admin login cookies |
| `NEXT_PUBLIC_SITE_URL` | Base URL of the site |

### 3. Run the App

```bash
# Development
npm run dev

# Production
npm run build && npm run start
```

| Route | URL |
| :--- | :--- |
| Website | `http://localhost:3000` |
| Admin Panel | `http://localhost:3000/admin` |

---

## Setting Up a New Theme

1. **Database** — Change the DB name in `MONGODB_URI` so data stays separate from other themes.
2. **Styles** — Update `src/styles/public/` (`global.css`, `base.css`, `fonts.css`).
3. **Components & Pages** — Customize `src/components/` (`Header.tsx`, `Footer.tsx`, `BannerSlider.tsx`, `OverviewSection.tsx`, `ThankYouClient.tsx`) and `src/app/(public)/`.
4. **Assets** — Replace logos, banners, and images inside `public/`.
5. **Admin Content** — Log in to `/admin` to update Site Settings, SMTP/Email, Tracking Scripts, Thank You Message, and Banners.

---

## Default Login (`/admin`)

> Default settings and admin accounts are auto-seeded on first run (`src/lib/seed.ts`).

**Sales Admin**
- **Username:** `insosalesadmin`
- **Password:** `Admin@2027`
