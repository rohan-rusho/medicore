package com.medicore.api.auth.dto;

public record AuthResponse(String accessToken, String tokenType, long expiresInMinutes, UserResponse user) {
}
