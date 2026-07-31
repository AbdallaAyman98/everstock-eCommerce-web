package org.example.mapper;

import org.example.dtos.response.MyOrderItemResponseDto;
import org.example.dtos.response.MyOrdersResponseDto;
import org.example.dtos.response.OrderItemResponseDto;
import org.example.dtos.response.OrderResponseDto;
import org.example.entity.Address;
import org.example.entity.Order;
import org.example.entity.OrderItem;
import org.example.entity.Payment;

import java.util.List;

public final class OrderMapper {

    private OrderMapper() {
    }

    public static OrderResponseDto toOrderResponseDto(
            Order order
    ) {
        List<OrderItemResponseDto> items = order.getItems()
                .stream()
                .map(OrderMapper::toOrderItemResponseDto)
                .toList();

        return new OrderResponseDto(
                order.getId(),
                order.getTotalAmount(),
                order.getDiscountAmount(),
                order.getPromoCode(),
                order.getStatus().name(),
                order.getCreatedAt(),
                items
        );
    }

    public static OrderItemResponseDto toOrderItemResponseDto(
            OrderItem item
    ) {
        return new OrderItemResponseDto(
                item.getProduct().getId(),
                item.getProductName(),
                item.getUnitPrice(),
                item.getQuantity(),
                item.getSubtotal()
        );
    }


    public static MyOrdersResponseDto toMyOrdersResponseDto(
            Order order
    ) {
        Address address = order.getDeliveryAddress();
        Payment payment = order.getPayment();

        var items = order.getItems()
                .stream()
                .map(item -> new MyOrderItemResponseDto(
                        item.getProductName(),
                        item.getUnitPrice(),
                        item.getQuantity(),
                        item.getSubtotal()
                ))
                .toList();

        int totalItems = order.getItems()
                .stream()
                .mapToInt(OrderItem::getQuantity)
                .sum();

        return new MyOrdersResponseDto(
                order.getId(),
                order.getStatus(),
                totalItems,
                order.getTotalAmount(),
                order.getDiscountAmount(),
                order.getPromoCode(),
                order.getDeliveryMethod(),
                address != null ? address.getStreet() : null,
                address != null ? address.getBuilding() : null,
                address != null ? address.getApartment() : null,
                address != null ? address.getCity() : null,
                order.getCreatedAt(),
                order.getEstimatedDeliveryAt(),
                order.getDeliveredAt(),
                payment != null ? payment.getPaymentId() : null,
                payment != null ? payment.getPaymentMethod() : null,
                payment != null ? payment.getStatus() : null,
                payment != null ? payment.getAmount() : null,
                payment != null
                        ? payment.getTransactionReference()
                        : null,
                payment != null ? payment.getPaidAt() : null,
                items
        );
    }

}