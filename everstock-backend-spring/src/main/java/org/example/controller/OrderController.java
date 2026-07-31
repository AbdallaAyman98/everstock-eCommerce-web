package org.example.controller;

import jakarta.servlet.http.HttpServletRequest;
import org.example.dtos.response.MyOrdersResponseDto;
import org.example.entity.User;
import org.example.exception.ApiSuccess;
import org.example.service.CurrentUserService;
import org.example.service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/orders")
public class OrderController {

    private final OrderService orderService;
    private final CurrentUserService currentUserService;


    public OrderController(
            OrderService orderService,
            CurrentUserService currentUserService
    ) {
        this.orderService = orderService;
        this.currentUserService = currentUserService;
    }

    @GetMapping("/my-orders")
    public ResponseEntity<ApiSuccess<List<MyOrdersResponseDto>>> getMyOrders(
            HttpServletRequest request
    ) {
        UUID userId = currentUserService.getUserId(request);
        return ResponseEntity.ok(
                new ApiSuccess<>(
                        200,
                        "ORDERS_RETRIEVED",
                        "Orders retrieved successfully",
                        orderService.getMyOrders(userId)
                )
        );
    }
}