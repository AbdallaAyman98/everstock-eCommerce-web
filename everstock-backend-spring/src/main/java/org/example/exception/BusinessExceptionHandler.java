package org.example.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/**
 * Exception handler for business logic and domain-specific errors.
 */
@RestControllerAdvice
public class BusinessExceptionHandler {

    @ExceptionHandler(CartValidationException.class)
    public ResponseEntity<ApiError> handleCartValidationException(
            CartValidationException exception
    ) {
        return ResponseEntity.badRequest()
                .body(new ApiError(
                        400,
                        "CART_VALIDATION_ERROR",
                        exception.getMessage(),
                        exception.getErrors()
                ));
    }
    @ExceptionHandler(InvalidPromoCodeException.class)
    public ResponseEntity<ApiError> handleInvalidPromoCode(InvalidPromoCodeException exception) {
        return ResponseEntity.badRequest()
                .body(new ApiError(
                        400,
                        "INVALID_PROMO_CODE",
                        exception.getMessage(),
                        null
                ));
    }

    @ExceptionHandler(ProductNotFoundException.class)
    public ResponseEntity<ApiError> handleProductNotFound(ProductNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ApiError(
                        404,
                        "PRODUCT_NOT_FOUND",
                        ex.getMessage(),
                        null
                ));
    }

    @ExceptionHandler(OrderNotFoundException.class)
    public ResponseEntity<ApiError> handleOrderNotFound(
            OrderNotFoundException exception
    ) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ApiError(
                        404,
                        "ORDER_NOT_FOUND",
                        exception.getMessage(),
                        null
                ));
    }

    @ExceptionHandler(PaymentNotFoundException.class)
    public ResponseEntity<ApiError> handlePaymentNotFound(
            PaymentNotFoundException exception
    ) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ApiError(
                        404,
                        "PAYMENT_NOT_FOUND",
                        exception.getMessage(),
                        null
                ));
    }

    @ExceptionHandler(PaymentFailedException.class)
    public ResponseEntity<ApiError> handlePaymentFailed(
            PaymentFailedException exception
    ) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ApiError(
                        400,
                        "PAYMENT_FAILED",
                        exception.getMessage(),
                        null
                ));
    }
}