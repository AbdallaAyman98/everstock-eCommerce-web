package org.example.filter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.example.entity.User;
import org.example.repository.UserRepository;
import org.example.security.JwtService;
import org.example.utilities.Logger;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final String AUTHORIZATION_HEADER = "Authorization";
    private static final String BEARER_PREFIX = "Bearer ";

    private final JwtService jwtService;
    private final UserRepository userRepository;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            UserRepository userRepository
    ) {
        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        logRequest(request);

        Optional<String> token = extractBearerToken(request);

        if (token.isEmpty()) {
            filterChain.doFilter(request, response);
            return;
        }

        try {
            authenticateRequest(request, token.get());
        } catch (Exception ex) {
            rejectRequest(request, response, ex);
            return;
        }

        filterChain.doFilter(request, response);
    }

    private Optional<String> extractBearerToken(
            HttpServletRequest request
    ) {
        String authHeader =
                request.getHeader(AUTHORIZATION_HEADER);

        Logger.info("Authorization header: " + authHeader);

        if (authHeader == null ||
                !authHeader.startsWith(BEARER_PREFIX)) {

            Logger.info("No Bearer token found");
            return Optional.empty();
        }

        String token =
                authHeader.substring(BEARER_PREFIX.length()).trim();

        if (token.isEmpty()) {
            Logger.info("Bearer token is empty");
            return Optional.empty();
        }

        Logger.info(
                "Token prefix: "
                        + token.substring(
                        0,
                        Math.min(20, token.length())
                )
        );

        return Optional.of(token);
    }

    private void authenticateRequest(
            HttpServletRequest request,
            String token
    ) {
        Logger.info("Bearer token detected");

        validateAccessToken(token);

        UUID userId =
                jwtService.extractUserId(token);

        Logger.info("Extracted user id: " + userId);

        User user =
                getValidUser(userId);

        UsernamePasswordAuthenticationToken authentication =
                createAuthenticationToken(request, user);

        SecurityContextHolder.getContext()
                .setAuthentication(authentication);

        Logger.info(
                "Successfully authenticated user: "
                        + user.getUserId()
                        + " with role: "
                        + user.getRole()
        );
    }

    private void validateAccessToken(String token) {
        if (!jwtService.isAccessToken(token)) {
            throw new IllegalArgumentException(
                    "Token is not an access token"
            );
        }
    }

    private User getValidUser(UUID userId) {
        User user = userRepository
                .findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "User not found: " + userId
                        )
                );

        if (!user.isEnabled()) {
            throw new IllegalArgumentException(
                    "User is disabled: " + userId
            );
        }

        return user;
    }

    private UsernamePasswordAuthenticationToken createAuthenticationToken(
            HttpServletRequest request,
            User user
    ) {
        List<GrantedAuthority> authorities =
                List.of(
                        new SimpleGrantedAuthority(
                                "ROLE_" + user.getRole().name()
                        )
                );

        Logger.info(
                "Creating authentication with authorities: "
                        + authorities
        );

        UsernamePasswordAuthenticationToken authentication =
                new UsernamePasswordAuthenticationToken(
                        user.getUserId(),
                        null,
                        authorities
                );

        authentication.setDetails(
                new WebAuthenticationDetailsSource()
                        .buildDetails(request)
        );

        return authentication;
    }

    private void rejectRequest(
            HttpServletRequest request,
            HttpServletResponse response,
            Exception ex
    ) {
        SecurityContextHolder.clearContext();

        Logger.error(
                "JWT authentication failed for "
                        + request.getMethod()
                        + " "
                        + request.getRequestURI()
        );

        Logger.error(ex.getMessage());

        response.setStatus(
                HttpServletResponse.SC_UNAUTHORIZED
        );
    }

    private void logRequest(HttpServletRequest request) {
        Logger.info(
                "Processing request: "
                        + request.getMethod()
                        + " "
                        + request.getRequestURI()
        );
    }
}