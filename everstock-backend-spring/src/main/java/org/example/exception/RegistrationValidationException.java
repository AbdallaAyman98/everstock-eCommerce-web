package org.example.exception;

import java.util.List;
import java.util.Map;

public class

RegistrationValidationException extends RuntimeException {

    private final Map<String, List<String>> errors;

    public RegistrationValidationException(
            Map<String, List<String>> errors
    ) {
        super("Registration request failed validation");
        this.errors = errors;
    }

    public Map<String, List<String>> getErrors() {
        return errors;
    }
}