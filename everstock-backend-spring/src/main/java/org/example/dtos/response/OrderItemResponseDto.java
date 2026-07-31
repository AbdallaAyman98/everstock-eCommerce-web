package org.example.dtos.response;

import java.math.BigDecimal;

public record OrderItemResponseDto(
        Long productId,
        String productName,
        BigDecimal unitPrice,
        Integer quantity,
        BigDecimal subtotal
) {}