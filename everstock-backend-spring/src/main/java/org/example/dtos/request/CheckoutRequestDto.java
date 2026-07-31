package org.example.dtos.request;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CheckoutRequestDto(

        @Size(max = 100,
                message = "Promo code must not exceed 100 characters")

        @Pattern(
                regexp = "^[A-Z0-9_-]*$",
                message = "Promo code contains invalid characters"
        )
        String promoCode

) {
}