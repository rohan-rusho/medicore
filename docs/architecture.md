# MediCore architecture

MediCore is a modular monorepo. One Spring Boot API is the single source of
truth; the Android POS and the Next.js dashboard are clients of that API.
Modules arrive release by release (see [roadmap.md](roadmap.md)), each with
its own database migration, API endpoints, screens and tests.

```mermaid
flowchart TB
    subgraph Clients
        POS[Android POS<br/>Kotlin, Jetpack Compose, Material 3]
        WEB[Admin Dashboard<br/>Next.js, TypeScript, Tailwind]
    end
    API[Spring Boot REST API<br/>Java 21, Spring Security, JWT]
    DB[(PostgreSQL 16<br/>Flyway migrations)]
    CACHE[(Redis 7<br/>cache and queues)]
    POS -->|HTTPS + JWT| API
    WEB -->|HTTPS + JWT| API
    API --> DB
    API --> CACHE
```

## Principles

- **API first.** Every feature is an API endpoint with validation, tests and
  OpenAPI documentation before it gets a screen.
- **Schema by migration.** Flyway owns the database schema. Hibernate runs
  in `validate` mode, so entities and migrations can never drift silently.
- **Stateless auth.** JWT access tokens, BCrypt password hashing, role-based
  users (ADMIN, MANAGER, PHARMACIST, CASHIER). No server sessions.
- **Offline-ready POS.** The Android app is designed for the counter: fast
  search and billing first, with Room caching joining in v0.2.
- **CI for every part.** Backend tests, web build and Android build run on
  every push that touches them.

## Layout

| Path | Contents |
| --- | --- |
| `backend/` | Spring Boot API (`com.medicore.api`), Flyway migrations in `src/main/resources/db/migration` |
| `web/` | Next.js dashboard, API client in `lib/api.ts` |
| `android/` | Kotlin Compose POS app (`com.medicore.pos`) |
| `database/` | Seed data notes |
| `infrastructure/` | Docker and deployment notes |
| `docs/` | Architecture, API, roadmap and the project page |

## Configuration

The API reads its configuration from environment variables with local
defaults: `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`,
`SPRING_DATASOURCE_PASSWORD`, `SPRING_DATA_REDIS_HOST`,
`MEDICORE_JWT_SECRET` and `MEDICORE_JWT_EXPIRATION_MINUTES`. The dashboard
reads `NEXT_PUBLIC_API_URL`. Never commit real secrets; the defaults in
this repo are for local development only.
