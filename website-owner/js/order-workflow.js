/**
 * Owner Order Management, Address Inspection & Status Progression Workflow
 */
const OrderWorkflow = {
  STAGES: ['PLACED', 'PACKAGING', 'SHIPPED', 'DELIVERED'],

  init() {
    this.loadOrders();
    // Auto-refresh orders every 5 seconds for new customer checkouts
    setInterval(() => {
      const activeTab = document.querySelector('.nav-tab-btn.active')?.getAttribute('data-tab');
      if (activeTab === 'orders') {
        this.loadOrders(true);
      }
    }, 5000);
  },

  async loadOrders(isSilent = false) {
    const tableBody = document.getElementById('ordersTableBody');
    if (!tableBody) return;

    if (!isSilent) {
      tableBody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:#666;">Loading customer orders...</td></tr>';
    }

    const orders = await OwnerConfig.apiFetch('/orders');

    if (!orders || orders.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:#888;">No customer orders placed yet.</td></tr>';
      return;
    }

    tableBody.innerHTML = orders.map(order => {
      const itemsSummary = order.items && order.items.length > 0
        ? order.items.map(i => `${i.productTitle} (×${i.quantity})`).join(', ')
        : '1 item';

      const currentStatus = (order.status || 'PLACED').toUpperCase();

      return `
        <tr>
          <td><strong>#${order.id}</strong></td>
          <td>
            <div style="font-weight:700; color:#0f172a;">${order.customerName}</div>
            <div style="font-size:0.78rem; color:#64748b;">📞 ${order.customerPhone}</div>
          </td>
          <td>
            <div class="address-inspect-card">
              <strong>📍 Delivery Destination:</strong>
              ${order.deliveryAddress || 'Standard Shipping Address'}
            </div>
          </td>
          <td>
            <div style="max-width:220px; font-size:0.8rem; color:#334155; line-height:1.3;">
              ${itemsSummary}
            </div>
            <div style="font-weight:800; color:#0f172a; margin-top:4px;">
              ₹${Number(order.totalAmount).toLocaleString('en-IN')}
            </div>
          </td>
          <td>
            <span class="status-pill ${currentStatus.toLowerCase()}">
              ● ${currentStatus}
            </span>
          </td>
          <td>
            <select class="status-select-control" onchange="OrderWorkflow.handleStatusChange(${order.id}, this.value)">
              ${this.STAGES.map(s => `
                <option value="${s}" ${s === currentStatus ? 'selected' : ''}>
                  ${s}
                </option>
              `).join('')}
            </select>
          </td>
          <td>
            <div style="font-size:0.75rem; color:#64748b;">
              ${new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </td>
        </tr>
      `;
    }).join('');
  },

  async handleStatusChange(orderId, newStatus) {
    const payload = { status: newStatus };

    const result = await OwnerConfig.apiFetch(`/orders/${orderId}/status`, {
      method: 'PATCH',
      body: JSON.stringify(payload)
    });

    if (result) {
      console.log(`[OrderWorkflow] Order #${orderId} progressed to ${newStatus}`);
      this.loadOrders(true);
    }
  }
};

window.OrderWorkflow = OrderWorkflow;
