package org.example.dtos.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record CardPaymentRequestDto(

        @NotBlank(message = "Card number is required")
        @Pattern(
                regexp = "\\d{16}",
                message = "Card number must be 16 digits"
        )
        String cardNumber,

        @NotBlank(message = "Cardholder name is required")
        String cardHolder,

        @NotBlank(message = "Expiry date is required")
        @Pattern(
                regexp = "^(0[1-9]|1[0-2])/\\d{2}$",
                message = "Expiry must be in MM/YY format"
        )
        String expiry,

        @NotBlank(message = "CVV is required")
        @Pattern(
                regexp = "\\d{3,4}",
                message = "CVV must be 3 or 4 digits"
        )
        String cvv

) {
}