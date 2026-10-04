package com.ecommerce.controller;

import com.ecommerce.dto.BannerRequestDto;
import com.ecommerce.dto.ProductRequestDto;
import com.ecommerce.dto.StatusUpdateDto;
import com.ecommerce.model.Banner;
import com.ecommerce.model.Order;
import com.ecommerce.model.Product;
import com.ecommerce.service.BannerService;
import com.ecommerce.service.OrderService;
import com.ecommerce.service.ProductService;
import com.ecommerce.service.DataManagementService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/owner")
public class OwnerPortalController {

    private final ProductService productService;
    private final BannerService bannerService;
    private final OrderService orderService;
    private final DataManagementService dataManagementService;

    public OwnerPortalController(ProductService productService, BannerService bannerService, OrderService orderService, DataManagementService dataManagementService) {
        this.productService = productService;
        this.bannerService = bannerService;
        this.orderService = orderService;
        this.dataManagementService = dataManagementService;
    }

    // --- Product Inventory Management ---
    @GetMapping("/products")
    public ResponseEntity<List<Product>> getAllProducts() {
        return ResponseEntity.ok(productService.getAllProducts());
    }

    @PostMapping("/products")
    public ResponseEntity<Product> createProduct(@RequestBody ProductRequestDto productDto) {
        Product created = productService.createProduct(productDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @DeleteMapping("/products/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        if (productService.deleteProduct(id)) {
            return ResponseEntity.ok(java.util.Map.of("success", true, "message", "Product deleted"));
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(java.util.Map.of("error", "Product not found"));
    }

    // --- Banner Management ---
    @GetMapping("/banners")
    public ResponseEntity<List<Banner>> getAllBanners() {
        return ResponseEntity.ok(bannerService.getAllBanners());
    }

    @PostMapping("/banners")
    public ResponseEntity<Banner> createBanner(@RequestBody BannerRequestDto bannerDto) {
        Banner created = bannerService.createBanner(bannerDto);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PatchMapping("/banners/{id}/status")
    public ResponseEntity<Banner> toggleBannerStatus(@PathVariable Long id) {
        return bannerService.toggleBannerStatus(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/banners/{id}")
    public ResponseEntity<?> deleteBanner(@PathVariable Long id) {
        if (bannerService.deleteBanner(id)) {
            return ResponseEntity.ok(java.util.Map.of("success", true, "message", "Banner deleted"));
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(java.util.Map.of("error", "Banner not found"));
    }

    // --- Order Fulfillment & Status Workflow ---
    @GetMapping("/orders")
    public ResponseEntity<List<Order>> getAllOrders() {
        return ResponseEntity.ok(orderService.getAllOrders());
    }

    @PatchMapping("/orders/{orderId}/status")
    public ResponseEntity<Order> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestBody StatusUpdateDto statusDto) {
        if (statusDto.getStatus() == null) {
            return ResponseEntity.badRequest().build();
        }
        return orderService.updateOrderStatus(orderId, statusDto.getStatus())
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // --- On-Demand Default Data Management ---
    @PostMapping("/data/seed-defaults")
    public ResponseEntity<?> seedDefaultData() {
        return ResponseEntity.ok(dataManagementService.seedDefaultData());
    }

    @DeleteMapping("/data/clear-all")
    public ResponseEntity<?> clearAllData() {
        return ResponseEntity.ok(dataManagementService.clearAllData());
    }
}
