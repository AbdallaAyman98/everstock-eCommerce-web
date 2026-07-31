package org.example.dtos.response;

import org.example.entity.Inventory;

import java.math.BigDecimal;

public record ProductResponseDto(
        Long id,
        Long categoryId,
        String name,
        String slug,
        String brand,
        String description,
        BigDecimal price,
        BigDecimal compareAtPrice,
        BigDecimal rating,
        Integer reviewCount,
        Boolean featured,
        Boolean available,
        Integer stockQuantity
) {
}