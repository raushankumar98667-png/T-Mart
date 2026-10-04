// Dynamic Banners Loader & Responsive Layout Renderer
let activeBanners = [];

async function loadStorefrontBanners() {
    const bannerContainer = document.getElementById('promo-banners-track');
    if (!bannerContainer) return;

    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 2500);

        const res = await fetch(`${USER_API_BASE}/banners`, { signal: controller.signal });
        clearTimeout(timeout);

        if (res.ok) {
            activeBanners = await res.json();
        }
    } catch (e) {
        console.warn('Backend unavailable, using default promotional banners:', e);
    }

    if (!activeBanners || activeBanners.length === 0) {
        activeBanners = [
            {
                id: 1,
                title: "Grand Electronics Fest • Up to 60% Off",
                imageUrl: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1200&q=80",
                linkUrl: "#"
            },
            {
                id: 2,
                title: "Trendsetting Streetwear & Lifestyle Gear",
                imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80",
                linkUrl: "#"
            }
        ];
    }

    renderBanners(activeBanners, bannerContainer);
}

function renderBanners(banners, container) {
    container.innerHTML = banners.map(b => `
        <div class="banner-slide-card">
            <img src="${b.imageUrl}" alt="${escapeHtml(b.title)}" onerror="this.src='https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80'">
            <div class="banner-caption-overlay">
                <span class="banner-badge">SPECIAL OFFER</span>
                <h3>${escapeHtml(b.title)}</h3>
                <span class="banner-cta">Shop Now →</span>
            </div>
        </div>
    `).join('');
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

document.addEventListener('DOMContentLoaded', () => {
    loadStorefrontBanners();

    // Auto-refresh banners every 10 seconds to reflect owner updates live!
    setInterval(loadStorefrontBanners, 10000);
});
