/**
 * Debounced Global Live Search Filter
 */
const SearchManager = {
  debounceTimer: null,

  init() {
    const searchInput = document.getElementById('globalSearchInput');
    const clearBtn = document.getElementById('searchClearBtn');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();

        if (clearBtn) {
          clearBtn.style.display = query ? 'block' : 'none';
        }

        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
          UserConfig.state.searchQuery = query;
          if (window.CatalogManager) {
            CatalogManager.filterProducts();
          }
        }, 250);
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        clearBtn.style.display = 'none';
        UserConfig.state.searchQuery = '';
        if (window.CatalogManager) {
          CatalogManager.filterProducts();
        }
        searchInput.focus();
      });
    }
  }
};
