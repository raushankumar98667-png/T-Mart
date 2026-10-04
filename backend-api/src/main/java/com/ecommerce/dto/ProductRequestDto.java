package com.ecommerce.dto;

import java.math.BigDecimal;

public class ProductRequestDto {
    private String name;
    private BigDecimal price;
    private String category;
    private Integer stock;
    private String imageUrl;
    private String description;
    private Double rating;

    public ProductRequestDto() {
    }

    public ProductRequestDto(String name, BigDecimal price, String category, Integer stock, String imageUrl, String description, Double rating) {
        this.name = name;
        this.price = price;
        this.category = category;
        this.stock = stock;
        this.imageUrl = imageUrl;
        this.description = description;
        this.rating = rating;
    }

    public static ProductRequestDtoBuilder builder() {
        return new ProductRequestDtoBuilder();
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Integer getStock() {
        return stock;
    }

    public void setStock(Integer stock) {
        this.stock = stock;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public static class ProductRequestDtoBuilder {
        private String name;
        private BigDecimal price;
        private String category;
        private Integer stock;
        private String imageUrl;
        private String description;
        private Double rating;

        public ProductRequestDtoBuilder name(String name) {
            this.name = name;
            return this;
        }

        public ProductRequestDtoBuilder price(BigDecimal price) {
            this.price = price;
            return this;
        }

        public ProductRequestDtoBuilder category(String category) {
            this.category = category;
            return this;
        }

        public ProductRequestDtoBuilder stock(Integer stock) {
            this.stock = stock;
            return this;
        }

        public ProductRequestDtoBuilder imageUrl(String imageUrl) {
            this.imageUrl = imageUrl;
            return this;
        }

        public ProductRequestDtoBuilder description(String description) {
            this.description = description;
            return this;
        }

        public ProductRequestDtoBuilder rating(Double rating) {
            this.rating = rating;
            return this;
        }

        public ProductRequestDto build() {
            return new ProductRequestDto(name, price, category, stock, imageUrl, description, rating);
        }
    }
}
