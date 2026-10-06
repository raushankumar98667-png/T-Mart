package com.ecommerce.service;

import com.ecommerce.model.Banner;
import com.ecommerce.model.Product;
import com.ecommerce.repository.BannerRepository;
import com.ecommerce.repository.OrderRepository;
import com.ecommerce.repository.ProductRepository;
import com.ecommerce.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Service
public class DataManagementService {

    private final ProductRepository productRepository;
    private final BannerRepository bannerRepository;
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final IdSequenceService idSequenceService;

    public DataManagementService(ProductRepository productRepository, BannerRepository bannerRepository, OrderRepository orderRepository, UserRepository userRepository, IdSequenceService idSequenceService) {
        this.productRepository = productRepository;
        this.bannerRepository = bannerRepository;
        this.orderRepository = orderRepository;
        this.userRepository = userRepository;
        this.idSequenceService = idSequenceService;
    }

    public Map<String, Object> clearAllData() {
        orderRepository.deleteAll();
        productRepository.deleteAll();
        bannerRepository.deleteAll();
        userRepository.deleteAll();
        return Map.of(
                "status", "success",
                "message", "All products, banners, orders, and users have been deleted."
        );
    }

    public Map<String, Object> seedDefaultData() {
        // 1. Seed Banners
        if (bannerRepository.count() == 0) {
            bannerRepository.save(Banner.builder()
                    .id(idSequenceService.nextId("banners"))
                    .title("Mega Festival Sale - Up to 70% Off on Top Brands")
                    .imageUrl("https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80")
                    .linkUrl("#catalog")
                    .active(true)
                    .build());

            bannerRepository.save(Banner.builder()
                    .id(idSequenceService.nextId("banners"))
                    .title("Next-Gen Tech & Laptops - Unbeatable Exchange Offers")
                    .imageUrl("https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80")
                    .linkUrl("#catalog")
                    .active(true)
                    .build());
        }

        // 2. Seed Products
        if (productRepository.count() == 0) {
            List<Product> products = List.of(
                    Product.builder()
                            .id(idSequenceService.nextId("products"))
                            .name("iPhone 15 Pro Max (256GB - Natural Titanium)")
                            .price(new BigDecimal("134900"))
                            .category("Mobiles")
                            .stock(18)
                            .imageUrl("https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80")
                            .description("Super Retina XDR display with ProMotion, A17 Pro chip, Titanium design with textured matte glass back.")
                            .rating(4.9)
                            .build(),

                    Product.builder()
                            .id(idSequenceService.nextId("products"))
                            .name("Samsung Galaxy S24 Ultra (512GB - Titanium Gray)")
                            .price(new BigDecimal("129999"))
                            .category("Mobiles")
                            .stock(14)
                            .imageUrl("https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=800&q=80")
                            .description("Galaxy AI is here. 200MP camera with Quad Telephoto, Snapdragon 8 Gen 3 for Galaxy processor.")
                            .rating(4.8)
                            .build(),

                    Product.builder()
                            .id(idSequenceService.nextId("products"))
                            .name("Sony WH-1000XM5 Wireless Noise Cancelling Headphones")
                            .price(new BigDecimal("29990"))
                            .category("Electronics")
                            .stock(25)
                            .imageUrl("https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80")
                            .description("Industry-leading noise cancellation optimized by two processors and 8 microphones. 30-hour battery life.")
                            .rating(4.9)
                            .build(),

                    Product.builder()
                            .id(idSequenceService.nextId("products"))
                            .name("MacBook Pro 16-inch M3 Max (36GB RAM, 1TB SSD)")
                            .price(new BigDecimal("249900"))
                            .category("Electronics")
                            .stock(8)
                            .imageUrl("https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80")
                            .description("Liquid Retina XDR display, up to 22 hours battery life, advanced connectivity.")
                            .rating(5.0)
                            .build(),

                    Product.builder()
                            .id(idSequenceService.nextId("products"))
                            .name("Manyavar Royal Ethnic Kurta & Pajama Set")
                            .price(new BigDecimal("2999"))
                            .category("Fashion")
                            .stock(30)
                            .imageUrl("https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80")
                            .description("Premium festive silk-blend jacquard kurta designed for traditional celebrations and weddings.")
                            .rating(4.7)
                            .build(),

                    Product.builder()
                            .id(idSequenceService.nextId("products"))
                            .name("Ergonomic Mesh High-Back Executive Office Chair")
                            .price(new BigDecimal("12499"))
                            .category("Home")
                            .stock(12)
                            .imageUrl("https://images.unsplash.com/photo-1580481077195-c22ae9876274?auto=format&fit=crop&w=800&q=80")
                            .description("Breathable 3D mesh backrest, dynamic lumbar support, and 4D adjustable armrests.")
                            .rating(4.8)
                            .build(),

                    Product.builder()
                            .id(idSequenceService.nextId("products"))
                            .name("OnePlus 12 5G (256GB - Emerald Green)")
                            .price(new BigDecimal("64999"))
                            .category("Mobiles")
                            .stock(20)
                            .imageUrl("https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80")
                            .description("4th Gen Hasselblad Camera for Mobile, Snapdragon 8 Gen 3, 100W SUPERVOOC charging.")
                            .rating(4.8)
                            .build(),

                    Product.builder()
                            .id(idSequenceService.nextId("products"))
                            .name("boAt Airdopes 141 ANC True Wireless Earbuds")
                            .price(new BigDecimal("1299"))
                            .category("Electronics")
                            .stock(50)
                            .imageUrl("https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80")
                            .description("Active Noise Cancellation up to 32dB, 42 hours total playback, ENx quad mics.")
                            .rating(4.6)
                            .build()
            );
            productRepository.saveAll(products);
        }

        return Map.of(
                "status", "success",
                "message", "Default products and promotional banners have been populated into the storefront.",
                "productCount", productRepository.count(),
                "bannerCount", bannerRepository.count()
        );
    }
}
