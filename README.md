# Campus2Career

## Run locally

Use Node.js 22 or newer and a MongoDB database.

1. Install dependencies with `npm ci`.
2. Create a `.env` file containing `MONGO_URI` and `JWT_SECRET`.
3. Start the app with `npm start` (or `npm run dev` while developing).
4. Open `http://localhost:3000`.

`JWT_EXPIRES_IN` and `OTP_EXPIRY_MINUTES` are optional. OTP sign-in requires
SMTP settings: `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`, and
`EMAIL_FROM`. Set `APP_URL` to the public app URL for links in email. Configure
`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` for
persistent resume uploads; `NEWS_API_KEY` enables live news content.

## Deploy on Render

Create a Blueprint from this repository and use the included `render.yaml`.
Set `MONGO_URI` to a reachable MongoDB connection string in the Render
dashboard and allow Render's outbound connections in the database network
access settings. Render generates `JWT_SECRET` automatically. Configure the
SMTP variables and `APP_URL` for sign-in emails, and Cloudinary variables for
persistent resume uploads. `NEWS_API_KEY` is only needed for live news content.

The service listens on Render's assigned `PORT` and exposes `/health` as its
database-aware health check. Uploaded files should use the configured
Cloudinary storage because Render's service filesystem is not persistent.
