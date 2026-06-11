/* ================= الوضع الليلي ================= */

(function() {
  const savedTheme = localStorage.getItem('standalone-theme');
  
  function applyTheme(isDark) {
    const root = document.documentElement;
    if (isDark) {
      root.style.setProperty('--bodyB', '#1a1a1a');
      root.style.setProperty('--bodyC', '#e5e5e5');
      root.style.setProperty('--contentB', '#2d2d2d');
      root.style.setProperty('--contentL', '#404040');
      root.style.setProperty('--headC', '#ffffff');
      root.style.setProperty('--notifB', '#1f2937');
      root.style.setProperty('--notifC', '#e5e5e5');
    } else {
      root.style.setProperty('--bodyB', '#f9fafb');
      root.style.setProperty('--bodyC', '#1f2937');
      root.style.setProperty('--contentB', '#ffffff');
      root.style.setProperty('--contentL', '#e5e7eb');
      root.style.setProperty('--headC', '#111827');
      root.style.setProperty('--notifB', '#1f2937');
      root.style.setProperty('--notifC', '#ffffff');
    }
  }
  
  // تطبيق الوضع المحفوظ
  if (savedTheme === 'dark') {
    applyTheme(true);
  }
  
  // تعريض دالة التبديل
  window.toggleDarkMode = function() {
    const isDark = localStorage.getItem('standalone-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    localStorage.setItem('standalone-theme', newTheme);
    applyTheme(newTheme === 'dark');
  };
})();
