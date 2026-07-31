package org.example.dtos.request;

public record PaymentRequestDto(
        String cardholderName,
        String cardNumber,
        String expiryMonth,
        String expiryYear,
        String cvv
) {
}