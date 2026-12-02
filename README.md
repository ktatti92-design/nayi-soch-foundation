# Nayi Soch Ki Nayi Udaan Foundation — Website v1

A first-version MERN-stack NGO website with:
- Responsive React + Vite + Tailwind public website
- Full English copy for Education, River Cleanliness and Gaushala missions
- Honest programme status (no fabricated completed projects or impact statistics)
- Express + MongoDB backend API
- Contact and volunteer enquiry forms
- Donation page UI and backend-ready donation model
- Admin login scaffold and content/data APIs
- Editable organisation settings for missing contact/Gaushala details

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
Set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` in `server/.env`.
The seed command creates the first admin if it does not already exist.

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

## Admin
Open `/admin/login` and sign in with the credentials configured in `server/.env`.
Do not commit `.env` files. Change the initial admin password after first login.

## API overview
- `GET /api/health`
- `POST /api/auth/login`
- `GET /api/public/settings`
- `POST /api/contacts`
- `POST /api/volunteers`
- `POST /api/donations` (records a donation pledge/enquiry only; no payment is taken)
- `GET /api/admin/dashboard` (JWT required)
- `GET /api/admin/donations` (JWT required)
- `GET /api/admin/contacts` (JWT required)
- `GET /api/admin/volunteers` (JWT required)
- `PATCH /api/admin/settings` (JWT required)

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
