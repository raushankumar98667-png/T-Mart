/**
 * Product Catalog & Responsive Promotional Banner Manager
 * Includes real-time live synchronization with Owner publishing actions
 */
const CatalogManager = {
  _syncInterval: null,

  init() {
    this.bindCategoryEvents();
    this.loadBanners();
    this.loadProducts();
    this.startLiveSync();
  },

  startLiveSync() {
    if (this._syncInterval) clearInterval(this._syncInterval);
    this._syncInterval = setInterval(() => {
      this.loadProducts(true);
      this.loadBanners(true);
    }, 2500);
  },

  bindCategoryEvents() {
    const categoryChips = document.querySelectorAll('.category-chip');
    categoryChips.forEach(chip => {
      chip.addEventListener('click', (e) => {
        categoryChips.forEach(c => c.classList.remove('active'));
        e.currentTarget.classList.add('active');
        const selectedCat = e.currentTarget.getAttribute('data-category');
        UserConfig.state.activeCategory = selectedCat;
        this.filterProducts();
      });
    });
  },

  async loadBanners(silent = false) {
    const banners = await UserConfig.apiFetch('/banners');
    const newBanners = (banners && Array.isArray(banners)) ? banners : [];
    
    // Compare if banners actually changed
    const currentJson = JSON.stringify(UserConfig.state.banners.map(b => ({ id: b.id, a: b.active })));
    const newJson = JSON.stringify(newBanners.map(b => ({ id: b.id, a: b.active })));
    if (currentJson !== newJson || !silent) {
      UserConfig.state.banners = newBanners;
      this.renderBanners();
    }
  },

  renderBanners() {
    const container = document.getElementById('promoBannersGrid');
    if (!container) return;

    const banners = UserConfig.state.banners.filter(b => b.active);
    if (!banners || banners.length === 0) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = banners.map(banner => `
      <div class="banner-card">
        <img class="banner-img" src="${banner.imageUrl}" alt="${banner.title}" loading="lazy" decoding="async">
        <div class="banner-overlay">
          <div class="banner-title">${banner.title}</div>
          <span class="banner-cta">Shop Deals Now ➔</span>
        </div>
      </div>
    `).join('');
  },

  async loadProducts(silent = false) {
    const products = await UserConfig.apiFetch('/products');
    const newProducts = (products && Array.isArray(products)) ? products : [];
    
    // Compare if products list changed
    const currentSignature = UserConfig.state.products.map(p => `${p.id}-${p.stock}-${p.price}`).join('|');
    const newSignature = newProducts.map(p => `${p.id}-${p.stock}-${p.price}`).join('|');

    if (currentSignature !== newSignature || !silent) {
      UserConfig.state.products = newProducts;
      this.filterProducts();
    }
  },

  filterProducts() {
    const { products, activeCategory, searchQuery } = UserConfig.state;
    let filtered = [...products];

    // Category filter
    if (activeCategory && activeCategory !== 'All') {
      filtered = filtered.filter(p => p.category && p.category.toLowerCase() === activeCategory.toLowerCase());
    }

    // Search query filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(p => 
        (p.name && p.name.toLowerCase().includes(q)) ||
        (p.category && p.category.toLowerCase().includes(q)) ||
        (p.description && p.description.toLowerCase().includes(q))
      );
    }

    this.renderProductGrid(filtered);
  },

  renderProductGrid(products) {
    const grid = document.getElementById('productCatalogGrid');
    const countBadge = document.getElementById('catalogCountBadge');
    if (!grid) return;

    if (countBadge) {
      countBadge.textContent = products.length > 0 ? `(${products.length} items)` : '';
    }

    if (!products || products.length === 0) {
      grid.innerHTML = `
        <div class="empty-catalog">
          <div class="empty-catalog-icon">📦</div>
          <div class="empty-catalog-text" style="font-size:1rem; font-weight:600; color:#424242; margin-bottom:6px;">No products in store yet</div>
          <div style="font-size:0.85rem; color:#757575;">Store owner has not added products yet, or can load default data from the Owner Portal.</div>
        </div>
      `;
      return;
    }

    grid.innerHTML = products.map(product => {
      const originalPrice = (Number(product.price) * 1.25).toFixed(2);
      return `
        <div class="product-card" data-product-id="${product.id}">
          <div class="product-image-container">
            <span class="discount-pill">20% OFF</span>
            <img class="product-img" src="${product.imageUrl}" alt="${product.name}" loading="lazy" decoding="async" onerror="this.src='https://placehold.co/400?text=Product'">
          </div>
          <div class="product-info">
            <div class="product-category-tag">${product.category}</div>
            <div class="product-name" title="${product.name}">${product.name}</div>
            <div class="rating-bar">
              <span class="rating-badge">★ ${product.rating || '4.8'}</span>
              <span class="rating-count">(${product.stock} in stock)</span>
            </div>
            <div class="product-price-row">
              <span class="current-price">$${Number(product.price).toFixed(2)}</span>
              <span class="original-price">$${originalPrice}</span>
            </div>
            <button class="btn-add-cart" onclick="CartManager.addToCart(${product.id})">
              🛒 Add to Cart
            </button>
          </div>
        </div>
      `;
    }).join('');
  }
};

window.CatalogManager = CatalogManager;
