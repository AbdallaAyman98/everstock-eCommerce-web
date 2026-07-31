package org.example.repository;

import org.example.entity.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface InventoryRepository
        extends JpaRepository<Inventory, Long> {

    @Modifying
    @Query("""
    UPDATE Inventory i
    SET i.stockQuantity = 9999,
        i.reservedQuantity = 0
""")
    void resetInventoryStock();
    Optional<Inventory> findByProductId(Long productId);
}
