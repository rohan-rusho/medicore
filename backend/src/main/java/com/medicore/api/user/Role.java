package com.medicore.api.user;

/**
 * Roles a MediCore user can hold. Permissions per role grow with the modules:
 * inventory and POS arrive in v0.2 and v0.3.
 */
public enum Role {
    ADMIN,
    MANAGER,
    PHARMACIST,
    CASHIER
}
