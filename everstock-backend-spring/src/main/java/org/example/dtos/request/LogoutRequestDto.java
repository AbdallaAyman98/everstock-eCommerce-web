package org.example.dtos.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record LogoutRequestDto(

        @NotBlank(message = "Refresh token is required")
        @Size(max = 2048,
                message = "Refresh token is too long")
        String refreshToken,

        boolean logoutAllDevices

) {
}