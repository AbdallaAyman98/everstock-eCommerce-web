package org.example.validator;

import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
public class PhoneNumberValidator {

    private static final String EGYPTIAN_PHONE_REGEX =
            "^(010|011|012|015)\\d{8}$";

    public List<String> validate(String phoneNumber) {

        List<String> errors = new ArrayList<>();

        if (phoneNumber == null || phoneNumber.isBlank()) {
            errors.add("Phone number is required");
            return errors;
        }

        String normalizedPhoneNumber = phoneNumber.trim();

        if (!normalizedPhoneNumber.matches(EGYPTIAN_PHONE_REGEX)) {
            errors.add(
                    "Must start with 010, 011, 012, or 015 and contain 11 digits"
            );
        }

        return errors;
    }
}