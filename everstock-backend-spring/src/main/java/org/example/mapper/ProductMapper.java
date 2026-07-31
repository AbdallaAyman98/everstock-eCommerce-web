package org.example.mapper;

import org.example.dtos.response.ProductResponseDto;
import org.example.entity.Product;


public final class ProductMapper {

    private ProductMapper() {
        throw new AssertionError(
                "Utility class - not instantiable"
        );
    }

    public static ProductResponseDto toDto(
            Product product
    ) {
        return new ProductResponseDto(
                product.getId(),
                product.getCategoryId(),
                product.getName(),
                product.getSlug(),
                product.getBrand(),
                product.getDescription(),
                product.getPrice(),
                product.getCompareAtPrice(),
                product.getRating(),
                product.getReviewCount(),
                product.getFeatured(),
                product.getAvailable(),
                product.getInventory().getStockQuantity()
        );
    }


    public static  ProductResponseDto toProductResponseDto(Product product) {
        return new ProductResponseDto(
                product.getId(),
                product.getCategoryId(),
                product.getName(),
                product.getSlug(),
                product.getBrand(),
                product.getDescription(),
                product.getPrice(),
                product.getCompareAtPrice(),
                product.getRating(),
                product.getReviewCount(),
                product.getFeatured(),
                product.getAvailable(),
                product.getInventory().getStockQuantity()
        );
    }



}