package com.ecommerce.dto;

import java.math.BigDecimal;
import java.util.List;

public class CheckoutDto {

    private String customerName;
    private String customerPhone;
    private String deliveryAddress;
    private List<CheckoutItemDto> items;

    public CheckoutDto() {
    }

    public CheckoutDto(String customerName, String customerPhone, String deliveryAddress, List<CheckoutItemDto> items) {
        this.customerName = customerName;
        this.customerPhone = customerPhone;
        this.deliveryAddress = deliveryAddress;
        this.items = items;
    }

    public static CheckoutDtoBuilder builder() {
        return new CheckoutDtoBuilder();
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getCustomerPhone() {
        return customerPhone;
    }

    public void setCustomerPhone(String customerPhone) {
        this.customerPhone = customerPhone;
    }

    public String getDeliveryAddress() {
        return deliveryAddress;
    }

    public void setDeliveryAddress(String deliveryAddress) {
        this.deliveryAddress = deliveryAddress;
    }

    public List<CheckoutItemDto> getItems() {
        return items;
    }

    public void setItems(List<CheckoutItemDto> items) {
        this.items = items;
    }

    public static class CheckoutDtoBuilder {
        private String customerName;
        private String customerPhone;
        private String deliveryAddress;
        private List<CheckoutItemDto> items;

        public CheckoutDtoBuilder customerName(String customerName) {
            this.customerName = customerName;
            return this;
        }

        public CheckoutDtoBuilder customerPhone(String customerPhone) {
            this.customerPhone = customerPhone;
            return this;
        }

        public CheckoutDtoBuilder deliveryAddress(String deliveryAddress) {
            this.deliveryAddress = deliveryAddress;
            return this;
        }

        public CheckoutDtoBuilder items(List<CheckoutItemDto> items) {
            this.items = items;
            return this;
        }

        public CheckoutDto build() {
            return new CheckoutDto(customerName, customerPhone, deliveryAddress, items);
        }
    }

    public static class CheckoutItemDto {
        private Long productId;
        private String productTitle;
        private Integer quantity;
        private BigDecimal unitPrice;

        public CheckoutItemDto() {
        }

        public CheckoutItemDto(Long productId, String productTitle, Integer quantity, BigDecimal unitPrice) {
            this.productId = productId;
            this.productTitle = productTitle;
            this.quantity = quantity;
            this.unitPrice = unitPrice;
        }

        public static CheckoutItemDtoBuilder builder() {
            return new CheckoutItemDtoBuilder();
        }

        public Long getProductId() {
            return productId;
        }

        public void setProductId(Long productId) {
            this.productId = productId;
        }

        public String getProductTitle() {
            return productTitle;
        }

        public void setProductTitle(String productTitle) {
            this.productTitle = productTitle;
        }

        public Integer getQuantity() {
            return quantity;
        }

        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }

        public BigDecimal getUnitPrice() {
            return unitPrice;
        }

        public void setUnitPrice(BigDecimal unitPrice) {
            this.unitPrice = unitPrice;
        }

        public static class CheckoutItemDtoBuilder {
            private Long productId;
            private String productTitle;
            private Integer quantity;
            private BigDecimal unitPrice;

            public CheckoutItemDtoBuilder productId(Long productId) {
                this.productId = productId;
                return this;
            }

            public CheckoutItemDtoBuilder productTitle(String productTitle) {
                this.productTitle = productTitle;
                return this;
            }

            public CheckoutItemDtoBuilder quantity(Integer quantity) {
                this.quantity = quantity;
                return this;
            }

            public CheckoutItemDtoBuilder unitPrice(BigDecimal unitPrice) {
                this.unitPrice = unitPrice;
                return this;
            }

            public CheckoutItemDto build() {
                return new CheckoutItemDto(productId, productTitle, quantity, unitPrice);
            }
        }
    }
}
