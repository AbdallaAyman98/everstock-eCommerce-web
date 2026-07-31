package org.example.service;

import jakarta.transaction.Transactional;
import org.example.controller.ClientInfo;
import org.example.entity.User;
import org.example.entity.UserSession;
import org.example.exception.InvalidTokenException;
import org.example.properties.JwtProperties;
import org.example.repository.UserSessionRepository;
import org.example.utilities.HashUtils;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class UserSessionService {

    private final UserSessionRepository userSessionRepository;
    private final JwtProperties jwtProperties;

    public UserSessionService(
            UserSessionRepository userSessionRepository,
            JwtProperties jwtProperties
    ) {
        this.userSessionRepository = userSessionRepository;
        this.jwtProperties = jwtProperties;
    }

    @Transactional
    public UserSession createUserSession(
            User user,
            ClientInfo clientInfo,
            String refreshToken
    ) {
        Instant now = Instant.now();

        UserSession session = new UserSession();
        session.setUser(user);
        session.setRefreshTokenHash(
                HashUtils.sha256Hex(refreshToken)
        );
        session.setIpAddress(clientInfo.ipAddress());
        session.setUserAgent(clientInfo.userAgent());
        session.setCreatedAt(now);
        session.setLastUsedAt(now);
        session.setExpiresAt(
                now.plus(
                        jwtProperties.getRefreshTokenExpiration()
                )
        );

        session.setRevoked(false);

        return userSessionRepository.save(session);
    }

    public UserSession findByRefreshToken(
            String refreshToken
    ) {
        String hash = HashUtils.sha256Hex(refreshToken);

        return userSessionRepository
                .findByRefreshTokenHash(hash)
                .orElseThrow(() ->
                        new InvalidTokenException(
                                "Invalid refresh token"
                        )
                );
    }

    @Transactional
    public void revokeSession(
            String refreshToken
    ) {
        UserSession session =
                findByRefreshToken(refreshToken);

        session.setRevoked(true);

        userSessionRepository.save(session);
    }

    @Transactional
    public void updateLastUsed(
            UserSession session
    ) {
        session.setLastUsedAt(Instant.now());

        userSessionRepository.save(session);
    }
}