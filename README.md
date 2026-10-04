# Production-Ready Strictly Isolated Dual-Portal E-Commerce Ecosystem

A high-performance, strictly isolated dual-portal E-Commerce ecosystem powered by a single Java Spring Boot REST API backend with zero frontend cross-leakage and real-time backend synchronization.

---

## 🏗️ Architecture & Strict Isolation Design

```
ecommerce-ecosystem/
│
├── backend-api/                           # Spring Boot (Java) REST API (Port 8080)
│   ├── pom.xml                            # Spring Boot, Spring Data MongoDB, Security
│   └── src/main/
│       ├── java/com/ecommerce/
│       │   ├── EcommerceApplication.java  # Seeds initial banners, products, orders
│       │   ├── config/
│       │   │   ├── CorsConfig.java        # Strict CORS whitelist for Port 5500 & 5501
│       │   │   ├── SecurityAuthFilter.java# Filter enforcing X-Owner-Key on /api/owner/**
│       │   │   └── SecurityConfig.java    # Spring Security filter chain setup
│       │   ├── model/
│       │   │   ├── Banner.java            # id, title, imageUrl, active
│       │   │   ├── Product.java           # id, name, price, category, imageUrl, stock
│       │   │   ├── Order.java             # id, customerName, phone, address, total, status, createdAt
│       │   │   ├── OrderItem.java         # id, product, quantity, unitPrice
│       │   │   └── OrderStatus.java       # ENUM: PLACED, PACKAGING, SHIPPED, DELIVERED
│       │   ├── dto/
│       │   │   ├── BannerRequestDto.java     # Owner banner upload/status DTO
│       │   │   ├── ProductRequestDto.java    # Owner product upload DTO
│       │   │   ├── OrderPlacementDto.java    # User checkout payload (Name, Phone, Address, Items)
│       │   │   └── OrderStatusUpdateDto.java # Owner status patch payload
│       │   ├── repository/
│       │   │   ├── BannerRepository.java
│       │   │   ├── ProductRepository.java
│       │   │   └── OrderRepository.java
│       │   ├── service/
│       │   │   ├── BannerService.java
│       │   │   ├── ProductService.java
│       │   │   └── OrderService.java
│       │   └── controller/
│       │       ├── UserPortalController.java   # Public routes: /api/user/**
│       │       └── OwnerPortalController.java  # Hardened routes: /api/owner/**
│       └── resources/
│           └── application.properties          # Port 8080, MongoDB connection via MONGODB_URI
│
├── website-user/                          # PORTAL 1: Customer Storefront SPA (Port 5500)
│   ├── index.html                         # Unified Single Page Application:
│   │                                      # - Flipkart-style Top Bar & Live Search
│   │                                      # - Category Filter Navigation
│   │                                      # - Responsive Banners (Desktop: 2, Mobile: 1)
│   │                                      # - Product Catalog Cards & Live Stock
│   │                                      # - Slide-in Cart & Checkout Drawer
│   │                                      # - Live 4-Step Stepper Order Tracker
│   ├── css/
│   │   ├── base.css                       # Colors, typography, shared utilities
│   │   ├── header-search.css              # Flipkart blue header, search bar, badges
│   │   ├── responsive-banners.css         # Grid banner layout (2 on desktop, 1 on mobile)
│   │   ├── product-catalog.css            # Category bar, product cards & slide-in drawer
│   │   └── live-tracker.css               # 4-stage pulse stepper & status badges
│   └── js/
│       ├── user-config.js                 # API endpoint: http://localhost:8080/api/user
│       ├── banners.js                     # Fetches & renders dynamic promo banners
│       ├── catalog.js                     # Live search filter, category filter, catalog
│       ├── cart.js                        # Cart drawer, quantity controls & checkout submission
│       └── live-tracker.js                # Auto-polling (2s) 4-step order tracker
│
└── website-owner/                         # PORTAL 2: Owner / Admin Dashboard SPA (Port 5501)
    ├── index.html                         # Unified Single Page Application:
    │                                      # - Tab 1: Product Inventory & Creation
    │                                      # - Tab 2: Promotional Banner Manager
    │                                      # - Tab 3: Order Workflow & Address Inspection
    ├── css/
    │   ├── admin-layout.css               # Sidebar navigation, dark theme, tabs
    │   ├── admin-forms.css                # Card forms, inputs, image URL preview
    │   └── admin-tables.css               # Data tables, action buttons, badges
    └── js/
        ├── owner-config.js                # Injects X-Owner-Key: SecretOwnerKey2026 header
        ├── product-manager.js             # Add product & delete product actions
        ├── banner-manager.js              # Create banner, toggle status, delete banner
        └── order-workflow.js              # View customer delivery address & update status
```

---

## 🔒 Security & Strict Portal Isolation

1. **Zero Frontend Cross-Leakage**:
   - `website-user` contains **no buttons, links, routes, or references** to `website-owner`.
   - The user cannot view or call owner endpoints.
2. **Backend Authentication & Authorization Filter**:
   - `SecurityAuthFilter` intercepts every incoming HTTP request.
   - Any request to `/api/owner/**` **must** provide the header:
     ```http
     X-Owner-Key: SecretOwnerKey2026
     ```
   - Requests without this key or with an invalid key are rejected immediately with **`401 Unauthorized`**.
3. **CORS Hardening**:
   - `CorsConfig` whitelists strictly:
     - `http://localhost:5500` (Customer Storefront)
     - `http://localhost:5501` (Owner Dashboard)
     - `http://127.0.0.1:5500` and `http://127.0.0.1:5501`

---

## ⚡ Real-Time Synchronization Workflows

1. **Order Fulfillment Synchronization**:
   - User places an order on Port 5500 (Customer Storefront), providing their full name, phone number, and physical delivery address.
   - The order is created with status `PLACED`.
   - On Port 5501 (Owner Dashboard), the order appears in **Tab 3: Orders**. The owner inspects the customer's phone number and complete delivery address.
   - When the owner advances the status:
     $$\text{PLACED} \longrightarrow \text{PACKAGING} \longrightarrow \text{SHIPPED} \longrightarrow \text{DELIVERED}$$
   - The user's order tracker on Port 5500 polls `/api/user/orders/{orderId}/status` every 2 seconds and smoothly animates the visual 4-step progress stepper without any page reload.

2. **Responsive Banner Synchronization**:
   - Owner adds or activates a banner in **Tab 2: Banners** on Port 5501.
   - The banner immediately displays on Port 5500:
     - **Desktop / Laptop View**: Displays 2 side-by-side promotional banners.
     - **Mobile / Narrow View**: Displays 1 centered promotional banner.

---

## 🚀 How to Run the Ecosystem

### Step 1: Start the Spring Boot Backend (Port 8080)
Set the MongoDB Atlas URI in the backend terminal first (replace the placeholders locally; do not share or commit credentials). The app uses the `ecommerce` database. Percent-encode reserved characters in the username or password (for example, `@` as `%40`).
```powershell
$env:MONGODB_URI = 'mongodb+srv://<username>:<percent-encoded-password>@<cluster-host>/?retryWrites=true&w=majority'
```

Then start the backend from the same terminal:
```powershell
cd D:\ecommerce-ecosystem\backend-api
mvn spring-boot:run
```
The backend API is available at `http://localhost:8080`.
On first use, open the Owner Dashboard's data management panel and choose **Load Default Data** to populate the MongoDB catalog.

### Step 2: Start Customer Storefront (Port 5500)
Open a second terminal:
```powershell
cd D:\ecommerce-ecosystem\website-user
python -m http.server 5500
```
Then visit: **`http://localhost:5500`** in your browser.

### Step 3: Start Owner Dashboard (Port 5501)
Open a third terminal:
```powershell
cd D:\ecommerce-ecosystem\website-owner
python -m http.server 5501
```
Then visit: **`http://localhost:5501`** in your browser.

---

## 🧪 Verification Walkthrough

1. **Test Security Rejection**:
   - Execute a request to an owner endpoint without the key:
     ```powershell
     curl -i http://localhost:8080/api/owner/orders
     ```
     Response: `HTTP/1.1 401 Unauthorized` with `{"error": "Unauthorized: Missing or invalid X-Owner-Key header"}`.
   - Execute with the key:
     ```powershell
     curl -i -H "X-Owner-Key: SecretOwnerKey2026" http://localhost:8080/api/owner/orders
     ```
     Response: `HTTP/1.1 200 OK`.

2. **Test End-to-End Live Order Fulfillment**:
   - On Port 5500, click **Add to Cart** on any product.
   - Open Cart Drawer, fill in:
     - Name: `Alex Turner`
     - Phone: `+1-555-0199`
     - Address: `742 Evergreen Terrace, Sector 4, Springfield`
   - Click **Proceed to Checkout**. An Order ID (e.g., `#1003`) is generated and the tracker appears at step **Placed**.
   - Open Port 5501, navigate to **Tab 3: Orders**.
   - View Alex Turner's phone and full delivery address.
   - Click **Start Packaging** -> Port 5500 updates to **Packaging**.
   - Click **Ship Order** -> Port 5500 updates to **Shipped**.
   - Click **Mark Delivered** -> Port 5500 updates to **Delivered**.
#   T - M a r t  
 #   T - M a r t  
 