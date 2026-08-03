/* ==========================================================================
   PEMBERITAHUAN PENGEMBANG: INISIATOR APLIKASI UTAMA (script.js)
   ==========================================================================
   Script ini menginisialisasi semua modul JavaScript fungsional setelah DOM siap.
   
   Modul yang Diinisialisasi:
   1. initI18nModule()         - Dukungan Multi-Bahasa ID/EN (js/i18n.js)
   2. initThemeModule()        - Pengubah Tema Terang/Gelap (js/theme.js)
   3. initNavigationModule()   - Menu Mobile & Sorotan Link Aktif (js/navigation.js)
   4. initSkillsAndTabsModule() - Filter Kategori Keahlian & Tab Pengalaman (js/skills-filter.js)
   5. initProjectModalModule()  - Pop-up Detail Proyek (js/project-modal.js)
   6. initContactUtilsModule() - Salin Papan Klip & Formulir Kontak (js/contact-utils.js)
   
   Semua komentar di dalam file ini tetap menggunakan Bahasa Indonesia.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Inisialisasi Dukungan Multi-Bahasa
  if (typeof initI18nModule === 'function') {
    initI18nModule();
  }

  // Inisialisasi Pengubah Tema
  if (typeof initThemeModule === 'function') {
    initThemeModule();
  }

  // Inisialisasi Navigasi Mobile & Sorotan Gulir
  if (typeof initNavigationModule === 'function') {
    initNavigationModule();
  }

  // Inisialisasi Filter Keahlian & Tab Pengalaman
  if (typeof initSkillsAndTabsModule === 'function') {
    initSkillsAndTabsModule();
  }

  // Inisialisasi Pop-up Detail Proyek
  if (typeof initProjectModalModule === 'function') {
    initProjectModalModule();
  }

  // Inisialisasi Salin Kontak & Pengelolaan Form
  if (typeof initContactUtilsModule === 'function') {
    initContactUtilsModule();
  }
});
