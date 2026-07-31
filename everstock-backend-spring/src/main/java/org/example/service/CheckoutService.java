package org.example.service;

import jakarta.transaction.Transactional;
import org.example.cleanup.OrderCleanupService;
import org.example.dtos.request.CheckoutDetailsRequestDto;
import org.example.dtos.response.CheckoutDetailsResponseDto;
import org.example.dtos.response.OrderResponseDto;
import org.example.dtos.response.PromoCheckResponseDto;
import org.example.entity.*;
import org.example.exception.CartValidationException;
import org.example.exception.InvalidPromoCodeException;
import org.example.exception.OrderNotFoundException;
import org.example.mapper.OrderMapper;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;

/**
 * Service responsible for the checkout process.
 * Handles cart validation, promo application, inventory reduction, and order creation.
 */
@Service
public class CheckoutService {

    private final OrderService orderService;
    private final CartService cartService;
    private final InventoryService inventoryService;
    private final PromoCheckerService promoCheckerService;
    private final UserService userService;
    private final CartPricingService cartPricingService;
    private final OrderCleanupService orderCleanupService;
    private final PaymentService paymentService;

    public CheckoutService(
            CartService cartService,
            InventoryService inventoryService,
            OrderService orderService,
            PromoCheckerService promoCheckerService,
            UserService userService,
            CartPricingService cartPricingService,
            OrderCleanupService orderCleanupService,
            PaymentService paymentService) {
        this.cartService = cartService;
        this.inventoryService = inventoryService;
        this.orderService = orderService;
        this.promoCheckerService = promoCheckerService;
        this.userService = userService;
        this.cartPricingService = cartPricingService;
        this.orderCleanupService = orderCleanupService;
        this.paymentService = paymentService;
    }




    @Transactional
    public CheckoutDetailsResponseDto checkoutDetails(
            UUID userId,
            CheckoutDetailsRequestDto requestDto
    ) {
        Order order = orderService
                .getOrderByUserIdAndStatus(userId, OrderStatus.PENDING)
                .orElseThrow(() -> new OrderNotFoundException(
                        "No pending order found"
                ));

        order.setDeliveryAddress(
                new Address(
                        requestDto.deliveryAddress().street(),
                        requestDto.deliveryAddress().building(),
                        requestDto.deliveryAddress().apartment(),
                        requestDto.deliveryAddress().city()
                )
        );

        order.setDeliveryMethod(requestDto.deliveryMethod());
        order.setPaymentMethod(requestDto.paymentMethod());

        BigDecimal deliveryFee =
                resolveDeliveryFee(requestDto.deliveryMethod());

        order.setTotalAmount(
                order.getTotalAmount().add(deliveryFee)
        );

        Order savedOrder = orderService.save(order);

        paymentService.setPendingPaymentsToExpired(userId);

        Payment payment =
                paymentService.createPendingPaymentIfMissing(savedOrder);

        payment.setAmount(savedOrder.getTotalAmount());

        if (savedOrder.getPaymentMethod()
                == PaymentMethod.CASH_ON_DELIVERY) {

            LocalDateTime placedAt = LocalDateTime.now();

            savedOrder.setStatus(OrderStatus.PROCESSING);
            savedOrder.setDeliveredAt(null);
            savedOrder.setEstimatedDeliveryAt(
                    placedAt.plusMinutes(
                            resolveDeliveryMinutes(
                                    savedOrder.getDeliveryMethod()
                            )
                    )
            );

            payment.setStatus(PaymentStatus.PENDING);
            payment.setPaidAt(null);

            cartService.clearCart(userId);
        }

        return new CheckoutDetailsResponseDto(
                savedOrder.getId(),
                payment.getPaymentId(),
                savedOrder.getPaymentMethod(),
                payment.getAmount()
        );
    }

    private long resolveDeliveryMinutes(
            DeliveryMethod deliveryMethod
    ) {
        return switch (deliveryMethod) {
            case EXPRESS -> ThreadLocalRandom.current()
                    .nextLong(10, 16);

            case STANDARD -> ThreadLocalRandom.current()
                    .nextLong(30, 46);
        };
    }
    private BigDecimal resolveDeliveryFee(DeliveryMethod deliveryMethod) {
        if (deliveryMethod == DeliveryMethod.EXPRESS) {
            return BigDecimal.valueOf(45);
        }

        return BigDecimal.valueOf(25);
    }
    @Transactional
    public OrderResponseDto checkout(UUID userId, String appliedPromoCode) {
        orderCleanupService.expirePendingOrdersForUser(userId);

        Cart cart = cartService.getOrCreateCart(userId);

        validateCart(cart);
        validateInventory(cart);

        BigDecimal subtotal = cartPricingService.calculateSubtotal(cart);

        BigDecimal discountAmount = BigDecimal.ZERO;
        String promoCode = null;

        if (appliedPromoCode != null && !appliedPromoCode.isBlank()) {
            promoCode = appliedPromoCode.trim().toUpperCase();

            User user = userService.getUserById(userId);

            PromoCheckResponseDto promoResult = promoCheckerService.checkPromoEligibility(
                    user,
                    promoCode,
                    subtotal
            );

            if (!promoResult.eligible()) {
                throw new InvalidPromoCodeException(promoResult.message());
            }

            discountAmount = cartPricingService.calculateDiscountAmount(
                    subtotal,
                    promoResult
            );
        }

        BigDecimal totalAmount = subtotal.subtract(discountAmount);

        Order order = orderService.createOrderFromCart(
                cart,
                totalAmount,
                promoCode,
                discountAmount
        );

        reduceInventory(cart);


        return OrderMapper.toOrderResponseDto(order);
    }
    /**
     * Validates that the cart is not empty.
     */
    private void validateCart(Cart cart) {
        if (cart.getItems().isEmpty()) {
            throw new CartValidationException("Cart is empty");
        }
    }

    /**
     * Validates that all items in the cart have sufficient inventory.
     */
    private void validateInventory(Cart cart) {

        List<String> inventoryErrors = new ArrayList<>();

        for (CartItem item : cart.getItems()) {
            try {
                inventoryService.validateAvailableStock(
                        item.getProduct().getId(),
                        item.getQuantity()
                );
            } catch (CartValidationException ex) {

                inventoryErrors.add(
                        String.format(
                                "productCode: %s, availableStock: %s, error: %s",
                                item.getProduct().getId(),
                                item.getProduct().getInventory().getStockQuantity(),
                                ex.getMessage()
                        )
                );
            }
        }

        if (!inventoryErrors.isEmpty()) {
            throw new CartValidationException(
                    "Some items are no longer available in the requested quantity",
                    Map.of("inventory", inventoryErrors)
            );
        }
    }

    /**
     * Reduces stock for all items in the cart.
     */
    private void reduceInventory(Cart cart) {
        for (CartItem item : cart.getItems()) {
            inventoryService.reduceStock(
                    item.getProduct().getId(),
                    item.getQuantity()
            );
        }
    }
}