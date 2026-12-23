# Changelog

All notable changes to MediCore are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
semantic versioning.

## [Unreleased]

## [0.1.0] - 2026-12-23

### Added

- Monorepo foundation: `android/`, `backend/`, `web/`, `database/`,
  `infrastructure/`, `docs/` and `.github/` structure.
- Spring Boot 3 REST API on Java 21 with stateless JWT authentication:
  register, login and current-user endpoints, role-based users
  (ADMIN, MANAGER, PHARMACIST, CASHIER), BCrypt password hashing,
  validation and a consistent error response format.
- PostgreSQL schema managed by Flyway (`V1__init.sql`), Redis in the stack.
- Docker Compose for PostgreSQL, Redis and the backend, plus a backend
  Dockerfile.
- Next.js admin dashboard shell with landing page, login and dashboard,
  wired to the API.
- Android POS app shell in Kotlin and Jetpack Compose with login and
  dashboard screens, Retrofit API client.
- GitHub Actions CI for backend (Maven tests), web (Next.js build) and
  Android (Gradle debug build).
- Premium README, architecture, API and roadmap documentation, and a
  GitHub Pages project page.
