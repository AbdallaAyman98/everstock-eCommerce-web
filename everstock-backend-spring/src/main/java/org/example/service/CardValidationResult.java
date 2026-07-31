package org.example.service;

public record CardValidationResult(

        boolean approved,

        String message,

        CardType cardType

) {
}