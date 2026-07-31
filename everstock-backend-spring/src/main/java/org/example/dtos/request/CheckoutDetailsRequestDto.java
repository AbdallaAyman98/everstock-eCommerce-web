package org.example.dtos.request;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import org.example.entity.DeliveryMethod;
import org.example.entity.PaymentMethod;

public record CheckoutDetailsRequestDto(

        @NotNull(message = "Delivery address is required")
        @Valid
        DeliveryAddressRequestDto deliveryAddress,

        @NotNull(message = "Delivery method is required")
        DeliveryMethod deliveryMethod,

        @NotNull(message = "Payment method is required")
        PaymentMethod paymentMethod

) {
}