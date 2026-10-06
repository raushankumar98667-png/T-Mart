package com.ecommerce.service;

import com.ecommerce.dto.ProductRequestDto;
import com.ecommerce.model.Product;
import com.ecommerce.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final IdSequenceService idSequenceService;

    public ProductService(ProductRepository productRepository, IdSequenceService idSequenceService) {
        this.productRepository = productRepository;
        this.idSequenceService = idSequenceService;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    public List<Product> getProductsByCategory(String category) {
        if (category == null || category.equalsIgnoreCase("All") || category.isBlank()) {
            return productRepository.findAll();
        }
        return productRepository.findByCategoryIgnoreCase(category);
    }

    public List<Product> searchProducts(String query, String category) {
        if ((query == null || query.isBlank()) && (category == null || category.equalsIgnoreCase("All") || category.isBlank())) {
            return productRepository.findAll();
        }
        if (category != null && !category.equalsIgnoreCase("All") && !category.isBlank()) {
            if (query != null && !query.isBlank()) {
                return productRepository.findByCategoryIgnoreCaseAndNameContainingIgnoreCase(category, query);
            }
            return productRepository.findByCategoryIgnoreCase(category);
        }
        return productRepository.findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(query, query);
    }

    public Product createProduct(ProductRequestDto dto) {
        Product product = Product.builder()
                .id(idSequenceService.nextId("products"))
                .name(dto.getName())
                .price(dto.getPrice())
                .category(dto.getCategory())
                .stock(dto.getStock() != null ? dto.getStock() : 10)
                .imageUrl(dto.getImageUrl())
                .description(dto.getDescription())
                .rating(dto.getRating() != null ? dto.getRating() : 4.5)
                .build();
        return productRepository.save(product);
    }

    public boolean deleteProduct(Long id) {
        if (!productRepository.existsById(id)) {
            return false;
        }
        productRepository.deleteById(id);
        return true;
    }
}
