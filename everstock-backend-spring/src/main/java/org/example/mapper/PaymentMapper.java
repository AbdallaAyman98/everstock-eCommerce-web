package org.example.mapper;

import org.example.dtos.response.PaymentResponseDto;
import org.example.entity.Order;
import org.example.entity.Payment;


public final class PaymentMapper {

    private PaymentMapper() {
    }

    public static PaymentResponseDto toResponseDto(
            Payment payment
    ) {
        Order order = payment.getOrder();

        return new PaymentResponseDto(
                payment.getPaymentId(),
                order.getId(),
                payment.getPaymentMethod().name(),
                payment.getStatus().name(),
                order.getStatus().name(),
                payment.getAmount(),
                payment.getTransactionReference(),
                payment.getPaidAt()
        );
    }
}