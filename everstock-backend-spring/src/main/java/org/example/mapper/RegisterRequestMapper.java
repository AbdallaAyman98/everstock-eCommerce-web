package org.example.mapper;

import org.example.dtos.request.RegisterRequestDto;
import org.example.entity.User;

public final class RegisterRequestMapper {

    private RegisterRequestMapper() {
        throw new AssertionError(
                "Utility class - not instantiable"
        );
    }

    public static User toEntity(
            RegisterRequestDto dto,
            String passwordHash
    ) {

        if (dto == null) {
            return null;
        }

        return new User(
                dto.firstName(),
                dto.lastName(),
                dto.username(),
                dto.email(),
                passwordHash,
                dto.birthDate(),
                dto.phoneNumber(),
                false
        );
    }
}