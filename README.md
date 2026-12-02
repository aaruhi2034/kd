# K.D. Computer Institute - MERN website

MongoDB + Express + React (Vite) + Node.js. Same design as the HTML version (white, simple, no animation).

## Folders
- `client/`  React frontend (public website + `/admin` panel)
- `server/`  Express API, MongoDB (Mongoose), JWT admin login, image upload

## Setup
1. Install Node.js 18+ and MongoDB (local) or create a free MongoDB Atlas database.
2. `npm run install:all`
3. `cp server/.env.example server/.env` and edit it:
   - `MONGODB_URI` - your MongoDB connection string
   - `JWT_SECRET` - a long random string
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` - your admin login (created on first start; use a strong password)
4. First start fills the database with the 20 courses, institute info (director/MD numbers, address) and demo gallery placeholders.

## Run (development)
Two terminals:
- `npm run dev:server`  -> API on http://localhost:5000
- `npm run dev:client`  -> website on http://localhost:5173 (proxies /api to the server)

Admin panel: http://localhost:5173/admin

## Run (production, one server)
    npm run build
    npm start
Open http://localhost:5000 . The Express server serves the built React app and the API together.
Set `NODE_ENV=production`, a strong `JWT_SECRET`, and serve behind HTTPS.

## API summary
Public: `GET /api/courses`, `GET /api/courses/:slug`, `GET /api/gallery`, `GET /api/institute`, `POST /api/enquiries` (rate limited)
Admin (Bearer token from `POST /api/auth/login`): enquiries list/stats/status/delete, courses create/update/delete, gallery upload/delete, institute update.

## Notes
- Fees, durations and accreditation are intentionally not shown anywhere.
- Hero/building/logo images come from the design mockup (AI-made demo). Replace files in `client/src/assets/` and upload real photos in Admin > Gallery.
- Uploaded gallery photos are stored in `server/uploads/`. On hosts with temporary disk (some free plans) use the image URL option or add cloud storage.
- Admin password can be changed only by editing the database or deleting the admin document and restarting with new `ADMIN_*` values.
