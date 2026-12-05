# API notes

## Public submission endpoints

- `POST /api/contacts` saves website contact messages.
- `POST /api/volunteers` saves Get Involved applications.
- `POST /api/donations` saves donation enquiries/pledges only; it does not take payment.

## Admin endpoints

All `/api/admin/*` routes require `Authorization: Bearer <JWT>`. The token expires after 8 hours.

- `GET /api/admin/dashboard` returns totals and recent activity.
- `GET`, `PATCH`, `DELETE /api/admin/contacts` manage contact enquiries.
- `GET`, `PATCH`, `DELETE /api/admin/volunteers` manage volunteer applications.
- `GET`, `PATCH`, `DELETE /api/admin/donations` manage donation enquiries.
- `POST /api/admin/change-password` changes the current administrator password and invalidates earlier sessions.
- `GET`, `PATCH /api/admin/settings` read and update allowed organisation settings.

List endpoints accept `q`, `status`, `page` and `limit` query parameters.

## Donation integrity

A donation form submission is not a payment. The record starts with `status: enquiry`. An administrator may mark it as `received` only after independently verifying the contribution and entering a bank reference or receipt number. No payment gateway is configured. If a gateway is added later, verify payment status server-side and validate webhook signatures before changing any record to received.

Keep donor details private. Use HTTPS, a production MongoDB deployment with backups, a long random `JWT_SECRET`, a restricted `CLIENT_ORIGIN`, and changed administrator credentials before launch.
