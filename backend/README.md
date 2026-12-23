# MediCore backend

Spring Boot 3 REST API on Java 21. Stateless JWT authentication,
role-based users, Flyway-managed PostgreSQL schema, OpenAPI docs.

## Run

With Docker from the repo root: `docker compose up --build`

Without Docker (needs PostgreSQL on localhost:5432, database `medicore`):

```bash
mvn spring-boot:run
```

## Test

```bash
mvn test
```

Tests run on H2 with Flyway disabled and Hibernate creating the schema,
so no local database is needed.

## Configuration

Environment variables: `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`,
`SPRING_DATASOURCE_PASSWORD`, `SPRING_DATA_REDIS_HOST`,
`MEDICORE_JWT_SECRET`, `MEDICORE_JWT_EXPIRATION_MINUTES`, `SERVER_PORT`.

API reference: [../docs/api.md](../docs/api.md). Swagger UI at
`/swagger-ui.html` when running.
