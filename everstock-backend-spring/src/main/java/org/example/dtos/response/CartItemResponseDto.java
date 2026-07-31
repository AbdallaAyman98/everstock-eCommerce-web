package org.example.dtos.response;

import java.math.BigDecimal;

public record CartItemResponseDto(
        ProductResponseDto product,
        Integer quantity,
        BigDecimal subTotal
) {}