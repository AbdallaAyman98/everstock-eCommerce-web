package org.example.utilities;

import org.example.constant.TimeConstants;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.net.http.HttpClient;

@Configuration
public class HttpClientConfig {

    @Bean
    public HttpClient httpClient() {
        return HttpClient.newBuilder()
                .connectTimeout(TimeConstants.HTTP_CONNECT_TIMEOUT)
                .build();
    }
}