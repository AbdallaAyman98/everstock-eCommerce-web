package org.example.dtos.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;

import java.math.BigDecimal;
import java.util.List;

public record ProductFilterRequestDto(
        List<Long> categoryIds,
        @DecimalMin("0.0") BigDecimal minPrice,
        @DecimalMin("0.0") BigDecimal maxPrice,
        @Min(1)
        @Max(5)
        Integer rating,
        Boolean discountedOnly
) {}