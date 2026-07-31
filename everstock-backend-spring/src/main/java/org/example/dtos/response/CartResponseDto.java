package org.example.dtos.response;

import java.math.BigDecimal;
import java.util.List;

public record CartResponseDto(
        List<CartItemResponseDto> items,
        Integer totalItems,
        BigDecimal totalPrice
) {}