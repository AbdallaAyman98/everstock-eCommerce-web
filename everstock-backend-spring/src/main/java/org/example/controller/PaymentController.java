package org.example.controller;

import jakarta.validation.Valid;
import org.example.dtos.request.CardPaymentRequestDto;
import org.example.dtos.response.PaymentResponseDto;
import org.example.entity.Payment;
import org.example.exception.ApiSuccess;
import org.example.mapper.PaymentMapper;
import org.example.service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(
            PaymentService paymentService
    ) {
        this.paymentService = paymentService;
    }



    @PostMapping("/{paymentId}/pay")
    public ResponseEntity<ApiSuccess<PaymentResponseDto>> pay(
            @PathVariable UUID paymentId,
            @Valid @RequestBody CardPaymentRequestDto requestDto
    ) {

        Payment payment = paymentService.pay(
                paymentId,
                requestDto
        );

        return ResponseEntity.ok(
                new ApiSuccess<>(
                        200,
                        "PAYMENT_SUCCESS",
                        "Payment completed successfully",
                        PaymentMapper.toResponseDto(payment)
                )
        );
    }
}