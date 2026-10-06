package com.ecommerce.service;

import com.ecommerce.dto.CheckoutDto;
import com.ecommerce.model.Order;
import com.ecommerce.model.OrderItem;
import com.ecommerce.model.OrderStatus;
import com.ecommerce.repository.OrderRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final IdSequenceService idSequenceService;

    public OrderService(OrderRepository orderRepository, IdSequenceService idSequenceService) {
        this.orderRepository = orderRepository;
        this.idSequenceService = idSequenceService;
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    public List<Order> getOrdersByPhone(String phone) {
        return orderRepository.findByCustomerPhoneOrderByCreatedAtDesc(phone);
    }

    public Order placeOrder(CheckoutDto dto) {
        Order order = Order.builder()
                .id(idSequenceService.nextId("orders"))
                .customerName(dto.getCustomerName())
                .customerPhone(dto.getCustomerPhone())
                .deliveryAddress(dto.getDeliveryAddress())
                .status(OrderStatus.PLACED)
                .createdAt(LocalDateTime.now())
                .totalAmount(BigDecimal.ZERO)
                .items(new ArrayList<>())
                .build();

        BigDecimal total = BigDecimal.ZERO;

        if (dto.getItems() != null) {
            for (CheckoutDto.CheckoutItemDto itemDto : dto.getItems()) {
                BigDecimal unitPrice = itemDto.getUnitPrice() != null ? itemDto.getUnitPrice() : BigDecimal.ZERO;
                int quantity = itemDto.getQuantity() != null ? itemDto.getQuantity() : 1;
                BigDecimal subtotal = unitPrice.multiply(BigDecimal.valueOf(quantity));
                total = total.add(subtotal);

                OrderItem orderItem = OrderItem.builder()
                        .productId(itemDto.getProductId())
                        .productTitle(itemDto.getProductTitle() != null ? itemDto.getProductTitle() : "Product")
                        .quantity(quantity)
                        .unitPrice(unitPrice)
                        .subtotal(subtotal)
                        .order(order)
                        .build();

                order.getItems().add(orderItem);
            }
        }

        order.setTotalAmount(total);
        return orderRepository.save(order);
    }

    public Optional<Order> updateOrderStatus(Long orderId, OrderStatus newStatus) {
        return orderRepository.findById(orderId).map(order -> {
            order.setStatus(newStatus);
            return orderRepository.save(order);
        });
    }
}
