package org.example.utilities;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Collectors;

@Component
public class TextFileSetLoader {

    private static final Logger LOGGER =
            LoggerFactory.getLogger(TextFileSetLoader.class);

    public Set<String> load(String resourcePath) throws IOException {

        LOGGER.info("Loading resource {}", resourcePath);

        var inputStream =
                getClass().getResourceAsStream(resourcePath);

        if (inputStream == null) {
            throw new IOException(
                    "Resource not found: " + resourcePath
            );
        }

        try (var reader = new BufferedReader(
                new InputStreamReader(
                        inputStream,
                        StandardCharsets.UTF_8
                )
        )) {
            return reader.lines()
                    .map(String::trim)
                    .map(s -> s.toLowerCase(Locale.ROOT))
                    .filter(line -> !line.isBlank())
                    .filter(line -> !line.startsWith("#"))
                    .collect(Collectors.toSet());
        }
    }
}