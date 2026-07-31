package org.example.controller;

import org.example.dtos.request.ProductFilterRequestDto;
import org.example.dtos.response.ProductPageResponseDto;
import org.example.dtos.response.ProductResponseDto;
import org.example.exception.ApiSuccess;
import org.example.service.ProductService;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public ResponseEntity<ApiSuccess<ProductPageResponseDto>> getProducts(
            ProductFilterRequestDto filter,
            @PageableDefault(size = 12, sort = "createdAt") Pageable pageable) {

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "PRODUCTS_FOUND",
                "Products retrieved successfully",
                productService.getProducts(filter, pageable)
        ));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiSuccess<ProductResponseDto>> getProductById(
            @PathVariable Long id) {

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "PRODUCT_FOUND",
                "Product retrieved successfully",
                productService.getProductById(id)
        ));
    }

    @GetMapping("/slug/{slug}")
    public ResponseEntity<ApiSuccess<ProductResponseDto>> getProductBySlug(
            @PathVariable String slug) {

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "PRODUCT_FOUND",
                "Product retrieved successfully",
                productService.getProductBySlug(slug)
        ));
    }
}