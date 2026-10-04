/**
 * Live 4-Step Stepper Order Tracker with Real-Time Polling
 */
const OrderTracker = {
  STAGES: ['PLACED', 'PACKAGING', 'SHIPPED', 'DELIVERED'],
  STAGE_PERCENTAGES: {
    'PLACED': 0,
    'PACKAGING': 33,
    'SHIPPED': 66,
    'DELIVERED': 100
  },

  STAGE_MESSAGES: {
    'PLACED': {
      icon: '📝',
      title: 'Order Placed & Verified',
      sub: 'Your order has been received by the seller and is queued for fulfillment.'
    },
    'PACKAGING': {
      icon: '📦',
      title: 'Order Being Packaged',
      sub: 'The warehouse team is inspecting items and sealing your package for dispatch.'
    },
    'SHIPPED': {
      icon: '🚚',
      title: 'Out for Delivery / Shipped',
      sub: 'Courier partner has dispatched your parcel and it is currently in transit.'
    },
    'DELIVERED': {
      icon: '🎉',
      title: 'Package Delivered Successfully',
      sub: 'Your order has been safely handed over at your registered delivery address.'
    }
  },

  init() {
    // Manual Order Lookup Button
    const searchOrderBtn = document.getElementById('btnSearchTrackOrder');
    const orderInput = document.getElementById('trackOrderIdInput');

    if (searchOrderBtn && orderInput) {
      searchOrderBtn.addEventListener('click', () => {
        const id = orderInput.value.trim();
        if (id) {
          this.openTracker(id);
        }
      });
    }
  },

  openTracker(orderId, preloadedData = null) {
    ProfileManager.closeAllModals();

    UserConfig.state.activeTrackingOrderId = orderId;
    const modal = document.getElementById('orderTrackerModal');
    const overlay = document.getElementById('drawerOverlay');

    if (modal && overlay) {
      overlay.classList.add('active');
      modal.classList.add('active');
    }

    const orderIdLabel = document.getElementById('trackerDisplayOrderId');
    if (orderIdLabel) orderIdLabel.textContent = `Order #${orderId}`;

    if (preloadedData) {
      this.updateStepperUI(preloadedData.status || 'PLACED');
    }

    this.startPolling(orderId);
  },

  startPolling(orderId) {
    if (UserConfig.state.pollingInterval) {
      clearInterval(UserConfig.state.pollingInterval);
    }

    // Immediate first fetch
    this.pollOrderStatus(orderId);

    // Poll every 2 seconds
    UserConfig.state.pollingInterval = setInterval(() => {
      this.pollOrderStatus(orderId);
    }, UserConfig.POLL_INTERVAL_MS);
  },

  async pollOrderStatus(orderId) {
    const data = await UserConfig.apiFetch(`/orders/${orderId}/status`);
    if (data && data.status) {
      this.updateStepperUI(data.status);
    }
  },

  updateStepperUI(currentStatus) {
    const statusUpper = (currentStatus || 'PLACED').toUpperCase();
    const currentIndex = this.STAGES.indexOf(statusUpper);
    if (currentIndex === -1) return;

    // Update Progress Fill Line
    const fillEl = document.getElementById('stepperProgressFill');
    if (fillEl) {
      fillEl.style.width = `${this.STAGE_PERCENTAGES[statusUpper] || 0}%`;
    }

    // Update Nodes
    this.STAGES.forEach((stage, idx) => {
      const nodeEl = document.getElementById(`stepNode-${stage.toLowerCase()}`);
      if (!nodeEl) return;

      nodeEl.classList.remove('active', 'completed');

      if (idx < currentIndex) {
        nodeEl.classList.add('completed');
      } else if (idx === currentIndex) {
        nodeEl.classList.add('active');
      }
    });

    // Update Message Box
    const meta = this.STAGE_MESSAGES[statusUpper] || this.STAGE_MESSAGES['PLACED'];
    const iconEl = document.getElementById('stageIconLarge');
    const titleEl = document.getElementById('stageTextTitle');
    const subEl = document.getElementById('stageTextSub');

    if (iconEl) iconEl.textContent = meta.icon;
    if (titleEl) titleEl.textContent = meta.title;
    if (subEl) subEl.textContent = meta.sub;

    // If reached DELIVERED, stop polling
    if (statusUpper === 'DELIVERED') {
      clearInterval(UserConfig.state.pollingInterval);
      const syncStatus = document.getElementById('trackerLiveSyncStatus');
      if (syncStatus) {
        syncStatus.innerHTML = '<span style="color:#2e7d32;">✓ Order Complete</span>';
      }
    }
  }
};
