package com.ecommerce.dto;

import com.ecommerce.model.OrderStatus;

public class OrderStatusUpdateDto {
    private OrderStatus status;

    public OrderStatusUpdateDto() {
    }

    public OrderStatusUpdateDto(OrderStatus status) {
        this.status = status;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }
}
