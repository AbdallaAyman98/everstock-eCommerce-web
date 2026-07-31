package org.example.dtos.response;

import org.example.entity.DeliveryMethod;
import org.example.entity.OrderStatus;
import org.example.entity.PaymentMethod;
import org.example.entity.PaymentStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public record MyOrdersResponseDto(
        Long orderId,
        OrderStatus orderStatus,
        Integer totalItems,
        BigDecimal totalAmount,
        BigDecimal discountAmount,
        String promoCode,
        DeliveryMethod deliveryMethod,
        String street,
        String building,
        String apartment,
        String city,
        LocalDateTime createdAt,
        LocalDateTime estimatedDeliveryAt,
        LocalDateTime deliveredAt,
        UUID paymentId,
        PaymentMethod paymentMethod,
        PaymentStatus paymentStatus,
        BigDecimal paymentAmount,
        String transactionReference,
        LocalDateTime paidAt,
        List<MyOrderItemResponseDto> items
) {
}