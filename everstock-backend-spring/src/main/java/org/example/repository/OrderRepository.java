package org.example.repository;

import org.example.entity.Order;
import org.example.entity.OrderStatus;
import org.example.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByStatusAndCreatedAtBefore(
            OrderStatus status,
            LocalDateTime createdAt
    );

    boolean existsByUserUserIdAndStatusIn(
            UUID userId,
            Collection<OrderStatus> statuses
    );

    List<Order> findByStatusAndEstimatedDeliveryAtLessThanEqual(
            OrderStatus status,
            LocalDateTime dateTime
    );


    List<Order> findByUserUserIdOrderByCreatedAtDesc(UUID userId);

    List<Order> findByUserUserIdAndStatusNotOrderByCreatedAtDesc(
            UUID userId,
            OrderStatus status
    );





    boolean existsByUserUserIdAndStatus(
            UUID userId,
            OrderStatus status
    );

    List<Order> findByUserUserIdAndStatus(
            UUID userId,
            OrderStatus status
    );

    Optional<Order> findFirstByUserUserIdAndStatusOrderByCreatedAtDesc(
            UUID userId,
            OrderStatus status
    );


}