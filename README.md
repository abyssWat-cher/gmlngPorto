# Website Portofolio Surya Gumilang Saputra

Selamat datang di kode sumber untuk **Website Portofolio Surya Gumilang Saputra**. Proyek ini dibangun menggunakan **HTML5 murni, CSS3, dan Vanilla JavaScript** dengan arsitektur kode bersih (clean code) dan pemisahan fungsi secara modular.

---

## 📁 Struktur Direktori & Arsitektur Kode

```
d:\CodeProj\porto\
│
├── index.html                 <-- Struktur HTML utama dengan pembatas bagian & komentar panduan
├── README.md                  <-- Panduan pengembang & pemeliharaan kode (Anda ada di sini)
├── styles.css                 <-- Stylesheet utama yang mengimpor semua modul css/
├── script.js                  <-- Inisiator utama JS yang menginisialisasi semua modul fungsional
│
├── css/                       <-- STYLESHEET MODULAR (Dipisah berdasarkan fungsi)
│   ├── variables.css          <-- Token Desain: Warna tema Terang/Gelap, font, bayangan, radius
│   ├── base.css               <-- Reset CSS, batas kontainer, standar tipografi
│   ├── components.css         <-- Elemen UI Reusable (Tombol, Badge, Kartu, Modal, Form, Toast)
│   └── sections.css           <-- Tata letak bagian spesifik (Header, Hero, Tentang, Kontak, Footer)
│
└── js/                        <-- JAVASCRIPT MODULAR (Dipisah berdasarkan fungsi)
    ├── data.js                <-- PENYIMPANAN KONTEN UTAMA (Ubah detail proyek & teks modal di sini!)
    ├── theme.js               <-- Logika pengubah tema Gelap / Terang & penyimpanan localStorage
    ├── navigation.js          <-- Menu drawer mobile & sorotan link aktif saat digulir
    ├── skills-filter.js       <-- Filter kategori keahlian & pergantian tab pengalaman
    ├── project-modal.js       <-- Pengelola jendela pop-up detail proyek
    └── contact-utils.js       <-- Salin email/telepon ke papan klip & penanganan formulir kontak
```

---

## 💡 Panduan Pemeliharaan (Untuk Pengembang Pemula)

### 1. Cara Mengubah Detail Proyek atau Menambah Proyek Baru
Anda **TIDAK PERLU mengubah logika DOM HTML/JS** untuk memperbarui isi modal proyek!
1. Buka file `js/data.js`.
2. Temukan objek `projects`.
3. Ubah judul (title), periode, peran (role), ringkasan (summary), pencapaian (highlights), atau tag.
4. Untuk menambah proyek baru, salin salah satu blok proyek di `js/data.js` lalu tambahkan kartu proyek yang cocok di `index.html` dengan atribut `data-project="id-proyek-baru"`.

### 2. Cara Mengubah Warna Tema (Biru Langit, Tema Terang/Gelap)
1. Buka file `css/variables.css`.
2. Pada bagian `:root` (Tema Terang) atau `[data-theme="dark"]` (Tema Gelap), ubah kode warna:
   - `--sky-primary`: Warna aksen utama (Bawaan: `#0284c7` di Tema Terang, `#38bdf8` di Tema Gelap).
   - `--bg-body`: Warna latar belakang halaman.
   - `--text-heading`: Warna teks judul.

### 3. Cara Mengubah Kategori atau Kartu Keahlian
1. Buka `index.html` lalu menuju ke bagian `<!-- ==================== BAGIAN KEAHLIAN & TEKNOLOGI ==================== -->`.
2. Untuk menambah kartu keahlian baru, salin elemen `<div class="skill-card" data-category="nama-kategori">`.
3. Kategori yang cocok adalah: `ie` (Teknik Industri), `data` (Data & Teknis), `hr` (Industrial HR), `tools` (Software & Tools).

---

## 🚀 Cara Menjalankan Situs Web Secara Lokal

Karena situs ini menggunakan standar HTML, CSS, dan Vanilla JS murni:
1. Klik dua kali pada file [index.html](file:///d:/CodeProj/porto/index.html) untuk membukanya secara langsung di Google Chrome, Microsoft Edge, Mozilla Firefox, atau Apple Safari!
2. Tidak memerlukan Node.js, npm, atau alat build tambahan apa pun!

---

## ✨ Fitur Utama
- 🌗 **Tema Terang & Gelap**: Pengubah tema persisten dengan deteksi preferensi OS otomatis.
- 🎨 **Kombinasi Font Inter & Poppins**: Tipografi modern dan nyaman dibaca.
- 🎨 **Palet Warna Hitam, Putih, & Biru Langit**: Kontras bersih tanpa efek neon berlebihan.
- 🏷️ **Filter Kategori Keahlian**: Kategori terstruktur untuk Teknik Industri, Data Analytics, HR, dan Tools.
- 🪟 **Pop-up Detail Proyek Interaktif**: Detail proyek dimuat secara dinamis dari `js/data.js`.
- 📋 **Salin Teks Sekali Klik**: Fitur salin email & nomor telepon ke papan klip dengan notifikasi toast.
