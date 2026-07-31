package org.example.cleanup;

import lombok.extern.slf4j.Slf4j;
import org.example.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Slf4j

public class DatabaseResetService {
    private static final Logger logger =
            LoggerFactory.getLogger(DatabaseResetService.class);

    private final CartItemRepository cartItemRepository;
    private final CartRepository cartRepository;
    private final OrderItemRepository orderItemRepository;
    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;
    private final UserSessionRepository userSessionRepository;
    private final UserRepository userRepository;
    private final InventoryRepository inventoryRepository;
    private final ProductRepository productRepository;

    public DatabaseResetService(
            CartItemRepository cartItemRepository,
            CartRepository cartRepository,
            OrderItemRepository orderItemRepository,
            PaymentRepository paymentRepository,
            OrderRepository orderRepository,
            UserSessionRepository userSessionRepository,
            UserRepository userRepository,
            InventoryRepository inventoryRepository,
            ProductRepository productRepository
    ) {
        this.cartItemRepository = cartItemRepository;
        this.cartRepository = cartRepository;
        this.orderItemRepository = orderItemRepository;
        this.paymentRepository = paymentRepository;
        this.orderRepository = orderRepository;
        this.userSessionRepository = userSessionRepository;
        this.userRepository = userRepository;
        this.inventoryRepository = inventoryRepository;
        this.productRepository = productRepository;
    }

    @Transactional
    public void resetDemoDatabase() {
        logger.info("Starting database reset...");

        cartItemRepository.deleteAllInBatch();
        orderItemRepository.deleteAllInBatch();
        paymentRepository.deleteAllInBatch();
        cartRepository.deleteAllInBatch();
        orderRepository.deleteAllInBatch();
        userSessionRepository.deleteAllInBatch();

        userRepository.deleteAllNonAdminUsers();

        inventoryRepository.resetInventoryStock();
        productRepository.markAllProductsAsAvailable();

        logger.info("Database reset completed.");
    }
}