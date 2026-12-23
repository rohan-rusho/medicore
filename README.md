# MediCore

**Open-source Healthcare and Pharmacy Management Ecosystem**

[![Backend CI](https://github.com/rohan-rusho/medicore/actions/workflows/backend-ci.yml/badge.svg)](https://github.com/rohan-rusho/medicore/actions/workflows/backend-ci.yml)
[![Web CI](https://github.com/rohan-rusho/medicore/actions/workflows/web-ci.yml/badge.svg)](https://github.com/rohan-rusho/medicore/actions/workflows/web-ci.yml)
[![Android CI](https://github.com/rohan-rusho/medicore/actions/workflows/android-ci.yml/badge.svg)](https://github.com/rohan-rusho/medicore/actions/workflows/android-ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

MediCore connects pharmacies, inventory, sales, prescriptions, suppliers, customers and business analytics in one production-grade platform. It is built and maintained as a long-term open-source project, release by release, the way a real software team ships enterprise software.

**Live project page:** https://rohan-rusho.github.io/medicore/

## Why MediCore

Most pharmacy software is either a basic billing screen or an expensive closed ERP. MediCore aims for the middle: a modern, modular ecosystem with a fast Android point of sale for the counter, a secure Spring Boot API as the single source of truth, and a web dashboard for owners and managers. Medicine search by name, quantity and location tracking, alternative medicine suggestions and expiry control are first-class features, not afterthoughts.

## Architecture

```mermaid
flowchart TB
    subgraph Clients
        POS[Android POS<br/>Kotlin, Jetpack Compose]
        WEB[Admin Dashboard<br/>Next.js, TypeScript]
    end
    API[Spring Boot REST API<br/>Java 21, Spring Security, JWT]
    DB[(PostgreSQL<br/>Flyway migrations)]
    CACHE[(Redis<br/>cache and queues)]
    WS[WebSocket<br/>live updates]
    POS --> API
    WEB --> API
    API --> DB
    API --> CACHE
    API --> WS
```

## Modules

| Module | Features | Status |
| --- | --- | --- |
| Authentication | JWT login, roles, permissions | v0.1 done |
| Inventory | Stock, batch, expiry tracking, medicine search | v0.2 |
| Pharmacy POS | Billing, barcode scanning, receipts | v0.3 |
| Procurement | Supplier management, purchase orders | v0.4 |
| Customers | Profiles, purchase history | v0.4 |
| Employees | Roles, attendance | v0.4 |
| Prescription | Prescription records and history | v0.4 |
| Analytics | Sales, profit, expenses, reports | v0.5 |
| Notifications | Low stock and expiry alerts | v0.5 |
| Multi-branch | Branch synchronisation | v0.6 |
| Administration | Users, settings, audit logs | v0.6 |

## Tech stack

- **Android:** Kotlin, Jetpack Compose, Material 3, MVVM, Retrofit, coroutines (Room and Hilt join in v0.2)
- **Backend:** Java 21, Spring Boot 3, Spring Security, JWT, JPA, Flyway, OpenAPI
- **Database:** PostgreSQL, Redis
- **Web:** Next.js, TypeScript, Tailwind CSS
- **DevOps:** Docker, Docker Compose, GitHub Actions CI for backend, web and Android

## Repository structure

```text
medicore/
├── android/          Kotlin + Jetpack Compose POS app
├── backend/          Spring Boot REST API
├── web/              Next.js admin dashboard
├── database/         Seed data and database notes
├── infrastructure/   Docker and deployment files
├── docs/             Architecture, API, roadmap, project page
└── .github/          CI workflows and issue templates
```

## Quick start

Run the full stack with Docker:

```bash
docker compose up --build
```

- API: http://localhost:8080 (health at `/actuator/health`, docs at `/swagger-ui.html`)
- PostgreSQL: localhost:5432, database `medicore`
- Redis: localhost:6379

Run the web dashboard:

```bash
cd web
npm install
npm run dev
```

Open http://localhost:3000, register an account, and sign in.

Run the backend without Docker (needs PostgreSQL):

```bash
cd backend
mvn spring-boot:run
```

## Roadmap

- [x] **v0.1 Foundation** - monorepo, JWT auth, database schema, Docker, CI, dashboard and Android shells
- [ ] **v0.2 Inventory** - products, categories, stock, batches, expiry dates
- [ ] **v0.3 POS** - barcode scanner, cart, billing, discounts, receipts
- [ ] **v0.4 Business management** - suppliers, purchase orders, customers, employees
- [ ] **v0.5 Dashboard** - analytics, sales reports, profit and inventory insights
- [ ] **v0.6 Enterprise** - multi-branch, synchronisation, audit logs, advanced permissions
- [ ] **v1.0 Production release** - full test coverage, Docker deployment, documentation, security review

Full detail in [docs/roadmap.md](docs/roadmap.md). Architecture notes in [docs/architecture.md](docs/architecture.md). API reference in [docs/api.md](docs/api.md).

## Contributing

Issues and pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) first. Every change keeps CI green for the part it touches.

## License

MIT. See [LICENSE](LICENSE).

Built and maintained by [Md. Rohan Islam](https://github.com/rohan-rusho).
