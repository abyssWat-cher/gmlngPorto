/* ==========================================================================
   PANDUAN PENGEMBANG: MODUL POP-UP MODAL PROYEK (js/project-modal.js)
   ==========================================================================
   Modul ini mengelola tampilan jendela modal detail proyek saat pengguna
   mengklik tombol "Lihat Detail" pada kartu proyek.
   
   Data diambil secara dinamis dari window.PORTFOLIO_DATA (js/data.js) sesuai
   bahasa yang sedang aktif saat ini.
   
   Semua komentar di dalam file ini tetap menggunakan Bahasa Indonesia.
   ========================================================================== */

function initProjectModalModule() {
  const modalOverlay = document.getElementById('modal-overlay');
  const modalCloseBtn = document.getElementById('modal-close');
  const projectModalBtns = document.querySelectorAll('.open-project-modal');

  if (!modalOverlay) return;

  // Tambahkan event listener klik pada semua tombol "Lihat Detail"
  projectModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Tandai tombol mana yang memicu modal untuk penyegaran terjemahan jika bahasa diubah
      projectModalBtns.forEach(b => b.classList.remove('active-modal-trigger'));
      btn.classList.add('active-modal-trigger');

      const projectId = btn.getAttribute('data-project');
      const currentLang = typeof window.getCurrentLang === 'function' ? window.getCurrentLang() : 'id';
      
      // Ambil detail proyek dari penyimpanan konten js/data.js sesuai bahasa
      const rawProject = window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.projects 
        ? window.PORTFOLIO_DATA.projects[projectId] 
        : null;

      if (rawProject) {
        const langContentKey = currentLang === 'en' ? 'en_content' : 'id_content';
        const projectDetails = rawProject[langContentKey] || rawProject.id_content;
        populateAndOpenModal(projectDetails, modalOverlay);
      }
    });
  });

  // Tutup modal saat tombol tutup diklik
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      closeModal(modalOverlay);
    });
  }

  // Tutup modal saat mengklik di luar area kontainer modal
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      closeModal(modalOverlay);
    }
  });
}

/**
 * Mengisi bidang modal dengan detail proyek dan menampilkan overlay
 */
function populateAndOpenModal(data, overlay) {
  document.getElementById('modal-title').textContent = data.title;
  document.getElementById('modal-org').textContent = `${data.role} | ${data.organization}`;
  document.getElementById('modal-period').textContent = data.period;
  document.getElementById('modal-summary').textContent = data.summary;

  // Tampilkan daftar poin pencapaian
  const highlightsList = document.getElementById('modal-highlights');
  highlightsList.innerHTML = '';
  data.highlights.forEach(bulletText => {
    const li = document.createElement('li');
    li.textContent = bulletText;
    highlightsList.appendChild(li);
  });

  // Tampilkan badge teknologi
  const tagsContainer = document.getElementById('modal-tags');
  tagsContainer.innerHTML = '';
  data.tags.forEach(tagName => {
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = tagName;
    tagsContainer.appendChild(badge);
  });

  // Tampilkan modal
  overlay.classList.add('active');
}

/**
 * Sembunyikan pop-up modal
 */
function closeModal(overlay) {
  overlay.classList.remove('active');
  const projectModalBtns = document.querySelectorAll('.open-project-modal');
  projectModalBtns.forEach(b => b.classList.remove('active-modal-trigger'));
}

// Membuat fungsi tersedia secara global
if (typeof window !== 'undefined') {
  window.initProjectModalModule = initProjectModalModule;
}
