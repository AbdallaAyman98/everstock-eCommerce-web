package org.example.service;

import jakarta.transaction.Transactional;
import org.example.controller.ClientInfo;
import org.example.dtos.request.LoginRequestDto;
import org.example.dtos.request.RegisterRequestDto;
import org.example.dtos.response.CurrentUserResponseDto;
import org.example.entity.LoginResult;
import org.example.entity.User;
import org.example.entity.UserRole;
import org.example.entity.UserSession;
import org.example.exception.*;
import org.example.mapper.RegisterRequestMapper;
import org.example.repository.UserRepository;
import org.example.security.JwtService;
import org.example.utilities.FormatUtils;
import org.example.utilities.HashUtils;
import org.example.utilities.Logger;
import org.example.validator.RegisterRequestValidator;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RegisterRequestValidator registerRequestValidator;
    private final JwtService jwtService;
    private final UserSessionService userSessionService;

    public AuthService(
            UserRepository userRepository,
            RegisterRequestValidator registerRequestValidator,
            JwtService jwtService,
            UserSessionService userSessionService) {
        this.userRepository = userRepository;
        this.registerRequestValidator = registerRequestValidator;
        this.jwtService = jwtService;
        this.userSessionService = userSessionService;
    }

    @Transactional
    public void register(RegisterRequestDto request) {
        Map<String, List<String>> errors = registerRequestValidator.validate(request);

        if (!errors.isEmpty()) {
            throw new RegistrationValidationException(errors);
        }

        if (userRepository.existsByEmail(request.email())) {
            throw new EmailAlreadyExistsException("Email is already registered");
        }

        if (userRepository.existsByUsername(request.username())) {
            throw new UsernameAlreadyExistsException("Username is already taken");
        }

        String passwordHash = HashUtils.argon2Hash(request.password()); // TODO: hash password

        User user = RegisterRequestMapper.toEntity(request, passwordHash);
        user.setRole(UserRole.USER);
        user.setEnabled(true);
        user.setCountry("Egypt");

        userRepository.save(user);

        Logger.info("User registered successfully: " + user.getEmail());
    }

    @Transactional
    public LoginResult login(LoginRequestDto request, ClientInfo clientInfo) {
        User user = findUserByIdentifier(request.identifier());

        if (!HashUtils.argon2Verify(request.password(), user.getPasswordHash())) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        if (!user.isEnabled()) {
            throw new InvalidCredentialsException("Account is not enabled");
        }

        String refreshToken = jwtService.generateRefreshToken(user.getUserId());
        userSessionService.createUserSession(user, clientInfo, refreshToken);

        String accessToken = jwtService.generateAccessToken(user.getUserId());

        Logger.info("User logged in: " + user.getEmail());

        return new LoginResult(accessToken, refreshToken);
    }

    @Transactional
    public String refresh(String refreshToken) {
        if (!jwtService.isTokenValid(refreshToken)) {
            throw new InvalidTokenException("Invalid refresh token");
        }

        UserSession userSession = userSessionService.findByRefreshToken(refreshToken);

        if (userSession.isRevoked()) {
            throw new InvalidTokenException("Session revoked");
        }

        if (userSession.getExpiresAt().isBefore(Instant.now())) {
            throw new InvalidTokenException("Refresh token expired");
        }

        userSessionService.updateLastUsed(userSession);

        UUID userId = userSession.getUser().getUserId();
        return jwtService.generateAccessToken(userId);
    }

    @Transactional
    public void logout(String refreshToken) {
        if (refreshToken == null || refreshToken.isBlank()) {
            return;
        }

        UserSession session = userSessionService.findByRefreshToken(refreshToken);
        session.setRevoked(true);
    }

    public CurrentUserResponseDto getCurrentUser(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        return new CurrentUserResponseDto(
                user.getUserId(),
                user.getUsername()
        );
    }

    /**
     * Finds a user by email or username based on the identifier format.
     */
    private User findUserByIdentifier(String identifier) {
        return FormatUtils.isFormatEmail(identifier)
                ? userRepository.findByEmail(identifier)
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"))
                : userRepository.findByUsername(identifier)
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));
    }
}