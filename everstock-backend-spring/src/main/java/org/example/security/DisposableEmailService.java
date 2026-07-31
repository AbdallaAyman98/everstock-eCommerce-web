//package org.example.security;
//
//import jakarta.annotation.PostConstruct;
//import org.example.utilities.TextFileSetLoader;
//import org.springframework.stereotype.Service;
//
//import java.io.IOException;
//import java.util.Set;
//
///**
// * Service for detecting disposable (temporary) email domains.
// * Loads a list of known disposable domains from a text file on startup.
// */
//@Service
//public class DisposableEmailService {
//
//    /** Path to the file containing disposable email domains */
//    private static final String DISPOSABLE_DOMAINS_FILE =
//            "/security/disposable-email-domains.txt";
//
//    private final TextFileSetLoader fileLoader;
//
//    /** Set of loaded disposable domains (lowercased) */
//    private Set<String> domains = Set.of();
//
//    public DisposableEmailService(TextFileSetLoader fileLoader) {
//        this.fileLoader = fileLoader;
//    }
//
//    @PostConstruct
//    void load() throws IOException {
//        domains = Set.copyOf(
//                fileLoader.load(DISPOSABLE_DOMAINS_FILE)
//        );
//    }
//
//    /**
//     * Checks if the given domain is a known disposable email provider.
//     *
//     * @param domain the email domain to check (case-insensitive)
//     * @return true if the domain is disposable
//     */
//    public boolean isDisposable(String domain) {
//        return domains.contains(domain.toLowerCase());
//    }
//}