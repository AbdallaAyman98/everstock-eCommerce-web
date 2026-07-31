package org.example.validator;

import org.example.security.PasswordBreachChecker;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

import static org.example.validator.RegisterBodyConstraints.DIGIT_PATTERN;
import static org.example.validator.RegisterBodyConstraints.LOWERCASE_PATTERN;
import static org.example.validator.RegisterBodyConstraints.PASSWORD_MAX_LENGTH;
import static org.example.validator.RegisterBodyConstraints.PASSWORD_MIN_LENGTH;
import static org.example.validator.RegisterBodyConstraints.SPECIAL_CHAR_PATTERN;
import static org.example.validator.RegisterBodyConstraints.UPPERCASE_PATTERN;

@Component
public class PasswordValidator {

    private final PasswordBreachChecker breachChecker;

    public PasswordValidator(PasswordBreachChecker breachChecker) {
        this.breachChecker = breachChecker;
    }

    public List<String> validate(String password, String username, String email) {

        List<String> errors = new ArrayList<>();

        if (password == null || password.isBlank()) {
            errors.add("Password is required");
            return errors;
        }

        if (password.length() < PASSWORD_MIN_LENGTH) {
            errors.add("Password too short");
        }

        if (password.length() > PASSWORD_MAX_LENGTH) {
            errors.add("Password too long");
            return errors;
        }

        if (!UPPERCASE_PATTERN.matcher(password).matches()) {
            errors.add("Must contain uppercase letter");
        }

        if (!LOWERCASE_PATTERN.matcher(password).matches()) {
            errors.add("Must contain lowercase letter");
        }

        if (!DIGIT_PATTERN.matcher(password).matches()) {
            errors.add("Must contain digit");
        }

        if (!SPECIAL_CHAR_PATTERN.matcher(password).matches()) {
            errors.add("Must contain special character");
        }

        if (containsIdentity(password, username)
                || containsIdentity(password, EmailValidator.extractLocalPart(email))) {
            errors.add("Password contains personal info");
        }

        if (hasWeakPattern(password)) {
            errors.add("Password is too predictable");
        }

        // Only call external service if everything else is valid
//        if (errors.isEmpty() && breachChecker.isBreached(password)) {
//            errors.add("Password found in data breach");
//        }

        return errors;
    }

    private boolean containsIdentity(String password, String identity) {

        if (identity == null || identity.length() < 3) {
            return false;
        }

        return password.toLowerCase()
                .contains(identity.toLowerCase().trim());
    }

    private boolean hasWeakPattern(String password) {

        String lower = password.toLowerCase();

        for (int i = 1, repeat = 1, asc = 1, desc = 1;
             i < lower.length();
             i++) {

            char prev = lower.charAt(i - 1);
            char curr = lower.charAt(i);

            repeat = (curr == prev) ? repeat + 1 : 1;
            asc = (curr == prev + 1) ? asc + 1 : 1;
            desc = (curr == prev - 1) ? desc + 1 : 1;

            if (repeat >= 4 || asc >= 4 || desc >= 4) {
                return true;
            }
        }

        return false;
    }
}