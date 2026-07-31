package org.example.repository;

import org.example.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface ProductRepository extends JpaRepository<Product, Long> {


    @Modifying
    @Query("UPDATE Product p SET p.available = true")
    void markAllProductsAsAvailable();

    @Query("""
            SELECT p
            FROM Product p
            LEFT JOIN FETCH p.inventory
            WHERE p.id = :id
            """)
    Optional<Product> findByIdWithInventory(Long id);

    @Query("""
            SELECT p
            FROM Product p
            LEFT JOIN FETCH p.inventory
            WHERE p.slug = :slug
            """)
    Optional<Product> findBySlugWithInventory(String slug);

    @EntityGraph(attributePaths = "inventory")
    @Query(
            value = """
        SELECT p
        FROM Product p
        WHERE p.available = true
          AND (:categoryIdsEmpty = true OR p.categoryId IN :categoryIds)
          AND (:minPrice IS NULL OR p.price >= :minPrice)
          AND (:maxPrice IS NULL OR p.price <= :maxPrice)
          AND (:rating IS NULL OR FLOOR(p.rating) >= :rating)
          AND (
              :discountedOnly = false
              OR (
                  p.compareAtPrice IS NOT NULL
                  AND p.compareAtPrice > p.price
              )
          )
        """,
            countQuery = """
        SELECT COUNT(p)
        FROM Product p
        WHERE p.available = true
          AND (:categoryIdsEmpty = true OR p.categoryId IN :categoryIds)
          AND (:minPrice IS NULL OR p.price >= :minPrice)
          AND (:maxPrice IS NULL OR p.price <= :maxPrice)
          AND (:rating IS NULL OR FLOOR(p.rating) >= :rating)
          AND (
              :discountedOnly = false
              OR (
                  p.compareAtPrice IS NOT NULL
                  AND p.compareAtPrice > p.price
              )
          )
        """
    )
    Page<Product> findFilteredProducts(
            List<Long> categoryIds,
            boolean categoryIdsEmpty,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Integer rating,
            boolean discountedOnly,
            Pageable pageable
    );
}