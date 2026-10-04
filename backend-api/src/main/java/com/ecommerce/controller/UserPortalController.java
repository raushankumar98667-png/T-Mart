package com.ecommerce.controller;

import com.ecommerce.dto.*;
import com.ecommerce.model.Banner;
import com.ecommerce.model.Order;
import com.ecommerce.model.Product;
import com.ecommerce.model.UserProfile;
import com.ecommerce.service.BannerService;
import com.ecommerce.service.OrderService;
import com.ecommerce.service.ProductService;
import com.ecommerce.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/user")
public class UserPortalController {

    private final ProductService productService;
    private final BannerService bannerService;
    private final OrderService orderService;
    private final UserService userService;

    public UserPortalController(ProductService productService, BannerService bannerService, OrderService orderService, UserService userService) {
        this.productService = productService;
        this.bannerService = bannerService;
        this.orderService = orderService;
        this.userService = userService;
    }

    // --- JWT Authentication Endpoints ---
    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequestDto dto) {
        try {
            AuthResponseDto response = userService.register(dto);
            return ResponseEntity.status(HttpStatus.CREATED).body(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody LoginRequestDto dto) {
        try {
            AuthResponseDto response = userService.login(dto);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(Map.of("error", e.getMessage()));
        }
    }

    // --- Promotional Banners ---
    @GetMapping("/banners")
    public ResponseEntity<List<Banner>> getActiveBanners() {
        return ResponseEntity.ok(bannerService.getActiveBanners());
    }

    // --- Product Catalog & Search ---
    @GetMapping("/products")
    public ResponseEntity<List<Product>> getProducts(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String search) {
        if ((category != null && !category.equalsIgnoreCase("All")) || (search != null && !search.isBlank())) {
            return ResponseEntity.ok(productService.searchProducts(search, category));
        }
        return ResponseEntity.ok(productService.getAllProducts());
    }

    @GetMapping("/products/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id) {
        return productService.getProductById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // --- Customer Profile & Addresses ---
    @GetMapping("/profile")
    public ResponseEntity<UserProfileDto> getUserProfile(
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        UserProfile user = userService.getUserByToken(authHeader).orElseGet(userService::getDefaultUser);
        return ResponseEntity.ok(userService.toDto(user));
    }

    @PostMapping("/profile/address")
    public ResponseEntity<UserProfileDto> addSavedAddress(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @RequestBody Map<String, String> payload) {
        String address = payload.get("address");
        if (address == null || address.isBlank()) {
            return ResponseEntity.badRequest().build();
        }
        UserProfile user = userService.addSavedAddress(authHeader, address);
        return ResponseEntity.ok(userService.toDto(user));
    }

    // --- Cart Checkout & Order Placement ---
    @PostMapping("/checkout")
    public ResponseEntity<Order> placeOrder(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @RequestBody CheckoutDto checkoutDto) {

        if (checkoutDto.getItems() == null || checkoutDto.getItems().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        if (checkoutDto.getDeliveryAddress() == null || checkoutDto.getDeliveryAddress().isBlank()) {
            return ResponseEntity.badRequest().build();
        }

        // Auto-save delivery address to customer profile if new
        if (checkoutDto.getDeliveryAddress() != null && !checkoutDto.getDeliveryAddress().isBlank()) {
            userService.addSavedAddress(authHeader, checkoutDto.getDeliveryAddress());
        }

        Order createdOrder = orderService.placeOrder(checkoutDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdOrder);
    }

    // --- Order History & Live Tracking ---
    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getCustomerOrders(
            @RequestParam(required = false) String phone) {
        if (phone != null && !phone.isBlank()) {
            return ResponseEntity.ok(orderService.getOrdersByPhone(phone));
        }
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @GetMapping("/orders/{orderId}")
    public ResponseEntity<Order> getOrderDetails(@PathVariable Long orderId) {
        return orderService.getOrderById(orderId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/orders/{orderId}/status")
    public ResponseEntity<Map<String, Object>> getOrderStatus(@PathVariable Long orderId) {
        return orderService.getOrderById(orderId)
                .map(order -> {
                    Map<String, Object> response = new HashMap<>();
                    response.put("orderId", order.getId());
                    response.put("status", order.getStatus().name());
                    response.put("customerName", order.getCustomerName());
                    response.put("totalAmount", order.getTotalAmount());
                    response.put("createdAt", order.getCreatedAt());
                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
