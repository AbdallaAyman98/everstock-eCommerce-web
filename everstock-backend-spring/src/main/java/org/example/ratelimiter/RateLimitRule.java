package org.example.ratelimiter;

import java.time.Duration;

/**
 * Represents a rate limiting rule configuration.
 * Defines the bucket capacity and refill interval for Bucket4j.
 */
public record RateLimitRule(

        int capacity,

        Time refillTime

) {

    public Duration refillDuration() {
        return refillTime.getDuration();
    }
}