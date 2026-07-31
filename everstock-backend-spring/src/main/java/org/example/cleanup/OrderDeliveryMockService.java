package org.example.cleanup;

import jakarta.transaction.Transactional;
import org.example.entity.Order;
import org.example.entity.OrderStatus;
import org.example.entity.Payment;
import org.example.entity.PaymentMethod;
import org.example.entity.PaymentStatus;
import org.example.repository.OrderRepository;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderDeliveryMockService {

    private static final long DELIVERY_CHECK_INTERVAL_MS =
            60_000L;

    private final OrderRepository orderRepository;

    public OrderDeliveryMockService(
            OrderRepository orderRepository
    ) {
        this.orderRepository = orderRepository;
    }

    @Scheduled(fixedDelay = DELIVERY_CHECK_INTERVAL_MS)
    @Transactional
    public void completeDeliveries() {
        LocalDateTime now = LocalDateTime.now();

        List<Order> readyOrders =
                orderRepository
                        .findByStatusAndEstimatedDeliveryAtLessThanEqual(
                                OrderStatus.PROCESSING,
                                now
                        );

        if (readyOrders.isEmpty()) {
            return;
        }

        for (Order order : readyOrders) {
            order.setStatus(OrderStatus.DELIVERED);
            order.setDeliveredAt(now);

            markCashPaymentAsPaid(order, now);
        }

        orderRepository.saveAll(readyOrders);
    }

    private void markCashPaymentAsPaid(
            Order order,
            LocalDateTime paidAt
    ) {
        Payment payment = order.getPayment();

        if (payment == null) {
            return;
        }

        if (payment.getPaymentMethod()
                != PaymentMethod.CASH_ON_DELIVERY) {
            return;
        }

        if (payment.getStatus() == PaymentStatus.PAID) {
            return;
        }

        payment.setStatus(PaymentStatus.PAID);
        payment.setPaidAt(paidAt);
    }
}