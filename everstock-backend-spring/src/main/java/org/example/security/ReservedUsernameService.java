//package org.example.security;
//
//import jakarta.annotation.PostConstruct;
//import org.example.utilities.Logger;
//import org.example.utilities.TextFileSetLoader;
//import org.springframework.stereotype.Service;
//
//import java.io.IOException;
//import java.util.Locale;
//import java.util.Set;
//
///**
// * Service for detecting reserved usernames.
// * Loads a list of reserved usernames from a text file on startup.
// */
//@Service
//public class ReservedUsernameService {
//
//    /** Path to the file containing reserved usernames */
//    private static final String RESERVED_USERNAMES_FILE =
//            "/security/reserved-usernames.txt";
//
//    private final TextFileSetLoader fileLoader;
//
//    /** Set of loaded reserved usernames (lowercased) */
//    private Set<String> usernames = Set.of();
//
//    public ReservedUsernameService(TextFileSetLoader fileLoader) {
//        this.fileLoader = fileLoader;
//    }
//
//    @PostConstruct
//    void load() throws IOException {
//        usernames = Set.copyOf(
//                fileLoader.load(RESERVED_USERNAMES_FILE)
//        );
//    }
//
//    /**
//     * Checks if the given username is reserved.
//     *
//     * @param username the username to check (case-insensitive)
//     * @return true if the username is reserved
//     */
//    public boolean isReserved(String username) {
//        return usernames.contains(
//                username.toLowerCase(Locale.ROOT)
//        );
//    }
//}