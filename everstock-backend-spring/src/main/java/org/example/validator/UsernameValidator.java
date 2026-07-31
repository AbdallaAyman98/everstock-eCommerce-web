package org.example.validator;

//import org.example.security.ReservedUsernameService;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

import static org.example.validator.RegisterBodyConstraints.USERNAME_MAX_LENGTH;
import static org.example.validator.RegisterBodyConstraints.USERNAME_MIN_LENGTH;
import static org.example.validator.RegisterBodyConstraints.USERNAME_PATTERN;

@Component
public class UsernameValidator {

//    private final ReservedUsernameService reservedUsernameService;
//
//    public UsernameValidator(ReservedUsernameService reservedUsernameService) {
//        this.reservedUsernameService = reservedUsernameService;
//    }

    public UsernameValidator() {
    }


    public List<String> validate(String username) {

        List<String> errors = new ArrayList<>();

        if (username == null || username.isBlank()) {
            errors.add("Username is required");
            return errors;
        }

        String trimmed = username.trim();

        if (!trimmed.equals(username)) {
            errors.add("Username cannot contain leading or trailing spaces");
        }

        if (trimmed.length() < USERNAME_MIN_LENGTH
                || trimmed.length() > USERNAME_MAX_LENGTH) {
            errors.add("Invalid username length");
        }

        if (!USERNAME_PATTERN.matcher(trimmed).matches()) {
            errors.add("Invalid username format");
        }

//        if (reservedUsernameService.isReserved(trimmed)) {
//            errors.add("Invalid Username");
//        }

        return errors;
    }
}