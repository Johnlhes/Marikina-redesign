// Accessible Mobile Navigation & Interactive Enhancements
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

  // Advisory Category Filter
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

  // Tap-to-Copy Emergency Hotline with Screen-Reader Live Announcement
  const copyStatus = document.getElementById('copy-status');
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
      const number = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(number);
        if (copyStatus) {
          copyStatus.textContent = `Copied hotline ${number} to clipboard.`;
        }
      } catch {
        if (copyStatus) {
          copyStatus.textContent = `Hotline number: ${number}`;
        }
      }
    });
  });
})();
