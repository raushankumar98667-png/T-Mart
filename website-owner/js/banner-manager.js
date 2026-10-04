/**
 * Owner Responsive Banner Management
 */
const BannerManager = {
  init() {
    this.bindEvents();
    this.loadBanners();
  },

  bindEvents() {
    // Banner Image URL Live Preview
    const imgInput = document.getElementById('bannerImageUrl');
    const previewImg = document.getElementById('bannerImagePreview');
    if (imgInput && previewImg) {
      imgInput.addEventListener('input', (e) => {
        const val = e.target.value.trim();
        if (val) {
          previewImg.src = val;
          previewImg.style.display = 'block';
        } else {
          previewImg.style.display = 'none';
        }
      });
    }

    // Add Banner Form Submit
    const form = document.getElementById('addBannerForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleAddBanner();
      });
    }

    // Fill Sample Banner Button
    const fillSampleBtn = document.getElementById('btnFillSampleBanner');
    if (fillSampleBtn) {
      fillSampleBtn.addEventListener('click', () => {
        this.fillSampleBannerData();
      });
    }
  },

  async loadBanners() {
    const tableBody = document.getElementById('bannersTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:20px; color:#666;">Loading banners...</td></tr>';

    const banners = await OwnerConfig.apiFetch('/banners');

    if (!banners || banners.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:20px; color:#888;">No promotional banners found. Add one above.</td></tr>';
      return;
    }

    tableBody.innerHTML = banners.map(b => `
      <tr>
        <td>#${b.id}</td>
        <td>
          <img class="banner-table-thumb" src="${b.imageUrl}" alt="${b.title}" onerror="this.src='https://placehold.co/120x45?text=Banner'">
        </td>
        <td><strong>${b.title}</strong></td>
        <td><code>${b.linkUrl || '#catalog'}</code></td>
        <td>
          <span class="status-pill ${b.active ? 'status-active' : 'status-inactive'}">
            ${b.active ? '● Active' : '○ Inactive'}
          </span>
        </td>
        <td>
          <div style="display:flex; gap:6px;">
            <button class="btn-action-toggle" onclick="BannerManager.toggleStatus(${b.id})">
              ${b.active ? 'Disable' : 'Enable'}
            </button>
            <button class="btn-action-delete" onclick="BannerManager.deleteBanner(${b.id})">
              🗑
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  },

  async handleAddBanner() {
    const title = document.getElementById('bannerTitle')?.value.trim();
    const imageUrl = document.getElementById('bannerImageUrl')?.value.trim();
    const linkUrl = document.getElementById('bannerLinkUrl')?.value.trim() || '#catalog';

    if (!title || !imageUrl) {
      alert('Please fill out Banner Title and Banner Image URL.');
      return;
    }

    const payload = {
      title,
      imageUrl,
      linkUrl,
      active: true
    };

    const result = await OwnerConfig.apiFetch('/banners', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    if (result) {
      alert('✓ Promotional banner uploaded and activated!');
      document.getElementById('addBannerForm').reset();
      const preview = document.getElementById('bannerImagePreview');
      if (preview) preview.style.display = 'none';
      this.loadBanners();
    }
  },

  async toggleStatus(bannerId) {
    const result = await OwnerConfig.apiFetch(`/banners/${bannerId}/status`, {
      method: 'PATCH'
    });

    if (result) {
      this.loadBanners();
    }
  },

  async deleteBanner(bannerId) {
    if (!confirm(`Delete banner #${bannerId}?`)) return;

    const result = await OwnerConfig.apiFetch(`/banners/${bannerId}`, {
      method: 'DELETE'
    });

    if (result) {
      this.loadBanners();
    }
  },

  fillSampleBannerData() {
    const banners = [
      {
        title: "Mega Festival Sale - Up to 70% Off on Top Brands",
        imageUrl: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80",
        linkUrl: "#catalog"
      },
      {
        title: "Next-Gen Tech & Laptops - Unbeatable Exchange Offers",
        imageUrl: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1200&q=80",
        linkUrl: "#catalog"
      }
    ];

    const pick = banners[Math.floor(Math.random() * banners.length)];

    document.getElementById('bannerTitle').value = pick.title;
    document.getElementById('bannerImageUrl').value = pick.imageUrl;
    document.getElementById('bannerLinkUrl').value = pick.linkUrl;

    const preview = document.getElementById('bannerImagePreview');
    if (preview) {
      preview.src = pick.imageUrl;
      preview.style.display = 'block';
    }
  }
};

window.BannerManager = BannerManager;
