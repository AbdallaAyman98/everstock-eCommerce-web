package org.example.cleanup;

import jakarta.transaction.Transactional;
import org.example.entity.Order;
import org.example.entity.OrderItem;
import org.example.entity.OrderStatus;
import org.example.repository.OrderRepository;
import org.example.service.InventoryService;
import org.example.utilities.Logger;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class OrderCleanupService {

    private static final int ORDER_EXPIRY_MINUTES = 5;
    private static final long CLEANUP_FIXED_RATE_MS = 60_000;

    private final OrderRepository orderRepository;
    private final InventoryService inventoryService;

    public OrderCleanupService(
            OrderRepository orderRepository,
            InventoryService inventoryService
    ) {
        this.orderRepository = orderRepository;
        this.inventoryService = inventoryService;
    }

    @Transactional
    @Scheduled(fixedRate = CLEANUP_FIXED_RATE_MS)
    public void expirePendingOrders() {
        LocalDateTime expiryThreshold = LocalDateTime.now()
                .minusMinutes(ORDER_EXPIRY_MINUTES);

        List<Order> expiredOrders = orderRepository.findByStatusAndCreatedAtBefore(
                OrderStatus.PENDING,
                expiryThreshold
        );

        if (expiredOrders.isEmpty()) {
            Logger.info("No expired pending orders found.");
            return;
        }

        Logger.info(
                "Found " + expiredOrders.size() + " expired pending order(s)."
        );

        for (Order order : expiredOrders) {
            expireOrder(order);
        }

        Logger.info("Expired pending orders cleanup completed.");
    }


    @Transactional
    public void expirePendingOrdersForUser(UUID userId) {
        List<Order> pendingOrders = orderRepository.findByUserUserIdAndStatus(
                userId,
                OrderStatus.PENDING
        );

        if (pendingOrders.isEmpty()) {
            Logger.info("No pending orders found for user: " + userId);
            return;
        }

        Logger.info(
                "Found " + pendingOrders.size() +
                        " pending order(s) for user: " + userId
        );

        for (Order order : pendingOrders) {
            expireOrder(order);
        }

        Logger.info("Pending orders expired for user: " + userId);
    }

    private void expireOrder(Order order) {
        if (order.getStatus() != OrderStatus.PENDING) {
            return;
        }
        Logger.info("Expiring order: " + order.getId());
        restoreInventory(order);
        order.setStatus(OrderStatus.EXPIRED);

        Logger.info("Order expired successfully: " + order.getId());
    }

    private void restoreInventory(Order order) {
        for (OrderItem item : order.getItems()) {
            Long productId = item.getProduct().getId();
            int quantity = item.getQuantity();

            inventoryService.increaseStock(productId, quantity);

            Logger.info(
                    "Restored stock for product " + productId +
                            " with quantity " + quantity +
                            " from order " + order.getId()
            );
        }
    }
}