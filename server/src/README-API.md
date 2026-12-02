# API notes

Donation submission currently creates a record with `status: enquiry`. It does not create a payment order or accept money. Add a provider adapter only after the Foundation chooses a payment provider and completes onboarding. The adapter must verify payment status server-side and validate webhook signatures before changing a donation record to paid.

Recommended future collections: payment orders, receipts, programme initiatives, gallery media and uploaded compliance documents. Use private access controls for donor details and do not expose donor personal data through public endpoints.
