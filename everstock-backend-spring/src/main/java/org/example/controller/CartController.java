package org.example.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.example.dtos.request.AddCartItemRequestDto;
import org.example.dtos.request.UpdateCartItemRequest;
import org.example.dtos.response.CartResponseDto;
import org.example.exception.ApiSuccess;
import org.example.service.CartService;
import org.example.service.CurrentUserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/cart")
public class CartController {

    private final CartService cartService;
    private final CurrentUserService currentUserService;

    public CartController(
            CartService cartService,
            CurrentUserService currentUserService) {
        this.cartService = cartService;
        this.currentUserService = currentUserService;
    }

    @GetMapping
    public ResponseEntity<ApiSuccess<CartResponseDto>> getCart(
            HttpServletRequest request) {

        UUID userId = getCurrentUserId(request);

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "CART_FOUND",
                "Cart retrieved successfully",
                cartService.getCart(userId)
        ));
    }

    @PostMapping("/items")
    public ResponseEntity<ApiSuccess<Void>> addItem(
            HttpServletRequest request,
            @RequestBody AddCartItemRequestDto incomingRequest) {

        UUID userId = getCurrentUserId(request);

        cartService.addItem(
                userId,
                incomingRequest.productId(),
                incomingRequest.quantity()
        );

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "CART_ITEM_ADDED",
                "Item added to cart successfully",
                null
        ));
    }

    @PatchMapping("/items/{productId}")
    public ResponseEntity<ApiSuccess<Void>> updateQuantity(
            HttpServletRequest request,
            @PathVariable Long productId,
            @RequestBody UpdateCartItemRequest incomingRequest) {

        UUID userId = getCurrentUserId(request);

        cartService.updateQuantity(
                userId,
                productId,
                incomingRequest.quantity()
        );

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "CART_ITEM_UPDATED",
                "Cart item updated successfully",
                null
        ));
    }

    @DeleteMapping("/items/{productId}")
    public ResponseEntity<ApiSuccess<Void>> removeItem(
            HttpServletRequest request,
            @PathVariable Long productId) {

        UUID userId = getCurrentUserId(request);

        cartService.removeItem(userId, productId);

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "CART_ITEM_REMOVED",
                "Cart item removed successfully",
                null
        ));
    }

    @DeleteMapping
    public ResponseEntity<ApiSuccess<Void>> clearCart(
            HttpServletRequest request) {

        UUID userId = getCurrentUserId(request);

        cartService.clearCart(userId);

        return ResponseEntity.ok(new ApiSuccess<>(
                200,
                "CART_CLEARED",
                "Cart cleared successfully",
                null
        ));
    }

    /**
     * Helper method to retrieve the current user ID from the request.
     * Used across all endpoints to avoid code duplication.
     */
    private UUID getCurrentUserId(HttpServletRequest request) {
        return currentUserService.getUserId(request);
    }
}