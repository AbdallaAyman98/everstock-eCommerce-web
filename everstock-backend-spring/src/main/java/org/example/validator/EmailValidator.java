package org.example.validator;

//import org.example.security.DisposableEmailService;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

import static org.example.validator.RegisterBodyConstraints.DOMAIN_MAX_LENGTH;
import static org.example.validator.RegisterBodyConstraints.DOMAIN_PATTERN;
import static org.example.validator.RegisterBodyConstraints.EMAIL_MAX_LENGTH;
import static org.example.validator.RegisterBodyConstraints.LOCAL_PART_MAX_LENGTH;
import static org.example.validator.RegisterBodyConstraints.LOCAL_PART_PATTERN;

@Component
public class EmailValidator {

//    private final DisposableEmailService disposableEmailService;

//    public EmailValidator(DisposableEmailService disposableEmailService) {
//        this.disposableEmailService = disposableEmailService;
//    }


    public EmailValidator() {
    }

    public List<String> validate(String email) {

        List<String> validationErrors = new ArrayList<>();

        if (email == null || email.isBlank()) {
            validationErrors.add("Email is required");
            return validationErrors;
        }

        String trimmed = email.trim();

        if (trimmed.length() > EMAIL_MAX_LENGTH) {
            validationErrors.add("Email is too long");
            return validationErrors;
        }

        int atIndex = trimmed.lastIndexOf('@');


        if (atIndex <= 0 || atIndex == trimmed.length() - 1) {
            validationErrors.add("Invalid email format");
            return validationErrors;
        }

        String localPart = trimmed.substring(0, atIndex);
        String domainPart = trimmed.substring(atIndex + 1).toLowerCase();

        if (localPart.length() > LOCAL_PART_MAX_LENGTH
                || domainPart.length() > DOMAIN_MAX_LENGTH) {
            validationErrors.add("Email is too long");
            return validationErrors;
        }

        if (!LOCAL_PART_PATTERN.matcher(localPart).matches()
                || !DOMAIN_PATTERN.matcher(domainPart).matches()) {
            validationErrors.add("Invalid email format");
            return validationErrors;
        }
//
//        if (disposableEmailService.isDisposable(domainPart)) {
//            validationErrors.add("Invalid email domain");
//        }

        return validationErrors;
    }

    /**
     * Exposed so other validators (e.g. PasswordValidator) can reuse the
     * same local-part extraction logic without duplicating the parsing rule.
     */
    public static String extractLocalPart(String email) {
        if (email == null) {
            return null;
        }
        int atIndex = email.indexOf('@');
        return atIndex > 0 ? email.substring(0, atIndex) : email;
    }
}