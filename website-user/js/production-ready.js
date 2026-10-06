/**
 * Production Readiness Engine: Cookie Consent, Privacy-First Analytics & Error Monitoring
 */

const ProductionEngine = {
  COOKIE_KEY: 'apex_cookie_consent',

  init() {
    this.initCookieConsent();
    this.initErrorMonitoring();
    this.initAnalytics();
    this.initHoneypots();
  },

  /* ================= 1. COOKIE CONSENT BANNER ================= */
  initCookieConsent() {
    const consent = localStorage.getItem(this.COOKIE_KEY);
    if (!consent) {
      this.renderCookieBanner();
    }
  },

  renderCookieBanner() {
    if (document.getElementById('cookieConsentBanner')) return;

    const banner = document.createElement('div');
    banner.id = 'cookieConsentBanner';
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie Consent Preferences');

    banner.innerHTML = `
      <div class="cookie-content">
        <strong>🔒 Your Privacy & Cookies:</strong> We use essential cookies for cart persistence, secure JWT authentication, and fulfillment. Optional analytics help us enhance your shopping experience. Read our <a href="privacy.html" target="_blank">Privacy Policy</a>.
      </div>
      <div class="cookie-actions">
        <button id="btnCookieDecline" class="btn-cookie-decline">Essential Only</button>
        <button id="btnCookieAccept" class="btn-cookie-accept">Accept All Cookies</button>
      </div>
    `;

    document.body.appendChild(banner);

    document.getElementById('btnCookieAccept').addEventListener('click', () => {
      this.setCookieConsent('accepted');
      banner.remove();
      this.showToast('✓ Cookie preferences saved: All enabled', 'success');
    });

    document.getElementById('btnCookieDecline').addEventListener('click', () => {
      this.setCookieConsent('essential');
      banner.remove();
      this.showToast('✓ Cookie preferences saved: Essential only', 'info');
    });
  },

  setCookieConsent(val) {
    localStorage.setItem(this.COOKIE_KEY, val);
    if (window.AnalyticsTracker) {
      AnalyticsTracker.track('cookie_consent', { status: val });
    }
  },

  openCookiePreferences() {
    localStorage.removeItem(this.COOKIE_KEY);
    this.renderCookieBanner();
  },

  /* ================= 2. CLIENT-SIDE ERROR MONITORING ================= */
  initErrorMonitoring() {
    window.onerror = (message, source, lineno, colno, error) => {
      console.warn(`[ApexMart Monitor] Captured runtime error: ${message} at ${source}:${lineno}:${colno}`);
      return false; // allow default error reporting
    };

    window.onunhandledrejection = (event) => {
      console.warn('[ApexMart Monitor] Unhandled Promise Rejection:', event.reason);
    };
  },

  /* ================= 3. PRIVACY-FIRST ANALYTICS ENGINE ================= */
  initAnalytics() {
    window.AnalyticsTracker = {
      events: JSON.parse(sessionStorage.getItem('apex_analytics_events') || '[]'),

      track(eventName, data = {}) {
        const consent = localStorage.getItem('apex_cookie_consent');
        if (consent === 'essential' && eventName.startsWith('tracking_')) {
          return; // respect opt-out for tracking
        }

        const payload = {
          event: eventName,
          timestamp: new Date().toISOString(),
          data
        };

        this.events.push(payload);
        if (this.events.length > 50) this.events.shift(); // keep last 50 events in memory
        try {
          sessionStorage.setItem('apex_analytics_events', JSON.stringify(this.events));
        } catch (e) {
          // ignore quota issues
        }

        // Emit custom browser event for third-party scripts (GA / Plausible hook)
        window.dispatchEvent(new CustomEvent('apex:analytics', { detail: payload }));
      }
    };

    AnalyticsTracker.track('page_view', { path: window.location.pathname });
  },

  /* ================= 4. ANTI-BOT & SPAM PROTECTION (HONEYPOT) ================= */
  initHoneypots() {
    // Inject honeypots into forms if not already present
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
      if (!form.querySelector('.hp-field')) {
        const hp = document.createElement('input');
        hp.type = 'text';
        hp.name = 'website_verify_bot_token';
        hp.className = 'hp-field';
        hp.tabIndex = -1;
        hp.autocomplete = 'off';
        form.appendChild(hp);
      }
    });
  },

  isSpam(form) {
    if (!form) return false;
    const hp = form.querySelector('input[name="website_verify_bot_token"]');
    return hp && hp.value.trim().length > 0;
  },

  /* ================= 5. TOAST NOTIFICATION HELPER ================= */
  showToast(message, type = 'info') {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast-item ${type === 'success' ? 'toast-success' : type === 'error' ? 'toast-error' : ''}`;
    toast.innerHTML = `<span>${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span> <span>${message}</span>`;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.transition = 'opacity 0.3s, transform 0.3s';
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
};

window.ProductionEngine = ProductionEngine;
window.showToast = (msg, type) => ProductionEngine.showToast(msg, type);
