package org.example.dtos.response;

import java.math.BigDecimal;

public record MyOrderItemResponseDto(
        String productName,
        BigDecimal unitPrice,
        Integer quantity,
        BigDecimal subtotal
) {
}