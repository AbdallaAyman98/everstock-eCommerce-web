package org.example.exception;

/**
 * Standardized success response wrapper for all API endpoints.
 * Generic type <T> represents the payload/data returned with the response.
 */
public record ApiSuccess<T>(

        int status,

        String code,

        String message,

        T data

) {}