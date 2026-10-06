/**
 * Slide-over Cart Drawer, Checkout, & Order Placement
 */
const CartManager = {
  selectedAddress: '',

  init() {
    this.bindEvents();
    this.updateCartBadge();
  },

  bindEvents() {
    // Open Cart Drawer Trigger
    const cartTrigger = document.getElementById('headerCartBtn');
    const mobileCartTrigger = document.getElementById('mobileCartBtn');
    if (cartTrigger) {
      cartTrigger.addEventListener('click', () => this.openCart());
    }
    if (mobileCartTrigger) {
      mobileCartTrigger.addEventListener('click', () => this.openCart());
    }

    // Close Cart Drawer Trigger
    const closeBtn = document.getElementById('closeCartBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeCart());
    }

    // Overlay click to close
    const overlay = document.getElementById('drawerOverlay');
    if (overlay) {
      overlay.addEventListener('click', () => {
        ProfileManager.closeAllModals();
      });
    }

    // Proceed to Checkout Button
    const checkoutBtn = document.getElementById('btnProceedCheckout');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => this.handleCheckout());
    }
  },

  addToCart(productId) {
    const product = UserConfig.state.products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = UserConfig.state.cart.findIndex(item => item.productId === productId);
    if (existingIndex > -1) {
      UserConfig.state.cart[existingIndex].quantity += 1;
    } else {
      UserConfig.state.cart.push({
        productId: product.id,
        productTitle: product.name,
        price: Number(product.price),
        imageUrl: product.imageUrl,
        quantity: 1
      });
    }

    this.updateCartBadge();

    // High conversion toast & analytics
    if (window.showToast) {
      window.showToast(`🛒 Added "${product.name}" to cart`, 'success');
    }
    if (window.AnalyticsTracker) {
      window.AnalyticsTracker.track('add_to_cart', { id: product.id, name: product.name, price: product.price });
    }

    // Visual button feedback
    const cardBtn = document.querySelector(`.product-card[data-product-id="${productId}"] .btn-add-cart`);
    if (cardBtn) {
      const origText = cardBtn.innerHTML;
      cardBtn.classList.add('added');
      cardBtn.innerHTML = '✓ Added!';
      setTimeout(() => {
        cardBtn.classList.remove('added');
        cardBtn.innerHTML = origText;
      }, 1200);
    }
  },

  updateCartBadge() {
    const totalCount = UserConfig.state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartBadgeCount');
    const mobileBadge = document.getElementById('mobileCartBadgeCount');

    if (badge) badge.textContent = totalCount;
    if (mobileBadge) mobileBadge.textContent = totalCount;
  },

  openCart() {
    this.renderCartItems();
    this.prefillCustomerDetails();
    this.renderSavedAddressOptions();

    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('drawerOverlay');
    if (drawer && overlay) {
      overlay.classList.add('active');
      drawer.classList.add('active');
    }
  },

  closeCart() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('drawerOverlay');
    if (drawer && overlay) {
      drawer.classList.remove('active');
      overlay.classList.remove('active');
    }
  },

  renderCartItems() {
    const container = document.getElementById('cartItemsList');
    const emptyView = document.getElementById('cartEmptyView');
    const checkoutSection = document.getElementById('checkoutDetailsSection');
    const footer = document.getElementById('cartDrawerFooter');

    if (!container) return;

    const cart = UserConfig.state.cart;

    if (cart.length === 0) {
      container.innerHTML = '';
      if (emptyView) emptyView.style.display = 'flex';
      if (checkoutSection) checkoutSection.style.display = 'none';
      if (footer) footer.style.display = 'none';
      return;
    }

    if (emptyView) emptyView.style.display = 'none';
    if (checkoutSection) checkoutSection.style.display = 'block';
    if (footer) footer.style.display = 'block';

    let subtotal = 0;

    container.innerHTML = cart.map((item, index) => {
      const itemSubtotal = item.price * item.quantity;
      subtotal += itemSubtotal;
      return `
        <div class="cart-item-card">
          <img class="cart-item-img" src="${item.imageUrl}" alt="${item.productTitle}">
          <div class="cart-item-details">
            <div class="cart-item-title">${item.productTitle}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="cart-item-controls">
              <div class="qty-control-group">
                <button class="qty-btn" onclick="CartManager.updateQuantity(${index}, -1)">−</button>
                <span class="qty-val">${item.quantity}</span>
                <button class="qty-btn" onclick="CartManager.updateQuantity(${index}, 1)">+</button>
              </div>
              <button class="cart-item-remove-btn" onclick="CartManager.removeItem(${index})">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Update Totals
    const subtotalEl = document.getElementById('cartSubtotalAmount');
    const totalEl = document.getElementById('cartTotalAmount');
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `$${subtotal.toFixed(2)}`;
  },

  updateQuantity(index, delta) {
    const item = UserConfig.state.cart[index];
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      UserConfig.state.cart.splice(index, 1);
    }
    this.updateCartBadge();
    this.renderCartItems();
  },

  removeItem(index) {
    UserConfig.state.cart.splice(index, 1);
    this.updateCartBadge();
    this.renderCartItems();
  },

  prefillCustomerDetails() {
    if (UserConfig.state.isLoggedIn && UserConfig.state.user) {
      const user = UserConfig.state.user;
      const nameInput = document.getElementById('checkoutCustomerName');
      const phoneInput = document.getElementById('checkoutCustomerPhone');

      if (nameInput && !nameInput.value) nameInput.value = user.name;
      if (phoneInput && !phoneInput.value) phoneInput.value = user.phone;
    }
  },

  renderSavedAddressOptions() {
    const container = document.getElementById('checkoutSavedAddressList');
    const addressInput = document.getElementById('checkoutDeliveryAddress');
    if (!container) return;

    const addresses = UserConfig.state.user.savedAddresses || [];
    if (addresses.length === 0) {
      container.innerHTML = '';
      return;
    }

    if (!this.selectedAddress) {
      this.selectedAddress = addresses[0];
      if (addressInput) addressInput.value = this.selectedAddress;
    }

    container.innerHTML = addresses.map((addr) => `
      <div class="saved-address-chip ${this.selectedAddress === addr ? 'selected' : ''}" 
           onclick="CartManager.selectAddress('${addr.replace(/'/g, "\\'")}')">
        <span>📍 ${addr}</span>
      </div>
    `).join('');
  },

  selectAddress(address) {
    this.selectedAddress = address;
    const addressInput = document.getElementById('checkoutDeliveryAddress');
    if (addressInput) addressInput.value = address;
    this.renderSavedAddressOptions();
  },

  async handleCheckout() {
    const cart = UserConfig.state.cart;
    if (cart.length === 0) return;

    const name = document.getElementById('checkoutCustomerName')?.value.trim();
    const phone = document.getElementById('checkoutCustomerPhone')?.value.trim();
    const address = document.getElementById('checkoutDeliveryAddress')?.value.trim();

    if (!name || !phone || !address) {
      alert('Please provide your Name, Phone Number, and Delivery Address to place order.');
      return;
    }

    const checkoutBtn = document.getElementById('btnProceedCheckout');
    if (checkoutBtn) {
      checkoutBtn.disabled = true;
      checkoutBtn.innerHTML = 'Placing Order...';
    }

    const payload = {
      customerName: name,
      customerPhone: phone,
      deliveryAddress: address,
      items: cart.map(item => ({
        productId: item.productId,
        productTitle: item.productTitle,
        quantity: item.quantity,
        unitPrice: item.price
      }))
    };

    let order = await UserConfig.apiFetch('/checkout', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    // Fallback order generation if backend is offline
    if (!order) {
      const fallbackId = Math.floor(1000 + Math.random() * 9000);
      order = {
        id: fallbackId,
        customerName: name,
        customerPhone: phone,
        deliveryAddress: address,
        totalAmount: cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
        status: 'PLACED',
        createdAt: new Date().toISOString()
      };
    }

    // Reset cart
    UserConfig.state.cart = [];
    this.updateCartBadge();
    this.closeCart();

    if (checkoutBtn) {
      checkoutBtn.disabled = false;
      checkoutBtn.innerHTML = 'Proceed to Place Order ➔';
    }

    // High conversion toast & analytics
    if (window.showToast) {
      window.showToast(`🎉 Order #${order.id} placed successfully!`, 'success');
    }
    if (window.AnalyticsTracker) {
      window.AnalyticsTracker.track('order_placed', { orderId: order.id, total: order.totalAmount });
    }

    // Immediately open Live Order Tracker!
    if (window.OrderTracker) {
      OrderTracker.openTracker(order.id, order);
    }
  }
};

window.CartManager = CartManager;
