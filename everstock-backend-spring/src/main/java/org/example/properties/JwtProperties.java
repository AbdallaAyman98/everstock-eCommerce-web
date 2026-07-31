package org.example.properties;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;

import java.time.Duration;

@Configuration
@PropertySource("classpath:auth.properties")
@ConfigurationProperties(prefix = "auth.jwt")
public class JwtProperties {

    private Duration accessTokenExpiration;
    private Duration refreshTokenExpiration;
    private String secretKey;

    public Duration getAccessTokenExpiration() {
        return accessTokenExpiration;
    }

    public void setAccessTokenExpiration(
            Duration accessTokenExpiration
    ) {
        this.accessTokenExpiration = accessTokenExpiration;
    }

    public Duration getRefreshTokenExpiration() {
        return refreshTokenExpiration;
    }

    public void setRefreshTokenExpiration(
            Duration refreshTokenExpiration
    ) {
        this.refreshTokenExpiration = refreshTokenExpiration;
    }

    public String getSecretKey() {
        return secretKey;
    }

    public void setSecretKey(
            String secretKey
    ) {
        this.secretKey = secretKey;
    }
}