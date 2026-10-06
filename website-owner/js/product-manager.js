/**
 * Owner Product Inventory Management
 */
const ProductManager = {
  init() {
    this.bindEvents();
    this.loadProducts();
  },

  bindEvents() {
    // Image URL Live Preview
    const imgInput = document.getElementById('prodImageUrl');
    const previewImg = document.getElementById('productImagePreview');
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

    // Add Product Form Submit
    const form = document.getElementById('addProductForm');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleAddProduct();
      });
    }

    // Fill Sample Product Button
    const fillSampleBtn = document.getElementById('btnFillSampleProduct');
    if (fillSampleBtn) {
      fillSampleBtn.addEventListener('click', () => {
        this.fillSampleProductData();
      });
    }
  },

  async loadProducts() {
    const tableBody = document.getElementById('productsTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:#666;">Loading inventory...</td></tr>';

    const products = await OwnerConfig.apiFetch('/products');

    if (!products || products.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding:20px; color:#888;">No products found. Add your first product above.</td></tr>';
      return;
    }

    tableBody.innerHTML = products.map(p => `
      <tr>
        <td>#${p.id}</td>
        <td>
          <img class="table-thumb" src="${p.imageUrl}" alt="${p.name}" onerror="this.src='https://placehold.co/100?text=No+Img'">
        </td>
        <td>
          <strong>${p.name}</strong>
          <div style="font-size:0.75rem; color:#64748b;">${p.description ? p.description.substring(0, 60) + '...' : ''}</div>
        </td>
        <td><span class="status-pill" style="background:#f1f5f9; color:#475569;">${p.category}</span></td>
        <td><strong>₹${Number(p.price).toLocaleString('en-IN')}</strong></td>
        <td>
          <span style="font-weight:700; color:${p.stock < 10 ? '#dc2626' : '#16a34a'}">
            ${p.stock} units
          </span>
        </td>
        <td>
          <button class="btn-action-delete" onclick="ProductManager.deleteProduct(${p.id})">
            🗑 Delete
          </button>
        </td>
      </tr>
    `).join('');
  },

  async handleAddProduct() {
    const name = document.getElementById('prodName')?.value.trim();
    const price = parseFloat(document.getElementById('prodPrice')?.value);
    const category = document.getElementById('prodCategory')?.value || 'Electronics';
    const stock = parseInt(document.getElementById('prodStock')?.value) || 10;
    let imageUrl = document.getElementById('prodImageUrl')?.value.trim();
    const description = document.getElementById('prodDescription')?.value.trim() || '';

    if (!name || isNaN(price) || price <= 0 || !imageUrl) {
      alert('Please fill out all required fields: Product Title, valid Price, and Image URL.');
      return;
    }

    // Ensure valid URL prefix
    if (!imageUrl.startsWith('http://') && !imageUrl.startsWith('https://') && !imageUrl.startsWith('data:')) {
      imageUrl = 'https://' + imageUrl;
    }

    const payload = {
      name,
      price,
      category,
      stock,
      imageUrl,
      description,
      rating: 4.8
    };

    const submitBtn = document.querySelector('#addProductForm button[type="submit"]');
    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>⏳</span><span>Publishing to Catalog...</span>';
    }

    try {
      const result = await OwnerConfig.apiFetch('/products', {
        method: 'POST',
        body: JSON.stringify(payload)
      });

      if (result && (result.id || result.name)) {
        alert(`✓ Success! "${result.name || name}" has been published to the public catalog!`);
        document.getElementById('addProductForm').reset();
        const preview = document.getElementById('productImagePreview');
        if (preview) preview.style.display = 'none';
        this.loadProducts();
      } else {
        alert('❌ Could not publish product to catalog. Please check that the Spring Boot backend API is running at http://localhost:8080.');
      }
    } catch (err) {
      console.error('Error publishing product:', err);
      alert('❌ Error publishing product: ' + err.message);
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHtml;
      }
    }
  },

  async deleteProduct(productId) {
    if (!confirm(`Are you sure you want to remove product #${productId}?`)) return;

    try {
      const result = await OwnerConfig.apiFetch(`/products/${productId}`, {
        method: 'DELETE'
      });

      if (result) {
        alert(`✓ Product #${productId} removed successfully from inventory!`);
      }
    } catch (e) {
      console.warn('Delete product error:', e);
    }
    this.loadProducts();
  },

  fillSampleProductData() {
    const samples = [
      {
        name: "Sony WH-1000XM5 Wireless Headphones",
        price: 29990,
        category: "Electronics",
        stock: 25,
        imageUrl: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
        description: "Industry-leading noise cancellation optimized by two processors and 8 microphones. 30-hour battery life."
      },
      {
        name: "iPhone 15 Pro Max (256GB - Titanium)",
        price: 134900,
        category: "Mobiles",
        stock: 18,
        imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80",
        description: "Super Retina XDR display with ProMotion, A17 Pro chip, Titanium design with textured matte glass back."
      },
      {
        name: "Manyavar Royal Ethnic Kurta & Pajama Set",
        price: 2999,
        category: "Fashion",
        stock: 30,
        imageUrl: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
        description: "Premium festive silk-blend jacquard kurta designed for traditional celebrations and weddings."
      },
      {
        name: "OnePlus 12 5G (256GB - Emerald Green)",
        price: 64999,
        category: "Mobiles",
        stock: 20,
        imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80",
        description: "4th Gen Hasselblad Camera for Mobile, Snapdragon 8 Gen 3, 100W SUPERVOOC charging."
      },
      {
        name: "boAt Airdopes 141 ANC True Wireless Earbuds",
        price: 1299,
        category: "Electronics",
        stock: 50,
        imageUrl: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
        description: "Active Noise Cancellation up to 32dB, 42 hours total playback, ENx quad mics."
      }
    ];

    const pick = samples[Math.floor(Math.random() * samples.length)];

    document.getElementById('prodName').value = pick.name;
    document.getElementById('prodPrice').value = pick.price;
    document.getElementById('prodCategory').value = pick.category;
    document.getElementById('prodStock').value = pick.stock;
    document.getElementById('prodImageUrl').value = pick.imageUrl;
    document.getElementById('prodDescription').value = pick.description;

    const preview = document.getElementById('productImagePreview');
    if (preview) {
      preview.src = pick.imageUrl;
      preview.style.display = 'block';
    }
  }
};

window.ProductManager = ProductManager;
