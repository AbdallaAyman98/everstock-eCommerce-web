package org.example.dtos.response;

import java.util.List;

public record ProductPageResponseDto(
        List<ProductResponseDto> items,
        int page,
        int size,
        long totalItems,
        int totalPages,
        boolean first,
        boolean last
) {
}