package org.example.dtos.response;

import org.example.entity.PaymentMethod;

import java.math.BigDecimal;
import java.util.UUID;

public record CheckoutDetailsResponseDto(

        Long orderId,

        UUID paymentId,

        PaymentMethod paymentMethod,

        BigDecimal totalAmount

) {
}