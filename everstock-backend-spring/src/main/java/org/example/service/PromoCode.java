package org.example.service;

public enum PromoCode {

    FIRST_ORDER_300EGP_OVER_500(
            "FIRST300",
            true
    ),
    SAVE10(
            "SAVE10",
            false
    ),
    SAVE50(
            "SAVE50",
            false
    );

    private final String code;
    private final boolean enabled;

    PromoCode(
            String code,
            boolean enabled
    ) {
        this.code = code;
        this.enabled = enabled;
    }

    public String getCode() {
        return code;
    }

    public boolean isEnabled() {
        return enabled;
    }

    public static PromoCode fromCode(String code) {

        if (code == null || code.isBlank()) {
            return null;
        }

        for (PromoCode promoCode : values()) {
            if (promoCode.code.equalsIgnoreCase(code.trim())) {
                return promoCode;
            }
        }

        return null;
    }
}