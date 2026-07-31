package org.example.dtos.response;

import java.math.BigDecimal;

public record PromoCheckResponseDto(
        boolean eligible,
        String message,
        BigDecimal discountPercentage,
        BigDecimal rawDiscount
) {
}