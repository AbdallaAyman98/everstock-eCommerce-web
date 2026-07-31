package org.example.service;

import jakarta.transaction.Transactional;
import org.example.dtos.response.CartItemResponseDto;
import org.example.dtos.response.CartResponseDto;
import org.example.entity.Cart;
import org.example.entity.CartItem;
import org.example.entity.Product;
import org.example.entity.User;
import org.example.exception.CartValidationException;
import org.example.exception.UserNotFoundException;
import org.example.mapper.ProductMapper;
import org.example.repository.CartItemRepository;
import org.example.repository.CartRepository;
import org.example.repository.ProductRepository;
import org.example.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class CartService {

    private static final int MIN_ITEM_QUANTITY = 1;
    private static final int MAX_ITEM_QUANTITY = 10;

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final InventoryService inventoryService;

    public CartService(
            CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            ProductRepository productRepository,
            UserRepository userRepository,
            InventoryService inventoryService
    ) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.inventoryService = inventoryService;
    }

    @Transactional
    public void addItem(UUID userId, Long productId, int quantity) {
        validateQuantity(quantity);

        Cart cart = getOrCreateCart(userId);
        Product product = getProduct(productId);

        CartItem cartItem = cartItemRepository
                .findByCart_IdAndProduct_Id(cart.getId(), productId)
                .orElseGet(() -> createNewCartItem(cart, product));

        int updatedQuantity = cartItem.getQuantity() + quantity;

        validateQuantity(updatedQuantity);
        validateStock(productId, updatedQuantity);

        cartItem.setQuantity(updatedQuantity);
        cartItemRepository.save(cartItem);
    }

    @Transactional
    public void updateQuantity(UUID userId, Long productId, int quantity) {
        Cart cart = getOrCreateCart(userId);

        CartItem cartItem = cartItemRepository
                .findByCart_IdAndProduct_Id(cart.getId(), productId)
                .orElseThrow(() -> new CartValidationException("Cart item not found"));

        if (quantity <= 0) {
            cartItemRepository.delete(cartItem);
            return;
        }

        validateQuantity(quantity);
        validateStock(productId, quantity);

        cartItem.setQuantity(quantity);
    }

    @Transactional
    public CartResponseDto getCart(UUID userId) {
        Cart cart = getOrCreateCart(userId);

        List<CartItemResponseDto> items = cart.getItems().stream()
                .map(this::toCartItemResponseDto)
                .toList();

        int totalItems = items.stream()
                .mapToInt(CartItemResponseDto::quantity)
                .sum();

        BigDecimal totalPrice = items.stream()
                .map(CartItemResponseDto::subTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return new CartResponseDto(items, totalItems, totalPrice);
    }

    @Transactional
    public void removeItem(UUID userId, Long productId) {
        Cart cart = getOrCreateCart(userId);
        cartItemRepository.deleteByCart_IdAndProduct_Id(cart.getId(), productId);
    }

    @Transactional
    public void clearCart(UUID userId) {
        Cart cart = getOrCreateCart(userId);
        cartItemRepository.deleteAll(cart.getItems());
        cart.getItems().clear();
    }

    public Cart getOrCreateCart(UUID userId) {
        return cartRepository.findByUser_UserId(userId)
                .orElseGet(() -> createNewCart(userId));
    }

    private Product getProduct(Long productId) {
        return productRepository.findById(productId)
                .orElseThrow(() -> new CartValidationException("Product not found"));
    }

    private void validateQuantity(int quantity) {
        if (quantity < MIN_ITEM_QUANTITY) {
            throw new CartValidationException("Quantity must be at least 1");
        }

        if (quantity > MAX_ITEM_QUANTITY) {
            throw new CartValidationException("Maximum quantity per item is 10");
        }
    }

    private void validateStock(Long productId, int requestedQuantity) {
        try {
            inventoryService.validateAvailableStock(productId, requestedQuantity);
        } catch (CartValidationException ex) {
            throw CartValidationException.fromSimpleMap(
                    "Insufficient stock",
                    Map.of(
                            "productId", String.valueOf(productId),
                            "error", ex.getMessage()
                    )
            );
        }
    }

    private CartItem createNewCartItem(Cart cart, Product product) {
        CartItem cartItem = new CartItem();
        cartItem.setCart(cart);
        cartItem.setProduct(product);
        cartItem.setQuantity(0);
        return cartItem;
    }

    private Cart createNewCart(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        Cart cart = new Cart();
        cart.setUser(user);

        return cartRepository.save(cart);
    }

    private CartItemResponseDto toCartItemResponseDto(CartItem item) {
        Product product = item.getProduct();

        BigDecimal subTotal = product.getPrice()
                .multiply(BigDecimal.valueOf(item.getQuantity()));

        return new CartItemResponseDto(
                ProductMapper.toProductResponseDto(product),
                item.getQuantity(),
                subTotal
        );
    }
}