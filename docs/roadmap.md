# MediCore roadmap

MediCore is maintained release by release. Each release is a complete,
tested slice: database migration, API, screens, docs and changelog.

## v0.1 Foundation (done, 2026-12-23)

- Monorepo structure, Docker Compose, CI for backend, web and Android
- JWT authentication with role-based users
- Flyway schema, OpenAPI documentation
- Dashboard and Android app shells with working sign-in

## v0.2 Inventory

- Products and categories with generic name, brand, strength and form
- Stock with batch numbers and expiry dates, location tracking
- Medicine search by name with alternative suggestions
- Low stock and near-expiry lists
- Android: Room caching and Hilt dependency injection

## v0.3 Pharmacy POS

- Cart, billing, discounts and printed receipts
- Barcode scanning on Android
- Stock deduction with batch selection (nearest expiry first)
- Daily sales summary

## v0.4 Business management

- Suppliers and purchase orders with goods receiving
- Customers with purchase history
- Employees with roles and attendance
- Prescription records linked to sales

## v0.5 Dashboard and analytics

- Sales, profit and expense reports with charts
- Inventory insights: fast movers, dead stock, expiry risk
- Disease-wise medicine recommendations
- Low stock and expiry notifications

## v0.6 Enterprise

- Multi-branch support with branch synchronisation
- Audit logs for sensitive actions
- Advanced permissions per module
- WebSocket live updates for stock and sales

## v1.0 Production release

- Full automated test coverage across backend, web and Android
- Docker deployment guide and security review
- Screenshots, demo data and complete documentation
