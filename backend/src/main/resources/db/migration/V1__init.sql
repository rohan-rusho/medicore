-- MediCore v0.1 foundation schema.
-- Users with role-based access. Inventory, sales and the remaining modules
-- arrive in later migrations (V2 onwards) following the roadmap.

CREATE TABLE users (
    id            UUID PRIMARY KEY,
    full_name     VARCHAR(120) NOT NULL,
    email         VARCHAR(190) NOT NULL UNIQUE,
    password_hash VARCHAR(100) NOT NULL,
    role          VARCHAR(30)  NOT NULL
        CHECK (role IN ('ADMIN', 'MANAGER', 'PHARMACIST', 'CASHIER')),
    enabled       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at    TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE INDEX idx_users_email ON users (email);
