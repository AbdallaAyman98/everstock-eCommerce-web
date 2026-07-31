package org.example.service;

import jakarta.transaction.Transactional;
import org.example.dtos.request.CardPaymentRequestDto;
import org.example.entity.*;
import org.example.exception.PaymentFailedException;
import org.example.exception.PaymentNotFoundException;
import org.example.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final CardService cardService;
    private final CartService cartService;

    public PaymentService(PaymentRepository paymentRepository,
                          CardService cardService,
                          CartService cartService
    ) {
        this.paymentRepository = paymentRepository;
        this.cardService = cardService;
        this.cartService = cartService;
    }

    @Transactional
    public void setPendingPaymentsToExpired(UUID userId) {
        paymentRepository
                .findAllByOrderUserUserIdAndStatus(
                        userId,
                        PaymentStatus.PENDING
                )
                .forEach(payment -> {
                    payment.setStatus(PaymentStatus.EXPIRED);
                    paymentRepository.save(payment);
                });
    }



    @Transactional
    public Payment pay(
            UUID paymentId,
            CardPaymentRequestDto requestDto
    ) {
        Payment payment = paymentRepository
                .findById(paymentId)
                .orElseThrow(() -> new PaymentNotFoundException(
                        "Payment not found"
                ));

        if (payment.getPaymentMethod() != PaymentMethod.CARD) {
            throw new PaymentFailedException(
                    "Only card payments can be paid through this endpoint"
            );
        }

        if (payment.getStatus() == PaymentStatus.PAID) {
            return payment;
        }

        Order order = payment.getOrder();

        BigDecimal totalAmountToBePaid =
                order.getTotalAmount();

        CardValidationResult validationResult =
                cardService.validatePayment(
                        requestDto,
                        totalAmountToBePaid
                );

        if (!validationResult.approved()) {
            throw new PaymentFailedException(
                    validationResult.message()
            );
        }

        LocalDateTime paidAt = LocalDateTime.now();

        payment.setAmount(totalAmountToBePaid);
        payment.setStatus(PaymentStatus.PAID);
        payment.setPaidAt(paidAt);

        order.setStatus(OrderStatus.PROCESSING);
        order.setDeliveredAt(null);
        order.setEstimatedDeliveryAt(
                paidAt.plusMinutes(
                        resolveDeliveryMinutes(
                                order.getDeliveryMethod()
                        )
                )
        );
        cartService.clearCart(payment.getOrder().getUser().getUserId());
        return paymentRepository.save(payment);
    }


    public Payment createPendingPaymentIfMissing(Order order) {
        return paymentRepository.findByOrder(order)
                .orElseGet(() -> {
                    Payment payment = new Payment();

                    payment.setOrder(order);
                    payment.setAmount(order.getTotalAmount());
                    payment.setCurrency("EGP");
                    payment.setPaymentMethod(order.getPaymentMethod());
                    payment.setStatus(PaymentStatus.PENDING);
                    payment.setTransactionReference(
                            "PAY-" + UUID.randomUUID()
                    );

                    return paymentRepository.save(payment);
                });
    }

    @Transactional
    public Payment createFreshPendingPayment(Order order) {
        Payment payment = new Payment();

        payment.setOrder(order);
        payment.setAmount(order.getTotalAmount());
        payment.setCurrency("EGP");
        payment.setPaymentMethod(order.getPaymentMethod());
        payment.setStatus(PaymentStatus.PENDING);
        payment.setTransactionReference("PAY-" + UUID.randomUUID());

        return paymentRepository.save(payment);
    }



//    ================== Private Helpers  ==================
    private int resolveDeliveryMinutes(
            DeliveryMethod deliveryMethod
    ) {
        return switch (deliveryMethod) {
            case EXPRESS -> ThreadLocalRandom.current()
                    .nextInt(10, 16);

            case STANDARD -> ThreadLocalRandom.current()
                    .nextInt(30, 46);
        };
    }

}
