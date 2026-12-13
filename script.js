(function () {
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    const closeNav = () => {
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  const searchForm = document.getElementById('service-search-form');
  const searchInput = document.getElementById('service-search');
  const serviceCards = document.querySelectorAll('#services-grid .service-card');
  const searchStatus = document.getElementById('search-status');
  const resetSearchBtn = document.getElementById('reset-search-btn');
  const servicesSection = document.getElementById('services');

  const applyServiceFilter = (rawQuery, shouldScroll) => {
    const query = rawQuery.trim().toLowerCase();
    let visibleCount = 0;

    serviceCards.forEach((card) => {
      const text = (card.textContent + ' ' + (card.dataset.keywords || '')).toLowerCase();
      const matches = !query || text.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (query) {
      if (searchStatus) {
        searchStatus.textContent = visibleCount
          ? `Showing ${visibleCount} service${visibleCount === 1 ? '' : 's'} matching "${rawQuery.trim()}".`
          : `No services matched "${rawQuery.trim()}". Try "tax", "business", "e-Concern", or "health".`;
      }
      if (resetSearchBtn) resetSearchBtn.hidden = false;
    } else {
      if (searchStatus) searchStatus.textContent = '';
      if (resetSearchBtn) resetSearchBtn.hidden = true;
    }

    if (shouldScroll && servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (event) => {
      event.preventDefault();
      applyServiceFilter(searchInput.value, true);
    });

    searchInput.addEventListener('input', () => {
      applyServiceFilter(searchInput.value, false);
    });
  }

  document.querySelectorAll('[data-quick-search]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const term = chip.dataset.quickSearch || '';
      if (searchInput) searchInput.value = term;
      applyServiceFilter(term, true);
    });
  });

  if (resetSearchBtn) {
    resetSearchBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      applyServiceFilter('', false);
    });
  }

  const filterButtons = document.querySelectorAll('.filter-btn');
  const advisoryCards = document.querySelectorAll('.advisory-card');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      advisoryCards.forEach((card) => {
        const matches = selected === 'all' || card.dataset.category === selected;
        card.hidden = !matches;
      });
    });
  });

  const tabButtons = document.querySelectorAll('.tab-btn');
  const directoryPanels = document.querySelectorAll('.directory-panel');

  tabButtons.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('aria-controls');

      tabButtons.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      directoryPanels.forEach((panel) => {
        panel.hidden = panel.id !== targetId;
      });
    });
  });

  const copyStatus = document.getElementById('copy-status');
  document.querySelectorAll('[data-copy]').forEach((button) => {
    const labelSpan = button.querySelector('span');
    const defaultLabel = labelSpan ? labelSpan.textContent : '';

    button.addEventListener('click', async () => {
      const number = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(number);
        if (copyStatus) {
          copyStatus.textContent = `Copied hotline ${number} to clipboard.`;
        }
        if (labelSpan) {
          labelSpan.textContent = 'Copied!';
          setTimeout(() => {
            labelSpan.textContent = defaultLabel;
          }, 2000);
        }
      } catch {
        if (copyStatus) {
          copyStatus.textContent = `Hotline number: ${number}`;
        }
      }
    });
  });
})();
