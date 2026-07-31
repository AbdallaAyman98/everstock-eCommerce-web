package org.example.ratelimiter;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import org.springframework.stereotype.Component;

import java.util.Map;

@Component
public class RateLimitConfig {

    private static final Map<String, RateLimitRule> RULES = Map.ofEntries(
            // Auth
            Map.entry("POST:/auth/login", new RateLimitRule(5, Time.ONE_MINUTE)),
            Map.entry("POST:/auth/register", new RateLimitRule(200, Time.ONE_HOUR)),
            Map.entry("POST:/auth/refresh", new RateLimitRule(75, Time.ONE_MINUTE)),
            Map.entry("POST:/auth/logout", new RateLimitRule(30, Time.ONE_MINUTE)),
            Map.entry("GET:/auth/me", new RateLimitRule(120, Time.ONE_MINUTE)),

            // Profile availability
            Map.entry("GET:/profiles/exists/username", new RateLimitRule(60, Time.ONE_MINUTE)),
            Map.entry("GET:/profiles/exists/email", new RateLimitRule(60, Time.ONE_MINUTE)),

            // Products
            Map.entry("GET:/products", new RateLimitRule(500, Time.ONE_MINUTE)),
            Map.entry("GET:/categories", new RateLimitRule(300, Time.ONE_MINUTE)),

            // Cart
            Map.entry("GET:/cart", new RateLimitRule(120, Time.ONE_MINUTE)),
            Map.entry("POST:/cart/items", new RateLimitRule(60, Time.ONE_MINUTE)),
            Map.entry("PATCH:/cart/items", new RateLimitRule(60, Time.ONE_MINUTE)),
            Map.entry("DELETE:/cart/items", new RateLimitRule(60, Time.ONE_MINUTE)),
            Map.entry("DELETE:/cart", new RateLimitRule(30, Time.ONE_MINUTE)),

            // Checkout
            Map.entry("POST:/checkout", new RateLimitRule(5, Time.ONE_MINUTE)),
            Map.entry("POST:/checkout/details", new RateLimitRule(10, Time.ONE_MINUTE)),
            Map.entry("GET:/checkout/promo", new RateLimitRule(60, Time.ONE_MINUTE)),

            // Payments
            Map.entry("POST:/payments", new RateLimitRule(10, Time.ONE_MINUTE)),

            // Orders
            Map.entry("GET:/orders/my-orders", new RateLimitRule(60, Time.ONE_MINUTE)),
            Map.entry("GET:/orders", new RateLimitRule(60, Time.ONE_MINUTE))
    );

    private static final RateLimitRule DEFAULT_RULE =
            new RateLimitRule(100, Time.ONE_MINUTE);

    public Bucket createBucket(String method, String path) {
        RateLimitRule rule = resolveRule(method, path);

        return Bucket.builder()
                .addLimit(Bandwidth.builder()
                        .capacity(rule.capacity())
                        .refillGreedy(
                                rule.capacity(),
                                rule.refillDuration()
                        )
                        .build())
                .build();
    }

    public Bucket createGlobalProductsBucket() {
        return Bucket.builder()
                .addLimit(Bandwidth.builder()
                        .capacity(2000)
                        .refillGreedy(
                                2000,
                                Time.ONE_MINUTE.getDuration()
                        )
                        .build())
                .build();
    }

    private RateLimitRule resolveRule(String method, String path) {
        String normalizedPath = normalizePath(path);
        String key = method.toUpperCase() + ":" + normalizedPath;

        return RULES.entrySet().stream()
                .filter(entry -> key.startsWith(entry.getKey()))
                .map(Map.Entry::getValue)
                .findFirst()
                .orElse(DEFAULT_RULE);
    }

    public String normalizePath(String path) {
        String normalized = path;

        if (normalized.startsWith("/api/v1")) {
            normalized = normalized.substring("/api/v1".length());
        }

        if (normalized.matches("^/cart/items/\\d+$")) {
            return "/cart/items";
        }

        if (normalized.matches("^/payments/[a-fA-F0-9\\-]+/pay$")) {
            return "/payments";
        }

        if (normalized.matches("^/orders/\\d+$")) {
            return "/orders";
        }

        if (normalized.startsWith("/checkout/promo/")) {
            return "/checkout/promo";
        }

        if (normalized.startsWith("/profiles/exists/username/")) {
            return "/profiles/exists/username";
        }

        if (normalized.startsWith("/profiles/exists/email/")) {
            return "/profiles/exists/email";
        }

        return normalized;
    }
}