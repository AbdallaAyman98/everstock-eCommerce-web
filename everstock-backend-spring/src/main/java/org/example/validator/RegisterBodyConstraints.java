package org.example.validator;

import java.util.regex.Pattern;

public final class RegisterBodyConstraints {

    private RegisterBodyConstraints() {
        // constants holder, not instantiable
    }

    // Username
    public static final int USERNAME_MIN_LENGTH = 3;
    public static final int USERNAME_MAX_LENGTH = 50;

    public static final Pattern USERNAME_PATTERN =
            Pattern.compile("^[a-zA-Z0-9_.-]+$");

    // Email
    public static final int EMAIL_MAX_LENGTH = 254;
    public static final int LOCAL_PART_MAX_LENGTH = 64;
    public static final int DOMAIN_MAX_LENGTH = 255;

    public static final Pattern LOCAL_PART_PATTERN =
            Pattern.compile("^[a-zA-Z0-9+_-]+(\\.[a-zA-Z0-9+_-]+)*$");

    public static final Pattern DOMAIN_PATTERN =
            Pattern.compile("^(?!-)[A-Za-z0-9-]{1,63}(?<!-)(\\.(?!-)[A-Za-z0-9-]{1,63}(?<!-))*\\.[A-Za-z]{2,}$");

    // Password
    public static final int PASSWORD_MIN_LENGTH = 8;
    public static final int PASSWORD_MAX_LENGTH = 128;

    public static final Pattern UPPERCASE_PATTERN = Pattern.compile(".*[A-Z].*");
    public static final Pattern LOWERCASE_PATTERN = Pattern.compile(".*[a-z].*");
    public static final Pattern DIGIT_PATTERN = Pattern.compile(".*[0-9].*");
    public static final Pattern SPECIAL_CHAR_PATTERN = Pattern.compile(".*[^a-zA-Z0-9].*");


}