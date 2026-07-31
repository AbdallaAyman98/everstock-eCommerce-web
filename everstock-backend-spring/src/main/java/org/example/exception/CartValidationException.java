package org.example.exception;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public class CartValidationException extends RuntimeException {

    private final Map<String, List<String>> errors;

    public CartValidationException(String message) {
        super(message);
        this.errors = Map.of();
    }

    public CartValidationException(
            String message,
            Map<String, List<String>> errors
    ) {
        super(message);
        this.errors = errors;
    }

    public static CartValidationException fromSimpleMap(
            String message,
            Map<String, String> errors
    ) {
        return new CartValidationException(
                message,
                errors.entrySet()
                        .stream()
                        .collect(Collectors.toMap(
                                Map.Entry::getKey,
                                e -> List.of(e.getValue())
                        ))
        );
    }

    public Map<String, List<String>> getErrors() {
        return errors;
    }
}