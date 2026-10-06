/**
 * Owner Dashboard Configuration, API Key Injection & Tab Router
 */
const OwnerConfig = {
  API_BASE: (function() {
    if (window.APEX_API_BASE) return window.APEX_API_BASE.replace(/\/$/, '') + '/api/owner';
    const params = new URLSearchParams(window.location.search);
    if (params.get('api_url')) {
      const custom = params.get('api_url').replace(/\/$/, '');
      localStorage.setItem('apex_backend_url', custom);
      return custom + '/api/owner';
    }
    const saved = localStorage.getItem('apex_backend_url');
    if (saved) return saved.replace(/\/$/, '') + '/api/owner';
    return 'http://localhost:8080/api/owner';
  })(),
  OWNER_SECRET_KEY: 'SecretOwnerKey2026',

  init() {
    this.bindTabNavigation();
    this.bindMobileSidebar();
    this.bindDataManagementButtons();
  },

  // Centralized HTTP Helper with Mandatory X-Owner-Key Header
  async apiFetch(endpoint, options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      'X-Owner-Key': this.OWNER_SECRET_KEY,
      ...(options.headers || {})
    };

    const url = `${this.API_BASE}${endpoint}`;

    try {
      const response = await fetch(url, { ...options, headers });

      if (response.status === 401) {
        alert('❌ Security Warning: 401 Unauthorized! The X-Owner-Key is invalid or rejected by backend.');
        return null;
      }

      if (response.status === 204) {
        return { success: true };
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      return await response.json();
    } catch (err) {
      console.warn(`[OwnerConfig] API Call to ${endpoint} failed:`, err.message);
      return null;
    }
  },

  bindTabNavigation() {
    const tabButtons = document.querySelectorAll('.nav-tab-btn');
    const workspaceViews = document.querySelectorAll('.workspace-view');
    const pageTitle = document.getElementById('pageTitle');

    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');

        // Update button active states
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update view visibility
        workspaceViews.forEach(view => {
          view.classList.remove('active');
          if (view.id === `view-${targetTab}`) {
            view.classList.add('active');
          }
        });

        // Update Header Title
        if (targetTab === 'products') {
          pageTitle.textContent = 'Product Inventory & Catalog Management';
          if (window.ProductManager) ProductManager.loadProducts();
        } else if (targetTab === 'banners') {
          pageTitle.textContent = 'Responsive Promotional Banners';
          if (window.BannerManager) BannerManager.loadBanners();
        } else if (targetTab === 'orders') {
          pageTitle.textContent = 'Customer Orders & Fulfillment Workflow';
          if (window.OrderWorkflow) OrderWorkflow.loadOrders();
        }
        // Auto-close sidebar on mobile after selecting a tab
        if (window.innerWidth < 992) {
          OwnerConfig.closeMobileSidebar();
        }
      });
    });
  },

  bindMobileSidebar() {
    const toggleBtn = document.getElementById('btnOwnerSidebarToggle');
    const closeBtn = document.getElementById('btnCloseSidebar');
    const overlay = document.getElementById('ownerSidebarOverlay');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        this.openMobileSidebar();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.closeMobileSidebar();
      });
    }

    if (overlay) {
      overlay.addEventListener('click', () => {
        this.closeMobileSidebar();
      });
    }
  },

  openMobileSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    const overlay = document.getElementById('ownerSidebarOverlay');
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('active');
  },

  closeMobileSidebar() {
    const sidebar = document.getElementById('adminSidebar');
    const overlay = document.getElementById('ownerSidebarOverlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('active');
  },

  bindDataManagementButtons() {
    const seedBtn = document.getElementById('btnSeedDefaultData');
    if (seedBtn) {
      seedBtn.addEventListener('click', async () => {
        if (!confirm('Load high-quality default products and promotional banners into the storefront?')) return;
        seedBtn.disabled = true;
        seedBtn.innerHTML = '⏳ Loading...';
        const res = await this.apiFetch('/data/seed-defaults', { method: 'POST' });
        seedBtn.disabled = false;
        seedBtn.innerHTML = '✨ Load Default Data';
        if (res) {
          alert('✓ Default products and promotional banners have been populated into the storefront!');
          if (window.ProductManager) ProductManager.loadProducts();
          if (window.BannerManager) BannerManager.loadBanners();
        }
      });
    }

    const clearBtn = document.getElementById('btnClearAllData');
    if (clearBtn) {
      clearBtn.addEventListener('click', async () => {
        if (!confirm('Are you sure you want to delete ALL products, banners, orders, and users from the storefront?')) return;
        clearBtn.disabled = true;
        clearBtn.innerHTML = '⏳ Clearing...';
        const res = await this.apiFetch('/data/clear-all', { method: 'DELETE' });
        clearBtn.disabled = false;
        clearBtn.innerHTML = '🗑️ Clear All Data';
        if (res) {
          alert('✓ All storefront products and banners have been cleared!');
          if (window.ProductManager) ProductManager.loadProducts();
          if (window.BannerManager) BannerManager.loadBanners();
          if (window.OrderWorkflow) OrderWorkflow.loadOrders();
        }
      });
    }
  }
};

window.OwnerConfig = OwnerConfig;
