# Restaurant Management System — Ajitabh Choudhary
Full-stack academic prototype aligned with SRS sections 3.2.1–3.2.5.
Stack: React + Vite, Node.js + Express REST API, MySQL, JWT.

## Setup
1. Install Node.js 20+, MySQL 8+, Git.
2. In MySQL Workbench, run `database/schema.sql`.
3. `cd server && cp .env.example .env`, edit MySQL credentials and JWT_SECRET.
4. `npm install && npm run seed && npm run dev`
5. In a second terminal: `cd client && npm install && npm run dev`
6. Open http://localhost:5173

Demo accounts (all passwords `Rms@12345`):
admin@rms.local (Admin), manager@rms.local (Manager),
cashier@rms.local (Cashier), waiter@rms.local (Waiter), chef@rms.local (Chef).

## Faculty demo sequence
Waiter: create dine-in order and send KOT → Chef: update ticket to Preparing/Ready →
Cashier: generate bill and record cash/UPI/card/wallet payment → Admin: create reservation,
manage menu and inventory → Reports: review order/sales summary.

Payments are recorded as demo entries; no actual gateway is connected. External printers,
SMS/email, QR ordering, delivery platform, offline sync and AI forecasting are not integrated.
See `SRS_TRACEABILITY.md` for requirement mapping.
