package com.ecommerce.dto;

import com.ecommerce.model.OrderStatus;

public class StatusUpdateDto {
    private OrderStatus status;

    public StatusUpdateDto() {
    }

    public StatusUpdateDto(OrderStatus status) {
        this.status = status;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }
}
