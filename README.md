# Nayi Soch Ki Nayi Udaan Foundation — Website v1

A first-version MERN-stack NGO website with:
- Responsive React + Vite + Tailwind public website
- Mission pages for Education, River Cleanliness, Gaushala Seva, Anna Seva and Helping Hand
- Honest programme status (no fabricated completed projects or impact statistics)
- Express + MongoDB backend API
- Connected Contact, Get Involved and Donation enquiry forms
- MongoDB-backed contact, volunteer and donation records
- Protected admin workspace for enquiries, donation records, volunteer applications and Excel export
- Protected administrator account with password-change and session-expiry controls

## Important launch notes

This is a development-ready first version, not a live payment-enabled production deployment.
1. Payment gateway is deliberately not hard-coded because the provider is undecided. The donation form currently records an enquiry/pledge, not a completed payment.
2. Do not claim 80G deductions until the valid approval certificate, validity and required particulars have been checked. The website's tax wording is intentionally cautious.
3. The Gaushala location and cow count are not provided, so they are omitted from public content and stored as blank configurable settings.
4. The trust deed records that no movable or immovable property was in the trust's name at the time of execution. Since the Foundation now states that it owns the Gaushala, retain proof of subsequent acquisition/transfer.
5. The deed specifically mentions Namami Ganga and animal/bird protection. Have a legal professional verify that the Yamuna programme and Gaushala operation are covered by the trust's current objects before launch.
6. Replace all placeholder values, create admin credentials securely, configure HTTPS, backups, email provider, domain/DNS and production MongoDB before deployment.

## Requirements
- Node.js 20+
- MongoDB 6+ (local or hosted)

## Setup

### 1. Backend
```bash
cd server
cp .env.example .env
npm install
npm run seed:admin
npm run dev
```
Set `MONGODB_URI` and a random `JWT_SECRET` (32+ characters) in `server/.env`. The example file provides the requested initial `ADMIN_USERNAME` and `ADMIN_PASSWORD`; `ADMIN_EMAIL` is an internal account field and can be changed. The seed command creates the first admin if it does not already exist.

### 2. Frontend
In a second terminal:
```bash
cd client
cp .env.example .env
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally http://localhost:5173).

## Production build
```bash
cd client && npm run build
```
Deploy the `client/dist` folder to a static host and deploy `server` to a Node host.
Set `CLIENT_ORIGIN` and `VITE_API_URL` to the deployed URLs.

## Admin panel

Open `/admin/login` from the website's **Admin Login** navbar link.

Initial development login:
- **Login ID:** `admin123`
- **Password:** `12345678`

The first administrator is created by running `npm run seed:admin` in the `server` folder. The seed script reads `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_EMAIL` and `JWT_SECRET` from `server/.env`; the example environment file contains the requested initial login. If you change those values before seeding, the changed values become the login credentials. The seed script does not reset an existing administrator's password.

After signing in, open **Security** in the admin sidebar and change the initial password. Before any public deployment, replace the initial login values, use a long random `JWT_SECRET` (at least 32 characters), configure a production MongoDB database, HTTPS and a restricted `CLIENT_ORIGIN`. Never commit `.env` files or share the admin credentials.

The admin panel includes:
- Overview dashboard with enquiry, volunteer and donation counts, recent activity and verified contribution totals.
- Enquiry management with search, status updates, detail view and deletion.
- Donation management with search, status tracking, verified receipt/bank reference capture and a complete `.xlsx` Excel export.
- Volunteer application management with review statuses.
- Password change and automatic 8-hour session expiry.

### Public forms and donation handling
- The **Get Involved** form saves volunteer applications in MongoDB and displays them under Admin → Volunteers.
- The **Contact** form saves website messages and displays them under Admin → Enquiries.
- The **Donate** form records a contribution pledge/enquiry and displays it under Admin → Donations.
- The website does **not** collect payments. A donation enquiry is not a completed donation. An administrator should mark a record as **Received** only after independently verifying the funds and entering the bank reference or receipt number.

## API overview
- `GET /api/health`
- `POST /api/auth/login` (Login ID + password; returns an 8-hour JWT)
- `GET /api/public/settings`
- `POST /api/contacts`
- `POST /api/volunteers`
- `POST /api/donations` (pledge/enquiry only; no payment is taken)
- `GET /api/admin/dashboard` (JWT required)
- `GET /api/admin/contacts` / `PATCH /api/admin/contacts/:id` / `DELETE /api/admin/contacts/:id`
- `GET /api/admin/volunteers` / `PATCH /api/admin/volunteers/:id` / `DELETE /api/admin/volunteers/:id`
- `GET /api/admin/donations` / `PATCH /api/admin/donations/:id` / `DELETE /api/admin/donations/:id`
- `GET /api/admin/settings` / `PATCH /api/admin/settings`
- `POST /api/admin/change-password` (JWT required)

## Suggested next production tasks
- Choose and integrate a payment gateway (order creation, signature verification and webhooks).
- Configure transactional email and verified contact details.
- Add role-based admin permissions and audit logs.
- Add verified Gaushala photos, location, animal count and veterinary information.
- Upload official registration and 80G documents after review.
- Add privacy policy review and cookie/analytics consent if analytics are enabled.

## Version 2 content and design update

This version expands the public-facing content for Education, Clean Ganga and Yamuna, and Gaushala & Animal Welfare. Each mission now includes a human-centred explanation of why the issue matters, a long-term vision, the Foundation's proposed approach, detailed programme areas, intended outcomes, ways to participate and a transparency note. Additional content has been added for the Foundation's values, operating principles and other charitable objectives. The visual design now includes a more editorial layout, updated typography, richer cards, improved spacing, responsive grids and refreshed colour treatments.

The website deliberately describes planned programmes as aims rather than completed work. No impact counters, project totals, locations, animal counts or unsupported achievements have been invented. The Ganga/Yamuna content also flags that the Yamuna programme scope should be legally checked against the Trust's registered objects before implementation.
