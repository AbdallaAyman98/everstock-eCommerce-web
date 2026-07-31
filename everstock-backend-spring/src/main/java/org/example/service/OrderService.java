package org.example.service;

import jakarta.transaction.Transactional;
import org.example.dtos.response.MyOrdersResponseDto;
import org.example.entity.*;
import org.example.exception.OrderNotFoundException;
import org.example.mapper.OrderMapper;
import org.example.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    public OrderService(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Transactional
    public List<MyOrdersResponseDto> getMyOrders(
            UUID userId
    ) {
        return orderRepository
                .findByUserUserIdAndStatusNotOrderByCreatedAtDesc(
                        userId,
                        OrderStatus.EXPIRED
                )
                .stream()
                .map(OrderMapper::toMyOrdersResponseDto)
                .toList();
    }



    public Order createOrderFromCart(
            Cart cart,
            BigDecimal totalAmount,
            String promoCode,
            BigDecimal discountAmount
    ) {
        Order order = new Order();
        order.setUser(cart.getUser());
        order.setStatus(OrderStatus.PENDING);
        order.setTotalAmount(totalAmount);
        order.setPromoCode(promoCode);
        order.setDiscountAmount(discountAmount);

        for (CartItem cartItem : cart.getItems()) {
            Product product = cartItem.getProduct();

            BigDecimal subtotal = product.getPrice()
                    .multiply(BigDecimal.valueOf(cartItem.getQuantity()));

            OrderItem orderItem = new OrderItem();
            orderItem.setProduct(product);
            orderItem.setProductName(product.getName());
            orderItem.setUnitPrice(product.getPrice());
            orderItem.setQuantity(cartItem.getQuantity());
            orderItem.setSubtotal(subtotal);

            order.addItem(orderItem);
        }

        return orderRepository.save(order);
    }

    public Optional<Order> getOrderByUserIdAndStatus(
            UUID userId,
            OrderStatus orderStatus
    ) {
        return orderRepository
                .findFirstByUserUserIdAndStatusOrderByCreatedAtDesc(
                        userId,
                        orderStatus
                );
    }

    public Order save(Order order) {
        return orderRepository.save(order);
    }


}