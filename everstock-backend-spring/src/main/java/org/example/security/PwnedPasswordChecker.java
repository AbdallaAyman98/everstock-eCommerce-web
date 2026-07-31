package org.example.security;

import org.example.constant.TimeConstants;
import org.example.utilities.HashUtils;
import org.example.utilities.Logger;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;

/**
 * Checks if a password has been breached using the Have I Been Pwned (HIBP) API.
 * Implements k-anonymity by sending only the first 5 characters of the SHA-1 hash.
 */
@Component
public class PwnedPasswordChecker implements PasswordBreachChecker {

    private static final String PWNED_PASSWORDS_API_BASE =
            "https://api.pwnedpasswords.com/range/";

    private static final String USER_AGENT = "EverStock/1.0";

    private final HttpClient httpClient;

    public PwnedPasswordChecker(HttpClient httpClient) {
        this.httpClient = httpClient;
    }

    @Override
    public boolean isBreached(String password) {
        if (password == null || password.isBlank()) {
            return false;
        }

        try {
            String sha1Hash = HashUtils.sha1Hex(password);
            String prefix = sha1Hash.substring(0, 5);
            String suffix = sha1Hash.substring(5);

            HttpRequest request = buildPwnedRequest(prefix);

            HttpResponse<String> response = sendWithRetry(request);

            if (response.statusCode() != 200) {
                Logger.warn("HIBP lookup returned status {}", response.statusCode());
                return false;
            }

            return containsHashSuffix(response.body(), suffix);

        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            Logger.warn("HIBP lookup interrupted");
            return false;

        } catch (Exception e) {
            Logger.warn("HIBP lookup failed: {}", e.getMessage());
            return false;
        }
    }

    /**
     * Builds the HTTP request to the HIBP range API.
     */
    private HttpRequest buildPwnedRequest(String hashPrefix) {
        return HttpRequest.newBuilder()
                .uri(URI.create(PWNED_PASSWORDS_API_BASE + hashPrefix))
                .header("User-Agent", USER_AGENT)
                .header("Accept", "text/plain")
                .timeout(TimeConstants.HTTP_REQUEST_TIMEOUT)
                .GET()
                .build();
    }

    /**
     * Sends the request with a single retry on IOException.
     */
    private HttpResponse<String> sendWithRetry(HttpRequest request)
            throws IOException, InterruptedException {

        try {
            return httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        } catch (IOException e) {
            Logger.warn("HIBP request failed, retrying once");
            return httpClient.send(request, HttpResponse.BodyHandlers.ofString());
        }
    }

    /**
     * Checks if the response body contains the target hash suffix (k-anonymity check).
     */
    private boolean containsHashSuffix(String responseBody, String targetSuffix) {
        return responseBody.lines()
                .map(line -> line.split(":"))
                .anyMatch(parts ->
                        parts.length == 2 &&
                                parts[0].equalsIgnoreCase(targetSuffix)
                );
    }
}