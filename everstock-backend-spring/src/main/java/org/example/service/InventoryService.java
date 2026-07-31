package org.example.service;

import jakarta.transaction.Transactional;
import org.example.entity.Inventory;
import org.example.exception.CartValidationException;
import org.example.exception.InventoryNotFoundException;
import org.example.repository.InventoryRepository;
import org.springframework.stereotype.Service;

@Service
public class InventoryService {

    private final InventoryRepository inventoryRepository;

    public InventoryService(InventoryRepository inventoryRepository) {
        this.inventoryRepository = inventoryRepository;
    }

    public Inventory getProductInventory(Long productId) {
        return inventoryRepository.findByProductId(productId)
                .orElseThrow(() -> new InventoryNotFoundException(
                        "Inventory not found for product: " + productId
                ));
    }

    public int getAvailableQuantity(Long productId) {
        return getProductInventory(productId).getStockQuantity();
    }

    public int validateAvailableStock(Long productId, int requestedQuantity) {
        int availableQuantity = getAvailableQuantity(productId);

        if (requestedQuantity > availableQuantity) {
            throw new CartValidationException(
                    "Only " + availableQuantity + " left in stock"
            );
        }

        return availableQuantity;
    }

    @Transactional
    public void increaseStock(Long productId, int quantity) {
        Inventory inventory = getProductInventory(productId);

        int updatedQuantity = inventory.getStockQuantity() + quantity;

        inventory.setStockQuantity(updatedQuantity);
        updateProductAvailability(inventory);
    }

    @Transactional
    public void reduceStock(Long productId, int quantity) {
        Inventory inventory = getProductInventory(productId);

        if (quantity > inventory.getStockQuantity()) {
            throw new CartValidationException("Not enough stock available");
        }

        int updatedQuantity = inventory.getStockQuantity() - quantity;

        inventory.setStockQuantity(updatedQuantity);
        updateProductAvailability(inventory);
    }

    private void updateProductAvailability(Inventory inventory) {
        inventory.getProduct().setAvailable(
                inventory.getStockQuantity() > 0
        );
    }
}