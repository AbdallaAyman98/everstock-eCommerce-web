package org.example.exception;

import java.util.List;
import java.util.Map;

/**
 * Standardized error response body for all API error cases.
 * Used by {@link GlobalExceptionHandler} and its specialized handlers.
 */
public record ApiError(

        int status,

        String code,

        String message,

        Map<String, List<String>> errors

) {}