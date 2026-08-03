/* ==========================================================================
   PANDUAN PENGEMBANG: MODUL DUKUNGAN MULTI-BAHASA / i18n (js/i18n.js)
   ==========================================================================
   Modul ini mengelola pergantian bahasa antara Bahasa Indonesia (ID) dan Inggris (EN):
   - Membaca preferensi bahasa tersimpan dari localStorage ('sgs_lang').
   - Memperbarui teks elemen DOM berdasarkan atribut [data-i18n] dan [data-i18n-placeholder].
   - Menyimpan pilihan bahasa pengguna secara otomatis.
   
   Semua komentar di dalam file ini tetap menggunakan Bahasa Indonesia.
   ========================================================================== */

let currentLanguage = 'id';

function initI18nModule() {
  const langToggleBtn = document.getElementById('lang-toggle');
  
  // 1. Ambil preferensi bahasa tersimpan atau gunakan 'id' sebagai bawaan
  const savedLang = localStorage.getItem('sgs_lang');
  currentLanguage = savedLang === 'en' ? 'en' : 'id';
  
  // 2. Terapkan bahasa awal
  applyLanguage(currentLanguage);

  // 3. Tambahkan event listener jika tombol pengubah bahasa diklik
  if (langToggleBtn) {
    langToggleBtn.addEventListener('click', () => {
      const nextLang = currentLanguage === 'id' ? 'en' : 'id';
      applyLanguage(nextLang);
    });
  }
}

/**
 * Menerapkan bahasa terpilih ke seluruh elemen DOM
 */
function applyLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem('sgs_lang', lang);
  document.documentElement.setAttribute('lang', lang);

  // Ambil kamus terjemahan dari window.PORTFOLIO_DATA (js/data.js)
  const dict = window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.i18n 
    ? window.PORTFOLIO_DATA.i18n[lang] 
    : null;

  if (!dict) return;

  // 1. Perbarui teks elemen dengan atribut data-i18n
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });

  // 2. Perbarui teks placeholder dengan atribut data-i18n-placeholder
  const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
  placeholderElements.forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (dict[key]) {
      el.setAttribute('placeholder', dict[key]);
    }
  });

  // 3. Perbarui tampilan label tombol toggle bahasa
  const langTextEl = document.getElementById('lang-text');
  if (langTextEl) {
    langTextEl.textContent = lang.toUpperCase();
  }

  // 4. Picu pembaruan modal jika modal sedang terbuka
  const modalOverlay = document.getElementById('modal-overlay');
  if (modalOverlay && modalOverlay.classList.contains('active')) {
    const activeProjectBtn = document.querySelector('.open-project-modal.active-modal-trigger');
    if (activeProjectBtn) {
      activeProjectBtn.click();
    }
  }
}

/**
 * Mengembalikan bahasa yang sedang aktif saat ini ('id' atau 'en')
 */
function getCurrentLang() {
  return currentLanguage;
}

// Membuat fungsi tersedia secara global
if (typeof window !== 'undefined') {
  window.initI18nModule = initI18nModule;
  window.applyLanguage = applyLanguage;
  window.getCurrentLang = getCurrentLang;
}
