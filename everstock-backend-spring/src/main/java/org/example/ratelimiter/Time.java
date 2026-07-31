package org.example.ratelimiter;

import java.time.Duration;

/**
 * Common time durations used in rate limiting rules.
 * Makes rules more readable and centralized.
 */
public enum Time {

    ONE_MINUTE(Duration.ofMinutes(1)),
    FIVE_MINUTES(Duration.ofMinutes(5)),
    ONE_HOUR(Duration.ofHours(1));

    private final Duration duration;

    Time(Duration duration) {
        this.duration = duration;
    }

    public Duration getDuration() {
        return duration;
    }
}