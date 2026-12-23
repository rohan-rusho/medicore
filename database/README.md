# Database

PostgreSQL 16 is the system of record. The schema is owned by Flyway
migrations in `backend/src/main/resources/db/migration`, applied
automatically when the API starts.

Seed data for demos (sample medicines, a demo branch and users) arrives
with the inventory module in v0.2 and will live in `seed-data/` here.
