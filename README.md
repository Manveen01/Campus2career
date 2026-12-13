# Campus2Career

Campus2Career is an internship platform that helps students discover and apply
for opportunities while enabling companies to post roles and manage
applications.

## Features

- Student and company accounts with email OTP sign-in
- Internship listings, applications, and application status tracking
- Student profiles and resume uploads
- Company dashboards, analytics, and reports
- Blog and news pages

## Tech stack

- Node.js, Express, and EJS
- MongoDB with Mongoose
- Cloudinary for persistent resume storage

## Getting started

### Requirements

- Node.js 22 or newer
- MongoDB database
- SMTP account for email OTP sign-in

### Setup

1. Clone this repository.
2. Install dependencies:

   ```sh
   npm ci
   ```

3. Create a `.env` file in the project root and configure the required
   variables:

   ```dotenv
   MONGO_URI=mongodb://127.0.0.1:27017/campus2career
   JWT_SECRET=replace-with-a-long-random-secret
   EMAIL_HOST=smtp.example.com
   EMAIL_PORT=587
   EMAIL_USER=your-smtp-user
   EMAIL_PASS=your-smtp-password
   EMAIL_FROM=Campus2Career <no-reply@example.com>
   APP_URL=http://localhost:3000
   ```

4. Start the server:

   ```sh
   npm start
   ```

5. Visit [http://localhost:3000](http://localhost:3000).

For development with automatic restarts, run `npm run dev`. Never commit
`.env` or real credentials.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Secret used to sign authentication tokens |
| `EMAIL_HOST` | For OTP sign-in | SMTP server hostname |
| `EMAIL_PORT` | For OTP sign-in | SMTP server port |
| `EMAIL_USER` | For OTP sign-in | SMTP account username |
| `EMAIL_PASS` | For OTP sign-in | SMTP account password or app password |
| `EMAIL_FROM` | For OTP sign-in | Sender name and email address |
| `APP_URL` | Recommended | Public base URL used in email links |
| `JWT_EXPIRES_IN` | No | Token lifetime |
| `OTP_EXPIRY_MINUTES` | No | OTP lifetime; defaults to 10 minutes |
| `CLOUDINARY_CLOUD_NAME` | For resume uploads | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | For resume uploads | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | For resume uploads | Cloudinary API secret |
| `NEWS_API_KEY` | No | Enables live news content |
| `PORT` | No | HTTP port; defaults to 3000 locally |

## Tests

Run the complete test suite:

```sh
npm test
```

Run just the unit or integration tests with `npm run test:unit` or
`npm run test:integration`.

## Deploy on Render

This repository includes a Render Blueprint in [`render.yaml`](./render.yaml).

1. In Render, create a new Blueprint from this repository.
2. Set `MONGO_URI` to a reachable MongoDB connection string.
3. Render generates `JWT_SECRET`. Configure the SMTP variables and `APP_URL`
   to enable email sign-in and links.
4. Configure the Cloudinary variables if resume uploads should persist.
5. Deploy the service.

The service uses Render's assigned `PORT` and exposes `/health` as a
database-aware health check. Render's service filesystem is ephemeral, so
configure Cloudinary for persistent resume uploads.
