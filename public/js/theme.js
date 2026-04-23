// InventoryPro — Theme Manager
// Persists dark/light preference in localStorage across all pages

(function () {
  const KEY = 'ip-theme';

  function applyTheme(mode) {
    if (mode === 'light') {
      document.documentElement.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
    }
    localStorage.setItem(KEY, mode);
  }

  function getTheme() {
    return localStorage.getItem(KEY) || 'dark';
  }

  // Apply immediately (before paint) to prevent flash
  applyTheme(getTheme());

  // Expose toggle globally
  window.toggleTheme = function () {
    const current = getTheme();
    applyTheme(current === 'dark' ? 'light' : 'dark');
  };

  // After DOM ready, wire up any .theme-toggle buttons
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.theme-toggle').forEach(function (btn) {
      btn.addEventListener('click', window.toggleTheme);
    });
  });
})();
