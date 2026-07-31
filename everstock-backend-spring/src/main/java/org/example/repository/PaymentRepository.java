package org.example.repository;

import org.example.entity.Order;
import org.example.entity.Payment;
import org.example.entity.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface PaymentRepository
        extends JpaRepository<Payment, UUID> {

    Optional<Payment> findByOrder(Order order);

    boolean existsByOrder(Order order);

    List<Payment> findAllByOrderUserUserIdAndStatus(
            UUID userId,
            PaymentStatus status
    );
}