package org.example.dtos.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record DeliveryAddressRequestDto(

        @NotBlank(message = "Street is required")
        @Size(
                min = 2,
                max = 255,
                message = "Street must be between 2 and 255 characters"
        )
        String street,

        @NotBlank(message = "Building is required")
        @Size(
                min = 1,
                max = 100,
                message = "Building must be between 1 and 100 characters"
        )
        String building,

        @NotBlank(message = "Apartment is required")
        @Size(
                min = 1,
                max = 100,
                message = "Apartment must be between 1 and 100 characters"
        )
        String apartment,

        @NotBlank(message = "City is required")
        @Size(
                min = 2,
                max = 100,
                message = "City must be between 2 and 100 characters"
        )
        String city

) {
}