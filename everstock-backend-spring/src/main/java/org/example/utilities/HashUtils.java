package org.example.utilities;

import org.bouncycastle.crypto.generators.Argon2BytesGenerator;
import org.bouncycastle.crypto.params.Argon2Parameters;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.util.Base64;

public final class HashUtils {

    // Argon2 tuning parameters — adjust MEMORY_KB/ITERATIONS to balance
    // security vs. server cost. These are reasonable interactive-login defaults.
    private static final int SALT_LENGTH = 16;      // bytes
    private static final int HASH_LENGTH = 32;      // bytes
    private static final int ITERATIONS = 3;
    private static final int MEMORY_KB = 65536;     // 64 MB
    private static final int PARALLELISM = 1;

    private HashUtils() {
    }

    public static String sha1Hex(String value) {

        try {

            MessageDigest digest =
                    MessageDigest.getInstance("SHA-1");

            byte[] hash = digest.digest(
                    value.getBytes(StandardCharsets.UTF_8)
            );

            StringBuilder builder =
                    new StringBuilder(hash.length * 2);

            for (byte b : hash) {
                builder.append(
                        String.format("%02X", b)
                );
            }

            return builder.toString();

        } catch (NoSuchAlgorithmException exception) {

            throw new IllegalStateException(
                    "SHA-1 algorithm unavailable",
                    exception
            );
        }
    }

    /**
     * Hashes the given value with Argon2id and a random salt.
     * The returned string encodes the salt and hash together
     * (base64url, colon-separated) so it can be stored as a single
     * column and later verified with {@link #argon2Verify}.
     */
    public static String argon2Hash(String value) {

        byte[] salt = new byte[SALT_LENGTH];
        new SecureRandom().nextBytes(salt);

        byte[] hash = computeArgon2(value, salt, HASH_LENGTH);

        return Base64.getUrlEncoder().withoutPadding().encodeToString(salt)
                + ":"
                + Base64.getUrlEncoder().withoutPadding().encodeToString(hash);
    }

    /**
     * Verifies a plaintext value against a previously generated
     * {@link #argon2Hash} output. Uses a constant-time comparison
     * to avoid leaking timing information about the hash.
     */
    public static boolean argon2Verify(String value, String encoded) {

        String[] parts = encoded.split(":", 2);
        if (parts.length != 2) {
            throw new IllegalArgumentException("Malformed Argon2 hash string");
        }

        byte[] salt = Base64.getUrlDecoder().decode(parts[0]);
        byte[] expectedHash = Base64.getUrlDecoder().decode(parts[1]);

        byte[] actualHash = computeArgon2(value, salt, expectedHash.length);

        return constantTimeEquals(expectedHash, actualHash);
    }

    private static byte[] computeArgon2(String value, byte[] salt, int outputLength) {

        Argon2Parameters params = new Argon2Parameters.Builder(Argon2Parameters.ARGON2_id)
                .withVersion(Argon2Parameters.ARGON2_VERSION_13)
                .withIterations(ITERATIONS)
                .withMemoryAsKB(MEMORY_KB)
                .withParallelism(PARALLELISM)
                .withSalt(salt)
                .build();

        Argon2BytesGenerator generator = new Argon2BytesGenerator();
        generator.init(params);

        byte[] output = new byte[outputLength];
        generator.generateBytes(value.getBytes(StandardCharsets.UTF_8), output);

        return output;
    }

    private static boolean constantTimeEquals(byte[] a, byte[] b) {

        if (a.length != b.length) {
            return false;
        }

        int diff = 0;
        for (int i = 0; i < a.length; i++) {
            diff |= a[i] ^ b[i];
        }
        return diff == 0;
    }


    public static String sha256Hex(String value) {

        try {

            MessageDigest digest =
                    MessageDigest.getInstance("SHA-256");

            byte[] hash = digest.digest(
                    value.getBytes(StandardCharsets.UTF_8)
            );

            StringBuilder builder =
                    new StringBuilder(hash.length * 2);

            for (byte b : hash) {
                builder.append(
                        String.format("%02x", b)
                );
            }

            return builder.toString();

        } catch (NoSuchAlgorithmException exception) {

            throw new IllegalStateException(
                    "SHA-256 algorithm unavailable",
                    exception
            );
        }
    }



}