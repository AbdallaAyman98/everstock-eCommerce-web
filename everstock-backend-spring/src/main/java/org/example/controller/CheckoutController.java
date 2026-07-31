package org.example.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.example.dtos.request.CheckoutDetailsRequestDto;
import org.example.dtos.request.CheckoutRequestDto;
import org.example.dtos.response.CartResponseDto;
import org.example.dtos.response.CheckoutDetailsResponseDto;
import org.example.dtos.response.OrderResponseDto;
import org.example.dtos.response.PromoCheckResponseDto;
import org.example.entity.User;
import org.example.exception.ApiSuccess;
import org.example.service.CartService;
import org.example.service.CheckoutService;
import org.example.service.CurrentUserService;
import org.example.service.PromoCheckerService;
import org.example.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/checkout")
public class CheckoutController {

    private final CheckoutService checkoutService;
    private final CurrentUserService currentUserService;
    private final PromoCheckerService promoCheckerService;
    private final UserService userService;
    private final CartService cartService;

    public CheckoutController(
            CheckoutService checkoutService,
            CurrentUserService currentUserService,
            PromoCheckerService promoCheckerService,
            UserService userService,
            CartService cartService) {
        this.checkoutService = checkoutService;
        this.currentUserService = currentUserService;
        this.promoCheckerService = promoCheckerService;
        this.userService = userService;
        this.cartService = cartService;
    }

    @GetMapping("/promo/{promoCode}")
    public ResponseEntity<ApiSuccess<PromoCheckResponseDto>> checkPromo(
            @PathVariable String promoCode,
            HttpServletRequest request) {

        UUID userId = getCurrentUserId(request);

        User user = userService.getUserById(userId);
        CartResponseDto cart = cartService.getCart(userId);

        PromoCheckResponseDto response = promoCheckerService.checkPromoEligibility(
                user,
                promoCode,
                cart.totalPrice()
        );

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "PROMO_CHECK_SUCCESS",
                "Promo code checked successfully",
                response
        ));
    }

    @PostMapping
    public ResponseEntity<ApiSuccess<OrderResponseDto>> checkout(
            @RequestBody CheckoutRequestDto requestDto,
            HttpServletRequest request) {

        UUID userId = getCurrentUserId(request);

        OrderResponseDto response = checkoutService.checkout(
                userId,
                requestDto.promoCode()
        );

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "CHECKOUT_SUCCESS",
                "Checkout completed successfully",
                response
        ));
    }


    @PostMapping("/details")
    public ResponseEntity<ApiSuccess<CheckoutDetailsResponseDto>> checkoutDetails(
            @Valid @RequestBody CheckoutDetailsRequestDto requestDto,
            HttpServletRequest request
    ) {
        UUID userId = getCurrentUserId(request);

        CheckoutDetailsResponseDto response =
                checkoutService.checkoutDetails(
                        userId,
                        requestDto
                );

        return ResponseEntity.ok(
                new ApiSuccess<>(
                        200,
                        "CHECKOUT_SUCCESS",
                        "Checkout details completed successfully",
                        response
                )
        );
    }
    
    /**
     * Helper method to retrieve the current user ID from the request.
     * Used across endpoints to avoid duplication.
     */
    private UUID getCurrentUserId(HttpServletRequest request) {
        return currentUserService.getUserId(request);
    }
}