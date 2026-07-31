package org.example.validator;

import org.example.dtos.request.RegisterRequestDto;
import org.example.utilities.Logger;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

@Component
public class RegisterRequestValidator {

    private final UsernameValidator usernameValidator;
    private final EmailValidator emailValidator;
    private final PasswordValidator passwordValidator;
    private final PhoneNumberValidator phoneNumberValidator;

    public RegisterRequestValidator(
            UsernameValidator usernameValidator,
            EmailValidator emailValidator,
            PasswordValidator passwordValidator,
            PhoneNumberValidator phoneNumberValidator
    ) {
        this.usernameValidator = usernameValidator;
        this.emailValidator = emailValidator;
        this.passwordValidator = passwordValidator;
        this.phoneNumberValidator = phoneNumberValidator;
    }

    public Map<String, List<String>> validate(RegisterRequestDto dto) {

        Map<String, List<String>> errors = new HashMap<>();

        if (dto == null) {
            errors.put("request", List.of("Request body cannot be null"));
            return errors;
        }

        addIfPresent(
                errors,
                "username",
                usernameValidator.validate(dto.username())
        );

        addIfPresent(
                errors,
                "email",
                emailValidator.validate(dto.email())
        );

        addIfPresent(
                errors,
                "phoneNumber",
                phoneNumberValidator.validate(dto.phoneNumber())
        );

        addIfPresent(
                errors,
                "password",
                passwordValidator.validate(
                        dto.password(),
                        dto.username(),
                        dto.email()
                )
        );

        if (!Objects.equals(
                dto.password(),
                dto.confirmPassword()
        )) {
            errors.put(
                    "confirmPassword",
                    List.of("Passwords do not match")
            );
        }

        if (!errors.isEmpty()) {
            Logger.warn("Validation failed: {}", errors);
        } else {
            Logger.debug(
                    "RegisterRequest validation passed for username: {}",
                    dto.username()
            );
        }

        return errors;
    }

    private void addIfPresent(
            Map<String, List<String>> errors,
            String field,
            List<String> fieldErrors
    ) {
        if (fieldErrors != null && !fieldErrors.isEmpty()) {
            errors.put(field, fieldErrors);
        }
    }
}