/* ==========================================================================
   PANDUAN PENGEMBANG: DATA KONTEN MULTI-BAHASA (js/data.js)
   ==========================================================================
   File ini menyimpan semua data dan teks kamus terjemahan untuk dua bahasa:
   - Bahasa Indonesia (id)
   - Bahasa Inggris (en)
   
   Semua komentar di dalam file ini tetap menggunakan Bahasa Indonesia.
   ========================================================================== */

const PORTFOLIO_DATA = {
  // Kamus Teks Antarmuka Multi-Bahasa
  i18n: {
    id: {
      // Navigasi
      navAbout: "Tentang",
      navSkills: "Keahlian",
      navProjects: "Proyek",
      navExperience: "Pengalaman",
      navEducation: "Pendidikan",
      navAwards: "Penghargaan",
      navContact: "Kontak",

      // Hero Section
      heroTag1: "Teknik Industri",
      heroTag2: "Remote HR Specialist",
      heroTitle: "Praktisi Process Improvement & Data Analytics",
      heroDesc: "Mahasiswa Teknik Industri ITENAS yang memiliki ketertarikan tinggi pada perbaikan proses berkelanjutan (metodologi 5S & reduksi waktu setup Lean), manajemen operasional, dan pengambilan keputusan berbasis data menggunakan Python dan analisis statistik.",
      btnViewProjects: "Lihat Proyek",
      btnContactMe: "Hubungi Saya",
      btnCopyEmail: "Salin Email",
      heroLocation: "Bandung, Jawa Barat",
      statMedals: "Medali Emas Nasional",
      statLean: "Implementasi Lean",
      statData: "Data Analytics",
      statIso: "Pelatihan 9001:2015",
      heroCoreFocusLabel: "Fokus Utama:",
      heroCoreFocusText: "Pengorganisasian Area Kerja (Seiton & Seiketsu), Reduksi Waktu Setup Mesin, Exploratory Data Analysis (EDA), dan Pendampingan Akademik.",

      // Section Tentang Saya
      aboutTag: "Ringkasan",
      aboutTitle: "Tentang Saya",
      aboutSubtitle: "Menghubungkan prinsip-prinsip teknik industri dengan analisis data modern dan manajemen organisasi.",
      aboutP1: "Saya adalah seorang <strong>mahasiswa Teknik Industri di Institut Teknologi Nasional Bandung (ITENAS)</strong> dengan fondasi kuat dalam perbaikan proses, manajemen operasional, dan pengambilan keputusan berbasis data.",
      aboutP2: "Pengalaman praktis saya mencakup implementasi <strong>metodologi 5S dan kitting system</strong> untuk mengurangi waktu setup mesin bubut, melakukan analisis data eksploratif menggunakan <strong>Python (Pandas, Matplotlib, Seaborn)</strong>, serta bertugas sebagai Asisten Laboratorium Fisika Dasar.",
      aboutP3: "Saya memiliki pola pikir analitis dan disiplin tinggi yang dikombinasikan dengan kepemimpinan organisasi sebagai Koordinator Divisi Penelitian & Materi HMTI ITENAS. Saya siap berkontribusi dalam inisiatif perbaikan berkelanjutan di lingkungan profesional.",
      highlight1Title: "Perbaikan Proses & Implementasi 5S",
      highlight1Desc: "Spesialis dalam mengidentifikasi inefisiensi setup, merancang rak kitting alat setup, dan menstandarisasi tata kelola tempat kerja.",
      highlight2Title: "Data Analytics & Pemodelan Prediktif",
      highlight2Desc: "Mahir dalam pemrosesan data Python, analisis data eksploratif (EDA), dan analisis perilaku pembelian pelanggan.",
      highlight3Title: "Industrial HR & Koordinasi Program",
      highlight3Desc: "Berpengalaman dalam administrasi praktikum akademik, bimbingan mahasiswa, dan koordinasi tim lintas fungsi.",

      // Section Keahlian
      skillsTag: "Kompetensi",
      skillsTitle: "Keahlian & Teknologi",
      skillsSubtitle: "Keahlian terintegrasi dalam alat teknis, metodologi teknik industri, dan soft skills.",
      filterAll: "Semua Keahlian",
      filterIE: "Teknik Industri",
      filterData: "Data & Teknis",
      filterHR: "Industrial HR & Soft Skills",
      filterTools: "Software & Tools",

      // Section Proyek
      projectsTag: "Studi Kasus",
      projectsTitle: "Proyek Pilihan",
      projectsSubtitle: "Penerapan nyata prinsip-prinsip teknik industri dan pemodelan analitis.",
      btnViewDetails: "Lihat Detail",

      // Section Pengalaman
      expTag: "Perjalanan Karir",
      expTitle: "Pengalaman Kerja & Organisasi",
      expSubtitle: "Kepemimpinan, dukungan teknis, dan keunggulan operasional teruji di berbagai peran.",
      tabWork: "Pengalaman Kerja & Magang",
      tabOrg: "Kepemimpinan Organisasi",

      // Section Pendidikan & Sertifikasi
      eduTag: "Kualifikasi",
      eduTitle: "Pendidikan & Sertifikasi",
      eduSubtitle: "Latar belakang akademik, pelatihan profesional, dan sertifikasi industri.",
      eduColTitle: "Latar Belakang Akademik",
      certColTitle: "Sertifikasi Profesional",

      // Section Penghargaan
      awardsTag: "Apresiasi",
      awardsTitle: "Penghargaan & Prestasi",
      awardsSubtitle: "Penghargaan kompetisi tingkat nasional dan pencapaian akademik.",

      // Section Kontak
      contactTag: "Hubungi Saya",
      contactTitle: "Kontak & Kolaborasi",
      contactSubtitle: "Terbuka untuk peluang Remote HR, magang Teknik Industri, dan kolaborasi penelitian.",
      labelEmail: "Alamat Email",
      labelPhone: "Telepon / WhatsApp",
      labelLinkedin: "Profil LinkedIn",
      labelLocation: "Lokasi",
      btnCopy: "Salin",
      btnVisit: "Kunjungi",
      formTitle: "Kirim Pesan",
      labelName: "Nama Anda",
      labelSenderEmail: "Email Anda",
      labelSubject: "Subjek",
      labelMessage: "Pesan",
      placeholderName: "Contoh: Budi Santoso",
      placeholderEmail: "Contoh: budi@perusahaan.com",
      placeholderSubject: "Contoh: Peluang Magang HR",
      placeholderMessage: "Tuliskan pertanyaan atau pesan Anda di sini...",
      btnSendMessage: "Kirim Pesan",

      // Footer
      footerText: "© 2026 Website Portofolio Surya Gumilang Saputra.",
      footerBackTop: "Kembali ke atas ↑",

      // Toast Notifications
      toastCopySuccess: "Berhasil menyalin ke papan klip!",
      toastCopyFailed: "Gagal menyalin teks.",
      toastFormSending: "Mengirim pesan...",
      toastFormSuccess: "Terima kasih! Pesan Anda telah berhasil terkirim."
    },

    en: {
      // Navigation
      navAbout: "About",
      navSkills: "Skills",
      navProjects: "Projects",
      navExperience: "Experience",
      navEducation: "Education",
      navAwards: "Awards",
      navContact: "Contact",

      // Hero Section
      heroTag1: "Industrial Engineering",
      heroTag2: "Remote HR Specialist",
      heroTitle: "Process Improvement & Data Analytics Practitioner",
      heroDesc: "Industrial Engineering student at ITENAS passionate about continuous process improvement (5S methodology & Lean setup reduction), operations management, and data-driven decision making using Python and statistical analysis.",
      btnViewProjects: "View Projects",
      btnContactMe: "Contact Me",
      btnCopyEmail: "Copy Email",
      heroLocation: "Bandung, West Java",
      statMedals: "National Gold Medals",
      statLean: "Lean Implementation",
      statData: "Data Analytics",
      statIso: "ISO 9001:2015 Trained",
      heroCoreFocusLabel: "Core Focus:",
      heroCoreFocusText: "Workplace Organization (Seiton & Seiketsu), Equipment Setup Reduction, Exploratory Data Analysis (EDA), and Academic Mentorship.",

      // About Section
      aboutTag: "Overview",
      aboutTitle: "About Me",
      aboutSubtitle: "Bridging industrial engineering principles with modern data analytics and organizational management.",
      aboutP1: "I am an <strong>Industrial Engineering student at Institut Teknologi Nasional Bandung (ITENAS)</strong> with a strong foundation in process improvement, operations management, and data-driven decision making.",
      aboutP2: "My hands-on experience spans across implementing <strong>5S methodology and kitting systems</strong> to reduce lathe machine setup time, conducting exploratory data analysis using <strong>Python (Pandas, Matplotlib, Seaborn)</strong>, and serving as a Basic Physics Laboratory Assistant.",
      aboutP3: "I bring a disciplined, analytical mindset combined with proven organizational leadership as the Research & Material Division Coordinator at HMTI ITENAS. I am eager to contribute to continuous improvement initiatives in a professional environment.",
      highlight1Title: "Process Improvement & 5S Implementation",
      highlight1Desc: "Specialized in identifying setup inefficiencies, designing repurposed setup tool kitting racks, and standardizing workplace organization.",
      highlight2Title: "Data Analytics & Predictive Modeling",
      highlight2Desc: "Proficient in Python data processing pipelines, exploratory data analysis (EDA), and customer purchasing behavior analysis.",
      highlight3Title: "Industrial HR & Program Coordination",
      highlight3Desc: "Experienced in academic practicum administration, student guidance, and cross-functional team coordination.",

      // Skills Section
      skillsTag: "Competencies",
      skillsTitle: "Skills & Technologies",
      skillsSubtitle: "Categorized expertise in technical tools, industrial engineering methodologies, and soft skills.",
      filterAll: "All Skills",
      filterIE: "Industrial Engineering",
      filterData: "Data & Technical",
      filterHR: "Industrial HR & Soft Skills",
      filterTools: "Software & Tools",

      // Projects Section
      projectsTag: "Case Studies",
      projectsTitle: "Selected Projects",
      projectsSubtitle: "Real-world applications of industrial engineering principles and analytical modeling.",
      btnViewDetails: "View Details",

      // Experience Section
      expTag: "Career Journey",
      expTitle: "Work & Organizational Experience",
      expSubtitle: "Demonstrated leadership, technical support, and operational excellence across various roles.",
      tabWork: "Work & Internship Experience",
      tabOrg: "Organizational Leadership",

      // Education & Certifications Section
      eduTag: "Qualifications",
      eduTitle: "Education & Certifications",
      eduSubtitle: "Academic background, professional training, and industry certifications.",
      eduColTitle: "Academic Background",
      certColTitle: "Professional Certifications",

      // Awards Section
      awardsTag: "Recognition",
      awardsTitle: "Achievements & Awards",
      awardsSubtitle: "National competition awards and academic distinctions.",

      // Contact Section
      contactTag: "Get In Touch",
      contactTitle: "Contact & Collaboration",
      contactSubtitle: "Open for remote HR opportunities, industrial engineering internships, and research collaborations.",
      labelEmail: "Email Address",
      labelPhone: "Phone / WhatsApp",
      labelLinkedin: "LinkedIn Profile",
      labelLocation: "Location",
      btnCopy: "Copy",
      btnVisit: "Visit",
      formTitle: "Send a Message",
      labelName: "Your Name",
      labelSenderEmail: "Your Email",
      labelSubject: "Subject",
      labelMessage: "Message",
      placeholderName: "e.g. Jane Doe",
      placeholderEmail: "e.g. jane@company.com",
      placeholderSubject: "e.g. HR Internship Opportunity",
      placeholderMessage: "Write your inquiry or message here...",
      btnSendMessage: "Send Message",

      // Footer
      footerText: "© 2026 Surya Gumilang Saputra Portfolio Website.",
      footerBackTop: "Back to top ↑",

      // Toast Notifications
      toastCopySuccess: "Copied to clipboard!",
      toastCopyFailed: "Failed to copy text.",
      toastFormSending: "Sending message...",
      toastFormSuccess: "Thank you! Your message has been sent successfully."
    }
  },

  // Data Detail Proyek Terjemahan Untuk Modal (id & en)
  projects: {
    '5s-kitting': {
      id: '5s-kitting',
      id_content: {
        title: 'Workplace Improvement Using 5S & Kitting System',
        period: 'Mar 2026 – Sekarang',
        organization: 'PT Daya Inovasi Mandiri | Bandung, Jawa Barat',
        role: 'Proyek Teknik Industri - Perbaikan Proses (Process Improvement)',
        summary: 'Proyek perbaikan proses berkesinambungan yang berfokus pada reduksi waktu setup mesin bubut melalui implementasi metodologi Lean / 5S, kitting alat khusus, dan manajemen visual terstandarisasi.',
        highlights: [
          'Melakukan observasi lapangan terstruktur untuk mengidentifikasi inefisiensi dan pergerakan operator yang tidak perlu selama setup mesin bubut.',
          'Mengusulkan perbaikan tata kelola tempat kerja dengan menerapkan metodologi 5S, khususnya berfokus pada prinsip Seiton (Rapi) dan Seiketsu (Rawat).',
          'Merancang kitting system khusus dengan mengalihfungsikan rak penyimpanan tidak terpakai menjadi area penyimpanan alat setup tepat di samping mesin bubut.',
          'Mengembangkan prosedur operasional standar manajemen visual melalui pelabelan peralatan dan poster pengingat untuk menjaga keberlanjutan kerapian alat.'
        ],
        tags: ['Teknik Industri', 'Metodologi 5S', 'Process Improvement', 'Kitting System', 'Visual Management', 'Reduksi Waktu Setup']
      },
      en_content: {
        title: 'Workplace Improvement Using 5S & Kitting System',
        period: 'Mar 2026 – Present',
        organization: 'PT Daya Inovasi Mandiri | Bandung, West Java',
        role: 'Industrial Engineering Project - Process Improvement',
        summary: 'A continuous process improvement project focused on lathe machine setup time reduction through Lean / 5S methodology implementation, custom tool kitting, and standardized visual management.',
        highlights: [
          'Conducted structured workplace observations to identify inefficiencies and unnecessary operator movements during lathe machine setup.',
          'Proposed workplace organization improvements by implementing 5S methodology, focusing specifically on Seiton (Set in Order) and Seiketsu (Standardize) principles.',
          'Designed a customized kitting system by repurposing an unused storage rack into a dedicated setup tool storage area placed directly adjacent to the lathe machine.',
          'Developed visual management standard operating procedures through equipment labeling and reminder posters to sustain tool organization practices.'
        ],
        tags: ['Industrial Engineering', '5S Methodology', 'Process Improvement', 'Kitting System', 'Visual Management', 'Setup Reduction']
      }
    },

    'customer-analytics': {
      id: 'customer-analytics',
      id_content: {
        title: 'Customer Shopping Behavior Analysis Using Python',
        period: 'Mei 2025',
        organization: 'Institut Teknologi Nasional Bandung (ITENAS)',
        role: 'Proyek Data Analytics – Analisis Perilaku Pembelian Pelanggan',
        summary: 'Alur kerja analisis data end-to-end yang melibatkan analisis data eksploratif, pembersihan data, visualisasi statistik, dan pemodelan prediktif menggunakan Python untuk menghasilkan wawasan bisnis yang dapat ditindaklanjuti.',
        highlights: [
          'Mengumpulkan, membersihkan, dan memproses data belanja pelanggan menggunakan Python (Pandas & NumPy) untuk memastikan kualitas data yang tinggi sebelum pemodelan statistik.',
          'Melakukan Exploratory Data Analysis (EDA) untuk menemukan pola pembelian, distribusi demografis, preferensi produk, dan tren belanja musiman.',
          'Membuat visualisasi data yang intuitif menggunakan Matplotlib dan Seaborn untuk mengomunikasikan temuan analitis secara efektif kepada pemangku kepentingan.',
          'Menerapkan teknik pemodelan prediktif untuk mengevaluasi pola pembelian pelanggan dan mendukung pengambilan keputusan bisnis berbasis data.'
        ],
        tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Data Analytics', 'EDA', 'Pemodelan Prediktif']
      },
      en_content: {
        title: 'Customer Shopping Behavior Analysis Using Python',
        period: 'May 2025',
        organization: 'Institut Teknologi Nasional Bandung (ITENAS)',
        role: 'Data Analytics Project – Customer Purchasing Behavior Analysis',
        summary: 'An end-to-end data analytics workflow involving exploratory data analysis, data cleaning, statistical visualization, and predictive modeling using Python to derive actionable business insights.',
        highlights: [
          'Collected, cleaned, and preprocessed customer shopping datasets using Python (Pandas & NumPy) to ensure high data quality prior to statistical modeling.',
          'Performed Exploratory Data Analysis (EDA) to uncover purchasing patterns, demographic distributions, product preferences, and seasonal shopping trends.',
          'Created intuitive data visualizations using Matplotlib and Seaborn to communicate complex analytical findings effectively to stakeholders.',
          'Applied predictive modeling techniques to evaluate customer purchasing patterns and support data-driven business decision-making.'
        ],
        tags: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Data Analytics', 'EDA', 'Predictive Modeling']
      }
    }
  }
};

// Membuat PORTFOLIO_DATA tersedia secara global
if (typeof window !== 'undefined') {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
