# MediCore API

Base URL for local development: `http://localhost:8080`
Interactive documentation: `/swagger-ui.html` (OpenAPI at `/v3/api-docs`)

All responses are JSON. Errors use one format everywhere:

```json
{
  "timestamp": "2026-12-23T13:40:00Z",
  "status": 400,
  "error": "Bad Request",
  "messages": ["email: must be a well-formed email address"]
}
```

## Authentication (v0.1)

### POST /api/v1/auth/register

Creates an account and returns an access token.

```json
{ "fullName": "Your Name", "email": "you@pharmacy.example", "password": "at-least-8-chars", "role": "PHARMACIST" }
```

`role` is optional and defaults to `PHARMACIST`. Roles: `ADMIN`, `MANAGER`,
`PHARMACIST`, `CASHIER`. Returns `201` with the auth response, or `409` if
the email is already registered.

### POST /api/v1/auth/login

```json
{ "email": "you@pharmacy.example", "password": "your-password" }
```

Returns `200` with the auth response, or `401` for invalid credentials.

### Auth response

```json
{
  "accessToken": "eyJhbGciOi...",
  "tokenType": "Bearer",
  "expiresInMinutes": 720,
  "user": { "id": "...", "fullName": "Your Name", "email": "you@pharmacy.example", "role": "PHARMACIST" }
}
```

### GET /api/v1/auth/me

Requires `Authorization: Bearer <accessToken>`. Returns the current user.

## Health

`GET /actuator/health` returns the service health for Docker and uptime
checks.

## Coming next

Inventory endpoints (`/api/v1/products`, `/api/v1/stock`) arrive in v0.2,
POS sales in v0.3. See [roadmap.md](roadmap.md).
