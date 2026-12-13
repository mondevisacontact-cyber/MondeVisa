# MondeVisa

A responsive visa consultancy platform with a React/Vite frontend and a Node/Express/Mongoose REST API. The site provides public destination discovery, JWT accounts, personal enquiries, and a protected admin workspace.

## Project structure

```text
VISA WEB/
├── frontend/
│   ├── public/favicon.svg
│   └── src/
│       ├── components/ (brand, navigation, footer, route guards)
│       ├── context/ (authentication)
│       ├── pages/ (home, auth, countries, dashboard, admin)
│       ├── services/ (Axios API client)
│       ├── App.jsx, main.jsx, style.css
├── backend/
│   ├── config/ (MongoDB)
│   ├── controllers/ (auth, countries, enquiries, admin)
│   ├── middleware/ (JWT authorization, centralized errors)
│   ├── models/ (User, Country, Enquiry)
│   ├── routes/ (REST API)
│   ├── utils/ (seed countries, create admin)
│   └── server.js
├── .env.example
└── README.md
```

## Requirements

Node.js 20+ and an accessible MongoDB Atlas cluster (or a local MongoDB server).

## Install and configure

1. Copy the root `.env.example` to `backend/.env` and fill in the MongoDB connection string and a long, random `JWT_SECRET`. Keep this file private.
2. Install dependencies from the project root:

   ```bash
   npm install
   npm run install:all
   ```

3. Edit `backend/.env` and set `CLIENT_URL=http://localhost:5173`. Paste the full Atlas connection string on the `MONGODB_URI=` line, replacing the username, password and cluster placeholders. The example database name is `mondevisa`. In Atlas, create a database user and allow your development IP in Network Access.
4. Populate the initial 27 destination records:

   ```bash
   npm run seed:countries --prefix backend
   ```

5. Create or reset an administrator. Set `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD` of at least 12 characters in `backend/.env`, then run:

   ```bash
   npm run seed:admin --prefix backend
   ```

6. Run both applications from the root:

   ```bash
   npm run dev
   ```

The frontend runs at `http://127.0.0.1:5173` (or the next available Vite port); the API runs at `http://127.0.0.1:5002` (`/api/health` is a health check). To use a deployed API, set `VITE_API_URL` in `frontend/.env` to its `/api` URL and set the backend `CLIENT_URL` to the frontend origin.

### Temporary run without MongoDB

You can start the frontend and API without configuring Atlas by running `npm run dev`. The landing site, all 27 built-in destination cards and detail pages, and `/api/health` work without MongoDB. Accounts, enquiries, admin data and saved country edits require the database.

## Atlas setup

In MongoDB Atlas, create a project and cluster, add a database user, and authorize the development machine's IP. Copy the Atlas Node.js connection URI into `backend/.env` as `MONGODB_URI=...`; replace its username and password placeholders. If the password contains reserved URL characters, URL-encode it. Do not commit database credentials or JWT secrets. Production deployments should configure a restricted network allowlist, HTTPS, a strong secret, and an exact frontend origin.

## Public-page prerendering

- `npm run build --prefix frontend` builds the Vite assets and prerenders the homepage, country listing, active MongoDB country pages, Privacy Policy, and Terms. The build requires the existing `MONGODB_URI` and fails if it cannot connect or finds no active countries. It reads public Country fields only; connection strings are not written to generated HTML or bundles.
- On Render, `MONGODB_URI` must be present in the web service environment during the build. The Atlas database user needs read access to the Country collection, and Atlas Network Access must allow the outbound IP ranges shown for the Render service. A blocked connection stops deployment rather than publishing an incomplete prerender set.
- To refresh generated pages after an admin country add, edit, or delete, configure `MONDEVISA_DEPLOY_HOOK_URL` in Render’s server Environment settings with the service’s secret Deploy Hook URL. It is optional and must never be added to frontend variables or source control. Country CRUD remains successful if the hook is missing or fails; in that case, use Render **Manual Deploy → Deploy latest commit** to regenerate the pages and sitemap from current MongoDB records.
- Private login, signup, dashboard, and admin routes are not prerendered. They continue to use the browser renderer and existing authentication guards.

## Privacy, terms, and enquiry emails

- Public policy pages are available at `/privacy-policy` and `/terms`; the footer links to both. New account registration requires a checkbox acknowledgement and stores the policy version and acceptance timestamp.
- Enquiry acknowledgements to customers and new-enquiry alerts to `info@mondevisa.com` use the Resend email API over HTTPS, which works with Render's Free web service. Set `RESEND_API_KEY` in Render's Environment settings, and use a sender address on a domain verified in Resend via `RESEND_FROM_EMAIL`.
- Titan remains the mailbox for receiving mail at `info@mondevisa.com`; it is not used for outbound website notifications because Render Free blocks SMTP ports. Keep Titan's MX records in GoDaddy. Follow Resend's current DNS instructions to verify the sending domain; if its SPF instruction conflicts with the existing SPF TXT record, merge the SPF mechanisms into one record rather than adding a second SPF record.
- Until the Resend API key and sender domain are configured, enquiries will still be saved, but notification emails will not be sent.

## Features

- MondeVisa responsive marketing site, custom globe-and-flight mark, favicon, destination discovery and detail pages.
- 27 seedable destination records across Europe, Asia, North America, Oceania and Africa. Country availability and visa categories can be edited by administrators.
- Account registration and login, bcrypt password hashes, JWT authorization, rate-limited authentication, and separate user/admin access.
- Profile view/edit API; personal enquiry form with account-prefilled details, validation, unique reference, persisted status, and enquiry history.
- Admin statistics, searchable enquiry inbox, status updates and notes API, user list/search, and destination create/edit/delete tools.
- Helmet security headers, request size limit, CORS configuration, validation, centralized errors and MongoDB unique constraints.

Country and visa information is general guidance only. Immigration eligibility, requirements, categories and decisions are set by official authorities and depend on the applicant's circumstances. MondeVisa does not guarantee visa outcomes.

## Main REST endpoints

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET/PUT /api/users/profile`
- `GET /api/countries`, `GET /api/countries/:id`
- `POST /api/enquiries`, `GET /api/enquiries/my-enquiries`, `GET /api/enquiries/:id`
- Admin protected: `GET /api/admin/dashboard`, `GET /api/admin/enquiries`, `PUT /api/admin/enquiries/:id`, `GET /api/admin/users`, `GET/POST /api/admin/countries`, `PUT/DELETE /api/admin/countries/:id`
