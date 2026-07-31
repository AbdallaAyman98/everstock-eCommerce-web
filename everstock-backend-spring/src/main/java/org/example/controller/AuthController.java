package org.example.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.example.dtos.request.LoginRequestDto;
import org.example.dtos.request.RegisterRequestDto;
import org.example.dtos.response.CurrentUserResponseDto;
import org.example.dtos.response.LoginResponseDto;
import org.example.entity.LoginResult;
import org.example.exception.ApiSuccess;
import org.example.properties.JwtProperties;
import org.example.service.AuthService;
import org.example.service.CurrentUserService;
import org.example.utilities.Logger;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

import static org.example.ApiPaths.API_V1_AUTH;

@RestController
@RequestMapping(API_V1_AUTH)
public class AuthController {

    /** Cookie name for the refresh token */
    private static final String REFRESH_TOKEN_COOKIE_NAME = "refreshToken";

    private final AuthService authService;
    private final JwtProperties jwtProperties;
    private final CurrentUserService currentUserService;

    public AuthController(
            AuthService authService,
            JwtProperties jwtProperties,
            CurrentUserService currentUserService) {
        this.authService = authService;
        this.jwtProperties = jwtProperties;
        this.currentUserService = currentUserService;
    }

    @PostMapping("/register")
    public ResponseEntity<ApiSuccess<Void>> register(
            @Valid @RequestBody RegisterRequestDto incomingRequest) {

        Logger.info("Register endpoint called");

        authService.register(incomingRequest);

        Logger.info("User registered successfully");

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new ApiSuccess<>(
                        201,
                        "USER_REGISTERED",
                        "User registered successfully",
                        null
                ));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiSuccess<LoginResponseDto>> login(
            @Valid @RequestBody LoginRequestDto incomingRequest,
            HttpServletRequest httpServletRequest) {

        Logger.info("Login endpoint called");
        Logger.info("Login attempt from IP: " + httpServletRequest.getRemoteAddr());

        ClientInfo clientInfo = new ClientInfo(
                httpServletRequest.getRemoteAddr(),
                httpServletRequest.getHeader("User-Agent")
        );

        LoginResult result = authService.login(incomingRequest, clientInfo);

        Logger.info("Login successful");

        ResponseCookie refreshCookie = buildRefreshTokenCookie(result.refreshToken());

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, refreshCookie.toString())
                .body(new ApiSuccess<>(
                        200,
                        "USER_LOGGED_IN",
                        "User logged in successfully",
                        new LoginResponseDto(result.accessToken())
                ));
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiSuccess<String>> refresh(
            @CookieValue(name = REFRESH_TOKEN_COOKIE_NAME, required = false)
            String refreshToken) {

        Logger.info("Refresh endpoint called");

        if (refreshToken == null) {
            Logger.warn("Refresh token missing");

            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(new ApiSuccess<>(
                            401,
                            "REFRESH_TOKEN_MISSING",
                            "Refresh token cookie is missing",
                            null
                    ));
        }

        String accessToken = authService.refresh(refreshToken);

        Logger.info("Token refreshed successfully");

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "TOKEN_REFRESHED",
                "Token refreshed successfully",
                accessToken
        ));
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiSuccess<Void>> logout(
            @CookieValue(name = REFRESH_TOKEN_COOKIE_NAME, required = false)
            String refreshToken) {

        Logger.info("Logout endpoint called");
        Logger.info("Refresh token present: " + (refreshToken != null));

        if (refreshToken != null) {
            authService.logout(refreshToken);
        }

        Logger.info("Logout completed");

        ResponseCookie clearCookie = buildClearRefreshTokenCookie();

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, clearCookie.toString())
                .body(new ApiSuccess<>(
                        200,
                        "LOGOUT_SUCCESS",
                        "User logged out successfully",
                        null
                ));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiSuccess<CurrentUserResponseDto>> me(
            HttpServletRequest request) {

        Logger.info("ME endpoint called");

        UUID userId = currentUserService.getUserId(request);

        Logger.info("Current user id: " + userId);

        CurrentUserResponseDto currentUser = authService.getCurrentUser(userId);

        Logger.info("Current user retrieved successfully");

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "CURRENT_USER",
                "Current user retrieved successfully",
                currentUser
        ));
    }

    // Helper methods for cookie management

    private ResponseCookie buildRefreshTokenCookie(String refreshToken) {
        return ResponseCookie.from(REFRESH_TOKEN_COOKIE_NAME, refreshToken)
                .httpOnly(true)
                .secure(false)
                .sameSite("Lax")
                .path(API_V1_AUTH)
                .maxAge(jwtProperties.getRefreshTokenExpiration())
                .build();
    }

    private ResponseCookie buildClearRefreshTokenCookie() {
        return ResponseCookie.from(REFRESH_TOKEN_COOKIE_NAME, "")
                .httpOnly(true)
                .secure(false)
                .sameSite("Lax")
                .path(API_V1_AUTH)
                .maxAge(0)
                .build();
    }
}