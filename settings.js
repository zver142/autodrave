(function () {
  const html = document.documentElement;
  html.classList.add('no-transition');

  const isDark = localStorage.getItem('autodrive_dark_theme') === 'true';
  const isLarge = localStorage.getItem('autodrive_large_font') === 'true';

  if (isDark) html.classList.add('saved-dark');
  if (isLarge) html.classList.add('saved-large');

  function syncUI() {
    const themeToggle = document.getElementById('theme-toggle');
    const fontToggle = document.getElementById('font-toggle');
    const darkNow = localStorage.getItem('autodrive_dark_theme') === 'true';
    const largeNow = localStorage.getItem('autodrive_large_font') === 'true';

    if (themeToggle) themeToggle.checked = darkNow;
    if (fontToggle) fontToggle.checked = largeNow;

    html.classList.remove('saved-dark', 'saved-large');

    setTimeout(function () {
      html.classList.remove('no-transition');
    }, 50);
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncUI();

    const themeToggle = document.getElementById('theme-toggle');
    const fontToggle = document.getElementById('font-toggle');

    if (themeToggle) {
      themeToggle.addEventListener('change', function () {
        localStorage.setItem('autodrive_dark_theme', this.checked);
      });
    }

    if (fontToggle) {
      fontToggle.addEventListener('change', function () {
        localStorage.setItem('autodrive_large_font', this.checked);
      });
    }
  });

  // Синхронизация при возврате по кнопке «Назад» в браузере (bfcache) или между вкладками
  window.addEventListener('pageshow', syncUI);
  window.addEventListener('storage', syncUI);
})();
