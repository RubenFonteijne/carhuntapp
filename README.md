# Car Spot – mobile PWA

Spot cars, complete brands (100% per brand = one spot per model), and unlock achievements.

## Stack

- **Backend:** Node.js, Express, MySQL (Prisma), JWT + Google OAuth, file uploads
- **Frontend:** Vite, React, PWA (vite-plugin-pwa), i18n (NL/EN)

## Setup

### 1. MySQL

Create a database (e.g. via phpMyAdmin):

```sql
CREATE DATABASE cargame CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Backend

```bash
cd server
cp .env.example .env
# Edit .env: set DATABASE_URL and JWT_SECRET (e.g. openssl rand -base64 32)
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

Server runs on http://localhost:3001. Optional: set `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL` for Google login.

### 3. Frontend

```bash
cd client
npm install
npm run dev
```

App runs on http://localhost:5173 (proxies /api and /uploads to the server).

### 4. Docker (optioneel)

Alles in één keer met MySQL en de app:

```bash
# Optioneel: .env in projectroot voor overschrijven van defaults
export JWT_SECRET=$(openssl rand -base64 32)
export MYSQL_ROOT_PASSWORD=geheim
export MYSQL_PASSWORD=cargame

docker compose up -d
```

App: http://localhost:3001 (frontend + API). Database wordt aangemaakt; schema wordt bij start met `prisma db push` toegepast.

- **Seed (merken, achievements, admin-user “ruben”):** bij eerste start `RUN_SEED=1` zetten in je omgeving, of later: `docker compose exec app npx prisma db seed`
- **Stoppen:** `docker compose down`
- **Logs:** `docker compose logs -f app`

## Scripts

| Where   | Command        | Description              |
|---------|----------------|--------------------------|
| server  | `npm run dev`  | Start API + watch        |
| server  | `npm run db:seed` | Seed brands/models + achievements |
| client  | `npm run dev`  | Start PWA dev server     |
| client  | `npm run build`| Build for production     |

## Features

- Register / login (email + password or Google)
- Dashboard: brand progress % (spotted models / total models per brand)
- Add spot: photo, brand/model (from list), year, location, wrap/stickers, color, body type, notes
- My spots: list, set one as “featured” (shown on profile)
- Profile: user info, total spots, featured spot(s)
- Achievements: first spot, 10/50/100 spots, 5 brands, 100% brand, 3 brands 100%, streak 7 days, featured, month spotter, night/early bird
- NL/EN language switch

## Database

MySQL, compatible with phpMyAdmin. Schema and migrations via Prisma (`server/prisma/schema.prisma`). Uploaded photos are stored on disk (`server/uploads` by default); paths are relative in DB.
