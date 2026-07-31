package org.example.dtos.request;

import jakarta.validation.constraints.*;
import org.antlr.v4.runtime.misc.NotNull;

import java.time.LocalDate;

public record RegisterRequestDto(

        @NotBlank
        @Size(min = 2, max = 50)
        String firstName,

        @NotBlank
        @Size(min = 2, max = 50)
        String lastName,

        @NotBlank
        @Size(min = 3, max = 50)
        @Pattern(regexp = "^[a-zA-Z0-9_.-]+$")
        String username,

        @NotBlank
        @Email
        @Size(max = 254)
        String email,

        @Size(max = 20)
        String phoneNumber,

        @NotBlank
        @Size(min = 8, max = 128)
        String password,

        @NotBlank
        String confirmPassword,

        @NotNull
        LocalDate birthDate,



        @AssertTrue(message = "Terms must be accepted")
        boolean termsAccepted,

        @AssertTrue(message = "Privacy policy must be accepted")
        boolean privacyPolicyAccepted


) {}