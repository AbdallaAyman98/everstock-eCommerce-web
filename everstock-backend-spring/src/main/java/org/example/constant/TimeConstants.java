package org.example.constant;

import java.time.Duration;

/**
 * Centralized time-related constants used across the application.
 * All durations are defined here to ensure consistency.
 */
public final class TimeConstants {

    private TimeConstants() {
        // Utility class - prevent instantiation
    }

    /** Maximum time to establish a connection to external services */
    public static final Duration HTTP_CONNECT_TIMEOUT = Duration.ofSeconds(3);

    /** Maximum time to wait for a response from external services */
    public static final Duration HTTP_REQUEST_TIMEOUT = Duration.ofSeconds(5);
}