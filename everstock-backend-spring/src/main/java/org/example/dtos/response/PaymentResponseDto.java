package org.example.dtos.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public record PaymentResponseDto(

        UUID paymentId,

        Long orderId,

        String paymentMethod,

        String paymentStatus,

        String orderStatus,

        BigDecimal amount,

        String transactionReference,

        LocalDateTime paidAt

) {
}