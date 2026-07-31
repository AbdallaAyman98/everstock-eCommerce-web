package org.example.dtos.response;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record OrderResponseDto(
        Long orderId,
        BigDecimal totalAmount,
        BigDecimal discountAmount,
        String promoCode,
        String status,
        LocalDateTime createdAt,
        List<OrderItemResponseDto> items
) {}