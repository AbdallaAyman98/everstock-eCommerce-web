package org.example.ratelimiter;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import io.github.bucket4j.Bucket;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.example.ApiPaths;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Duration;

@Component
public class RateLimitFilter extends OncePerRequestFilter {

    private static final int TOO_MANY_REQUESTS = 429;

    private final Cache<String, Bucket> clientBuckets;

    private final Bucket globalProductsBucket;
    private final RateLimitConfig rateLimitConfig;

    public RateLimitFilter(RateLimitConfig rateLimitConfig) {
        this.rateLimitConfig = rateLimitConfig;
        this.globalProductsBucket = rateLimitConfig.createGlobalProductsBucket();

        this.clientBuckets = Caffeine.newBuilder()
                .expireAfterAccess(Duration.ofHours(1))
                .maximumSize(50_000)
                .build();
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        Bucket bucket = resolveBucket(request);

        if (bucket.tryConsume(1)) {
            filterChain.doFilter(request, response);
            return;
        }

        sendRateLimitExceededResponse(response);
    }

    private Bucket resolveBucket(HttpServletRequest request) {
        if (isProductsRequest(request)) {
            return globalProductsBucket;
        }

        String key = buildClientRateLimitKey(request);

        return clientBuckets.get(
                key,
                ignored -> rateLimitConfig.createBucket(
                        request.getMethod(),
                        request.getRequestURI()
                )
        );
    }

    private boolean isProductsRequest(HttpServletRequest request) {
        return request.getRequestURI().startsWith(ApiPaths.API_V1_PRODUCTS)
                && "GET".equalsIgnoreCase(request.getMethod());
    }

    private String buildClientRateLimitKey(HttpServletRequest request) {
        return getClientIp(request)
                + ":"
                + request.getMethod()
                + ":"
                + rateLimitConfig.normalizePath(request.getRequestURI());
    }

    private String getClientIp(HttpServletRequest request) {
        String forwardedFor = request.getHeader("X-Forwarded-For");

        if (forwardedFor != null && !forwardedFor.isBlank()) {
            return forwardedFor.split(",")[0].trim();
        }

        String realIp = request.getHeader("X-Real-IP");

        if (realIp != null && !realIp.isBlank()) {
            return realIp;
        }

        return request.getRemoteAddr();
    }

    private void sendRateLimitExceededResponse(
            HttpServletResponse response
    ) throws IOException {
        response.setStatus(TOO_MANY_REQUESTS);
        response.setContentType("application/json");

        response.getWriter().write("""
            {
              "status": 429,
              "code": "RATE_LIMIT_EXCEEDED",
              "message": "Too many requests. Please try again later."
            }
            """);
    }
}