# Infrastructure

Local development runs the whole stack with Docker Compose from the repo
root:

```bash
docker compose up --build
```

That starts PostgreSQL, Redis and the backend API. The backend image is
built from `backend/Dockerfile` (multi-stage Maven build, JRE runtime,
non-root user).

Production deployment notes (reverse proxy, TLS, backups, managed
PostgreSQL) are part of the v1.0 release.
