package org.example.dtos.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;



public record LoginRequestDto(

        @NotBlank
        @Size(max = 254)
        String identifier,


        @NotBlank
        @Size(min = 8, max = 128)
        String password

) {
}