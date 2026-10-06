// Live Order Tracker with Real-Time Auto-Polling
const STEP_SEQUENCE = ['PLACED', 'PACKAGING', 'SHIPPED', 'DELIVERED'];
let currentTrackedId = null;
let lastKnownStatus = null;
let pollTimer = null;

function trackCustomerOrder(orderId) {
    if (!orderId) return;
    currentTrackedId = orderId;

    const input = document.getElementById('tracker-input-id');
    if (input) input.value = orderId;

    fetchLiveStatus(orderId);

    // Auto poll backend every 2 seconds for live sync
    if (pollTimer) clearInterval(pollTimer);
    pollTimer = setInterval(() => {
        fetchLiveStatus(orderId);
    }, 2000);
}

async function fetchLiveStatus(orderId) {
    let order = null;

    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 2000);

        const res = await fetch(`${USER_API_BASE}/orders/${orderId}`, { signal: controller.signal });
        clearTimeout(timeout);

        if (res.ok) {
            order = await res.json();
        }
    } catch (e) {
        // Fallback demo mock
        order = {
            id: orderId,
            customerName: "Valued Customer",
            phone: "+91 98765 43210",
            address: "A-41, Vasant Kunj, Delhi - 110070, IN",
            status: "SHIPPED",
            total: 25.00,
            items: [{ productName: "Leather Tech Backpack", quantity: 1, price: 25.00 }]
        };
    }

    if (order) {
        // Check for live status changes triggered by the Owner
        if (lastKnownStatus && lastKnownStatus !== order.status) {
            showUserToast(`⚡ Status update: Order #${order.id} is now ${order.status}!`, 'success');
        }
        lastKnownStatus = order.status;

        renderTrackerUI(order);
    }
}

function renderTrackerUI(order) {
    const card = document.getElementById('tracker-status-card');
    if (!card) return;
    card.style.display = 'block';

    const orderIdLabel = document.getElementById('display-order-id');
    const orderAddressLabel = document.getElementById('display-order-address');
    const orderTotalLabel = document.getElementById('display-order-total');
    const orderItemsContainer = document.getElementById('display-order-items');

    if (orderIdLabel) orderIdLabel.textContent = `#${order.id}`;
    if (orderAddressLabel) orderAddressLabel.textContent = order.address || 'Standard Delivery';
    if (orderTotalLabel) orderTotalLabel.textContent = `₹${Number(order.total || 0).toLocaleString('en-IN')}`;

    if (orderItemsContainer && order.items) {
        orderItemsContainer.innerHTML = order.items.map(it => `
            <div style="display: flex; justify-content: space-between; font-size: 0.85rem; padding: 4px 0;">
                <span>${it.quantity}x ${it.productName}</span>
                <span style="font-weight: 700; color: #fbbf24;">₹${Number(it.price * it.quantity).toLocaleString('en-IN')}</span>
            </div>
        `).join('');
    }

    const currentIndex = STEP_SEQUENCE.indexOf(order.status);
    const lineFill = document.getElementById('tracker-stepper-fill');

    if (lineFill) {
        const percentages = [0, 33.3, 66.6, 100];
        const pct = currentIndex >= 0 ? percentages[currentIndex] : 0;
        lineFill.style.width = `${pct}%`;
    }

    STEP_SEQUENCE.forEach((stepName, idx) => {
        const node = document.getElementById(`step-${stepName.toLowerCase()}`);
        const label = document.getElementById(`sub-${stepName.toLowerCase()}`);
        if (!node) return;

        node.classList.remove('completed', 'active');

        if (idx < currentIndex) {
            node.classList.add('completed');
            if (label) label.textContent = 'Completed ✓';
        } else if (idx === currentIndex) {
            node.classList.add('active');
            if (label) label.textContent = 'In Progress';
        } else {
            if (label) label.textContent = 'Upcoming';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Default preview tracking on load if order 1 exists
    trackCustomerOrder(1);

    const trackerForm = document.getElementById('manual-tracker-form');
    if (trackerForm) {
        trackerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const idInput = document.getElementById('tracker-input-id');
            if (idInput && idInput.value.trim()) {
                trackCustomerOrder(idInput.value.trim());
            }
        });
    }
});
