package org.example;

public final class ApiPaths {

    private ApiPaths() {
        throw new AssertionError("Utility class - not instantiable");
    }

    // Versions
    public static final String API_V1 = "/api/v1";
    public static final String API_V2 = "/api/v2";

    // Resources
    public static final String AUTH = "/auth";
    public static final String USERS = "/users";
    public static final String PROFILES = "/profiles";
    public static final String PRODUCTS = "/products";
    public static final String CART = "/cart";
    public static final String ORDERS = "/orders";
    public static final String PAYMENTS = "/payments";

    // V1
    public static final String API_V1_AUTH = API_V1 + AUTH;
    public static final String API_V1_USERS = API_V1 + USERS;
    public static final String API_V1_PROFILES = API_V1 + PROFILES;
    public static final String API_V1_PRODUCTS = API_V1 + PRODUCTS;
    public static final String API_V1_CART = API_V1 + CART;
    public static final String API_V1_ORDERS = API_V1 + ORDERS;
    public static final String API_V1_PAYMENTS = API_V1 + PAYMENTS;

    // V2
    public static final String API_V2_AUTH = API_V2 + AUTH;
    public static final String API_V2_USERS = API_V2 + USERS;
    public static final String API_V2_PROFILES = API_V2 + PROFILES;
    public static final String API_V2_PRODUCTS = API_V2 + PRODUCTS;
    public static final String API_V2_CART = API_V2 + CART;
    public static final String API_V2_ORDERS = API_V2 + ORDERS;
    public static final String API_V2_PAYMENTS = API_V2 + PAYMENTS;
}