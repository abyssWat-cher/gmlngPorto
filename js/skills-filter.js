/* ==========================================================================
   PANDUAN PENGEMBANG: MODUL FILTER KEAHLIAN & TAB (js/skills-filter.js)
   ==========================================================================
   Modul ini mengelola:
   - Menyaring kartu keahlian berdasarkan tombol kategori (Semua, IE, Data, HR, Tools).
   - Berganti antara tab Pengalaman Kerja dan Kepemimpinan Organisasi.
   ========================================================================== */

function initSkillsAndTabsModule() {
  initSkillsCategoryFilter();
  initExperienceTabs();
}

/**
 * Mengelola Tombol Filter Kategori Tag pada Bagian Keahlian
 */
function initSkillsCategoryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  if (!filterBtns.length || !skillCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // 1. Perbarui status tombol aktif
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // 2. Ambil nilai kategori filter
      const filterValue = btn.getAttribute('data-filter');

      // 3. Tampilkan kartu yang cocok, sembunyikan yang lain
      skillCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * Mengelola Pergantian Tab pada Bagian Pengalaman
 */
function initExperienceTabs() {
  const tabBtns = document.querySelectorAll('.exp-tab-btn');
  const expGroups = document.querySelectorAll('.timeline-group');

  if (!tabBtns.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetGroupId = btn.getAttribute('data-target');

      expGroups.forEach(group => {
        if (group.id === targetGroupId) {
          group.style.display = 'block';
        } else {
          group.style.display = 'none';
        }
      });
    });
  });
}

// Membuat fungsi tersedia secara global
if (typeof window !== 'undefined') {
  window.initSkillsAndTabsModule = initSkillsAndTabsModule;
}
