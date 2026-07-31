package org.example.service;

import org.example.dtos.request.ProductFilterRequestDto;
import org.example.dtos.response.ProductPageResponseDto;
import org.example.dtos.response.ProductResponseDto;
import org.example.entity.Product;
import org.example.exception.ProductNotFoundException;
import org.example.mapper.ProductMapper;
import org.example.repository.ProductRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ProductService {

    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public ProductPageResponseDto getProducts(
            ProductFilterRequestDto filter,
            Pageable pageable
    ) {
        boolean categoryIdsEmpty =
                filter.categoryIds() == null ||
                        filter.categoryIds().isEmpty();

        Page<Product> productsPage =
                productRepository.findFilteredProducts(
                        filter.categoryIds(),
                        categoryIdsEmpty,
                        filter.minPrice(),
                        filter.maxPrice(),
                        filter.rating(),
                        Boolean.TRUE.equals(filter.discountedOnly()),
                        pageable
                );

        return new ProductPageResponseDto(
                productsPage
                        .map(ProductMapper::toDto)
                        .getContent(),
                productsPage.getNumber(),
                productsPage.getSize(),
                productsPage.getTotalElements(),
                productsPage.getTotalPages(),
                productsPage.isFirst(),
                productsPage.isLast()
        );
    }

    public ProductResponseDto getProductById(Long id) {
        Product product = productRepository
                .findByIdWithInventory(id)
                .orElseThrow(() ->
                        new ProductNotFoundException(
                                "Product not found with id: " + id
                        )
                );

        return ProductMapper.toDto(product);
    }

    public ProductResponseDto getProductBySlug(String slug) {
        Product product = productRepository
                .findBySlugWithInventory(slug)
                .orElseThrow(() ->
                        new ProductNotFoundException(
                                "Product not found with slug: " + slug
                        )
                );

        return ProductMapper.toDto(product);
    }
}