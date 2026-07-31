package org.example.dtos.response;


import java.util.UUID;

public record CurrentUserResponseDto(
        UUID id,
        String username
) {}


