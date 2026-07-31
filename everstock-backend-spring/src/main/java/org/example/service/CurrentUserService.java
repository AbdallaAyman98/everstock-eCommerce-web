package org.example.service;

import jakarta.servlet.http.HttpServletRequest;
import org.example.exception.InvalidTokenException;
import org.example.security.JwtService;
import org.example.utilities.Logger;
import org.springframework.stereotype.Service;

import java.util.UUID;

/**
 * Service to extract the current authenticated user ID from the request.
 * Relies on the JWT token present in the Authorization header.
 */
@Service
public class CurrentUserService {

    private static final String BEARER_PREFIX = "Bearer ";

    private final JwtService jwtService;

    public CurrentUserService(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    /**
     * Extracts the user ID from the JWT token in the Authorization header.
     */
    public UUID getUserId(HttpServletRequest request) {
        String authHeader = request.getHeader("Authorization");

        Logger.info("Authorization Header: " + authHeader);

        if (authHeader == null || !authHeader.startsWith(BEARER_PREFIX)) {
            throw new InvalidTokenException("Access token is missing");
        }

        String token = authHeader.substring(7);

        if (!jwtService.isTokenValid(token)) {
            throw new InvalidTokenException("Invalid access token");
        }

        return jwtService.extractUserId(token);
    }
}