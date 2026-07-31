package org.example.dtos.request;

/**
 * DTO for adding an item to the shopping cart.
 */
public record AddCartItemRequestDto(

        Long productId,

        Integer quantity

) {}