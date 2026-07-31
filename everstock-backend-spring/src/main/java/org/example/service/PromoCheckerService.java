package org.example.service;

import org.example.dtos.response.PromoCheckResponseDto;
import org.example.entity.OrderStatus;
import org.example.entity.User;
import org.example.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class PromoCheckerService {

    private static final BigDecimal FIRST_ORDER_MINIMUM_SUBTOTAL = BigDecimal.valueOf(500);
    private static final BigDecimal FIRST_ORDER_DISCOUNT = BigDecimal.valueOf(300);
    private static final BigDecimal SAVE10_PERCENTAGE = BigDecimal.valueOf(0.10);
    private static final BigDecimal SAVE50_DISCOUNT = BigDecimal.valueOf(50);

    private final OrderRepository orderRepository;

    public PromoCheckerService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    public PromoCheckResponseDto checkPromoEligibility(
            User user,
            String code,
            BigDecimal subtotal
    ) {
        PromoCode promoCode = PromoCode.fromCode(code);

        if (promoCode == null) {
            return invalid("Invalid promo code");
        }

        if (!promoCode.isEnabled()) {
            return invalid("Promo code is currently disabled");
        }

        return switch (promoCode) {
            case FIRST_ORDER_300EGP_OVER_500 -> checkFirstOrderPromo(user, subtotal);
            case SAVE10 -> applyDiscount(
                    "10% discount applied",
                    subtotal.multiply(SAVE10_PERCENTAGE)
            );
            case SAVE50 -> applyDiscount(
                    "50 EGP discount applied",
                    SAVE50_DISCOUNT
            );
        };
    }

    private PromoCheckResponseDto checkFirstOrderPromo(
            User user,
            BigDecimal subtotal
    ) {
        boolean hasPreviousSuccessfulOrder =
                orderRepository.existsByUserUserIdAndStatusIn(
                        user.getUserId(),
                        List.of(
                                OrderStatus.PROCESSING,
                                OrderStatus.DELIVERED,
                                OrderStatus.PAID
                        )
                );

        if (hasPreviousSuccessfulOrder) {
            return invalid("Promo code is only valid for first successful order");
        }

        if (subtotal.compareTo(FIRST_ORDER_MINIMUM_SUBTOTAL) < 0) {
            return invalid("Minimum order for this code is 500 EGP");
        }

        return applyDiscount(
                "300 EGP discount applied",
                FIRST_ORDER_DISCOUNT
        );
    }

    private PromoCheckResponseDto invalid(String message) {
        return new PromoCheckResponseDto(
                false,
                message,
                BigDecimal.ZERO,
                BigDecimal.ZERO
        );
    }


    private PromoCheckResponseDto applyDiscount(
            String message,
            BigDecimal discountAmount
    ) {
        return new PromoCheckResponseDto(
                true,
                message,
                BigDecimal.ZERO,
                discountAmount
        );
    }
}