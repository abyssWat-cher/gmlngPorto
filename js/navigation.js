/* ==========================================================================
   PANDUAN PENGEMBANG: MODUL NAVIGASI & GULIR (js/navigation.js)
   ==========================================================================
   Modul ini mengelola:
   - Pengubah menu drawer navigasi mobile (hamburger menu).
   - Menutup menu mobile secara otomatis saat link navigasi diklik.
   - Sorotan link aktif pada navbar berdasarkan posisi gulir (scroll) saat ini.
   ========================================================================== */

function initNavigationModule() {
  initMobileMenu();
  initActiveScrollHighlight();
}

/**
 * Mengelola Toggle Menu Hamburger Mobile
 */
function initMobileMenu() {
  const mobileToggleBtn = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (!mobileToggleBtn || !navLinks) return;

  mobileToggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // Tutup drawer navigasi saat salah satu link di dalamnya diklik
  const links = navLinks.querySelectorAll('.nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

/**
 * Sorot link bagian aktif pada header saat halaman digulir
 */
function initActiveScrollHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 120;
      const sectionId = section.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        currentSectionId = sectionId;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });
}

// Membuat fungsi tersedia secara global
if (typeof window !== 'undefined') {
  window.initNavigationModule = initNavigationModule;
}
