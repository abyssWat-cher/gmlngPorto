/* ==========================================================================
   PANDUAN PENGEMBANG: MODUL KONTAK & UTILITAS (js/contact-utils.js)
   ==========================================================================
   Modul ini mengelola:
   - Fungsi salin ke papan klip (copy-to-clipboard) satu kali klik untuk Email dan Nomor Telepon.
   - Penanganan formulir kontak dengan umpan balik simulasi pengiriman pesan.
   - Notifikasi pop-up toast multi-bahasa.
   
   Semua komentar di dalam file ini tetap menggunakan Bahasa Indonesia.
   ========================================================================== */

function initContactUtilsModule() {
  initClipboardCopy();
  initContactFormSubmit();
}

/**
 * Mengambil teks kamus terjemahan berdasarkan bahasa aktif
 */
function getI18nText(key, fallbackText) {
  const currentLang = typeof window.getCurrentLang === 'function' ? window.getCurrentLang() : 'id';
  if (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.i18n && window.PORTFOLIO_DATA.i18n[currentLang]) {
    return window.PORTFOLIO_DATA.i18n[currentLang][key] || fallbackText;
  }
  return fallbackText;
}

/**
 * Mengelola penyalinan teks untuk tombol dengan atribut data-copy="..."
 */
function initClipboardCopy() {
  const copyBtns = document.querySelectorAll('.copy-btn');

  copyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          const msg = getI18nText('toastCopySuccess', 'Berhasil menyalin ke papan klip!');
          showToastNotification(msg);
        }).catch(() => {
          const msg = getI18nText('toastCopyFailed', 'Gagal menyalin teks.');
          showToastNotification(msg);
        });
      }
    });
  });
}

/**
 * Mengelola Umpan Balik Pengiriman Formulir Kontak
 */
function initContactFormSubmit() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    const sendingMsg = getI18nText('toastFormSending', 'Mengirim pesan...');
    submitBtn.innerHTML = sendingMsg;
    submitBtn.disabled = true;

    // Simulasi jeda pengiriman formulir
    setTimeout(() => {
      const successMsg = getI18nText('toastFormSuccess', 'Terima kasih! Pesan Anda telah berhasil terkirim.');
      showToastNotification(successMsg);
      form.reset();
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 1000);
  });
}

/**
 * Menampilkan notifikasi toast di kanan bawah layar
 */
function showToastNotification(message) {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <svg style="width: 16px; height: 16px; fill: var(--sky-primary);" viewBox="0 0 24 24">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
    </svg>
    <span>${message}</span>
  `;

  toastContainer.appendChild(toast);

  // Hapus otomatis setelah 3.5 detik
  setTimeout(() => {
    toast.remove();
  }, 3500);
}

// Membuat fungsi tersedia secara global
if (typeof window !== 'undefined') {
  window.initContactUtilsModule = initContactUtilsModule;
  window.showToastNotification = showToastNotification;
}
