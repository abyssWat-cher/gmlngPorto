/* ==========================================================================
   PANDUAN PENGEMBANG: MODUL PENGUBAH TEMA GELAP/TERANG (js/theme.js)
   ==========================================================================
   Modul ini mengelola pergantian antara Tema Gelap (Dark Mode) dan Tema Terang (Light Mode):
   - Membaca preferensi pengguna yang tersimpan di localStorage browser ('sgs_theme').
   - Mendeteksi preferensi tema sistem operasi secara otomatis jika belum ada preferensi tersimpan.
   - Memperbarui atribut <html data-theme="light"> atau <html data-theme="dark">.
   ========================================================================== */

function initThemeModule() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  if (!themeToggleBtn) return;

  // 1. Ambil preferensi tema tersimpan atau gunakan preferensi sistem sebagai cadangan
  const savedTheme = localStorage.getItem('sgs_theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  // 2. Tambahkan event listener klik pada tombol pengubah tema
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('sgs_theme', theme);
}

// Membuat fungsi tersedia secara global
if (typeof window !== 'undefined') {
  window.initThemeModule = initThemeModule;
}
