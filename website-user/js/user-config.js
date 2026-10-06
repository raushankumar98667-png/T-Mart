/**
 * User Storefront Configuration & State Store with JWT Authentication
 */
const UserConfig = {
  API_BASE: (function() {
    if (window.APEX_API_BASE) return window.APEX_API_BASE.replace(/\/$/, '') + '/api/user';
    const params = new URLSearchParams(window.location.search);
    if (params.get('api_url')) {
      const custom = params.get('api_url').replace(/\/$/, '');
      localStorage.setItem('apex_backend_url', custom);
      return custom + '/api/user';
    }
    const saved = localStorage.getItem('apex_backend_url');
    if (saved) return saved.replace(/\/$/, '') + '/api/user';
    return 'http://localhost:8080/api/user';
  })(),
  TOKEN_KEY: 'apex_jwt_token',
  POLL_INTERVAL_MS: 2000,

  // Global State Store
  state: {
    jwtToken: localStorage.getItem('apex_jwt_token') || null,
    isLoggedIn: false,
    user: {
      name: 'Guest User',
      email: '',
      phone: '',
      avatarInitials: 'G',
      savedAddresses: []
    },
    activeCategory: 'All',
    searchQuery: '',
    products: [],
    banners: [],
    cart: [],
    activeTrackingOrderId: null,
    pollingInterval: null
  },

  getToken() {
    return this.state.jwtToken || localStorage.getItem(this.TOKEN_KEY);
  },

  setToken(token) {
    this.state.jwtToken = token;
    if (token) {
      localStorage.setItem(this.TOKEN_KEY, token);
      this.state.isLoggedIn = true;
    } else {
      localStorage.removeItem(this.TOKEN_KEY);
      this.state.isLoggedIn = false;
    }
  },

  clearToken() {
    this.setToken(null);
    this.state.user = {
      name: 'Guest User',
      email: '',
      phone: '',
      avatarInitials: 'G',
      savedAddresses: []
    };
  },

  // HTTP Helper with Bearer JWT Token
  async apiFetch(endpoint, options = {}) {
    const token = this.getToken();
    const headers = {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
      ...(options.headers || {})
    };

    const url = `${this.API_BASE}${endpoint}`;

    try {
      const response = await fetch(url, { ...options, headers });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return await response.json();
    } catch (err) {
      console.warn(`[UserConfig] Backend call to ${endpoint} failed:`, err.message);
      return null;
    }
  }
};
