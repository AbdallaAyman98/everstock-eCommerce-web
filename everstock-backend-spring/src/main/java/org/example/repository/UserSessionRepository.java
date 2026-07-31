package org.example.repository;

import org.example.entity.User;
import org.example.entity.UserSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserSessionRepository
        extends JpaRepository<UserSession, UUID> {

    Optional<UserSession> findByRefreshTokenHash(
            String refreshTokenHash
    );

    List<UserSession> findByUser(User user);

    List<UserSession> findByUserAndRevokedFalse(
            User user
    );


}