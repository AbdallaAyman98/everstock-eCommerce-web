package org.example.entity;

public record LoginResult(
        String accessToken,
        String refreshToken
) {}