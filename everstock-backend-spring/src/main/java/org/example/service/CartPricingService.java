package org.example.service;

import org.example.dtos.response.PromoCheckResponseDto;
import org.example.entity.Cart;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;

/**
 * Handles pricing calculations for shopping carts,
 * including subtotal and discount calculations.
 */
@Service
public class CartPricingService {

    /** Default scale and rounding mode for monetary calculations */
    private static final int MONEY_SCALE = 2;
    private static final RoundingMode ROUNDING_MODE = RoundingMode.HALF_UP;

    /**
     * Calculates the subtotal of all items in the cart.
     */
    public BigDecimal calculateSubtotal(Cart cart) {
        return cart.getItems().stream()
                .map(item -> item.getProduct().getPrice()
                        .multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
    }

    /**
     * Calculates the discount amount based on promo result.
     * Supports both fixed amount and percentage discounts.
     */
    public BigDecimal calculateDiscountAmount(
            BigDecimal subtotal,
            PromoCheckResponseDto promoResult) {

        if (promoResult.rawDiscount().compareTo(BigDecimal.ZERO) > 0) {
            return promoResult.rawDiscount().min(subtotal);
        }

        if (promoResult.discountPercentage().compareTo(BigDecimal.ZERO) > 0) {
            return subtotal
                    .multiply(promoResult.discountPercentage()
                            .divide(BigDecimal.valueOf(100), 4, ROUNDING_MODE))
                    .setScale(MONEY_SCALE, ROUNDING_MODE);
        }

        return BigDecimal.ZERO;
    }
}