// ╔══════════════════════════════════════════════════════════════╗
// ║           PROJECTS DATA  —  projects-data.js                ║
// ║  FILE INI ADALAH SATU-SATUNYA TEMPAT UNTUK EDIT PROYEK      ║
// ╠══════════════════════════════════════════════════════════════╣
// ║  CARA MENGELOLA GAMBAR:                                      ║
// ║  1. Taruh semua file gambar ke folder  assets/               ║
// ║                                                              ║
// ║  2. GAMBAR SAMPUL (muncul di kartu grid):                    ║
// ║     → Ubah nilai  cover: "assets/nama-file.jpg"             ║
// ║                                                              ║
// ║  3. GAMBAR DETAIL (muncul di galeri modal):                  ║
// ║     → Tambah / hapus objek di array  images: [ ... ]        ║
// ║       Format: { src: "assets/nama.jpg", alt: "Keterangan" } ║
// ║       Idealnya 3–4 foto, maksimal 6 foto                     ║
// ║                                                              ║
// ║  4. MENAMBAH PROYEK BARU:                                    ║
// ║     → Salin blok template di bagian bawah file ini          ║
// ║     → Ubah key (contoh: proyek7) dan isi semua field        ║
// ║     → Proyek otomatis muncul di halaman tanpa edit HTML!    ║
// ╚══════════════════════════════════════════════════════════════╝

const PROJECT_DATA = {

  // ┌──────────────────────────────────────────────────────────┐
  // │  PROYEK 1 — Sistem Portfolio Sederhana                   │
  // └──────────────────────────────────────────────────────────┘
  portfolio: {
    // ── Filter kategori: "web" | "network" | "ui"
    cat      : "web",

    // ── Kartu Grid ─────────────────────────────────────────────
    // Foto yang tampil di kartu proyek (halaman utama)
    cover    : "assets/logo portofolio.jpg",

    // Teks singkat di bawah judul kartu (maks ~100 karakter)
    shortDesc: "Halaman portofolio statis responsif dengan filter proyek dinamis, dark mode, dan animasi modern.",

    // ── Info Modal ─────────────────────────────────────────────
    title    : "Sistem Portfolio Sederhana",
    badge    : "Web",
    category : "Web Development",
    tech     : "HTML, CSS, JavaScript",
    year     : "2024",
    descTitle: "Tentang Proyek",
    desc     : "Sebuah halaman portofolio statis yang responsif, dibangun dengan HTML, CSS, dan JavaScript murni tanpa framework eksternal. Menampilkan filter proyek yang dinamis menggunakan kategori, animasi scroll berbasis IntersectionObserver, serta dark/light mode yang tersimpan di localStorage.",
    features : [
      "✅ Responsive Design",
      "✅ Dark / Light Mode",
      "✅ Filter Proyek Dinamis",
      "✅ Animasi Scroll",
      "✅ Aksesibilitas (ARIA)",
      "✅ Performa Dioptimalkan",
    ],

    // ── Foto Galeri Modal ───────────────────────────────────────
    // Foto 1 wajib ada. Tambah hingga 6 foto.
    // Hapus tanda // untuk mengaktifkan slot yang sudah ada.
    images: [
      { src: "assets/logo portofolio.jpg",        alt: "Cover — Sistem Portfolio Sederhana"  },
      { src: "assets/MOCKUP MUHAMMAD NAUFAL.png", alt: "Tampilan UI Halaman Proyek"          },
      { src: "assets/Figma.jpg",                  alt: "Elemen Desain yang Digunakan"        },
      // { src: "assets/portfolio-mobile.jpg",    alt: "Tampilan Mobile Responsive"          },
      // { src: "assets/portfolio-darkmode.jpg",  alt: "Dark Mode Portfolio"                 },
      // { src: "assets/portfolio-animasi.jpg",   alt: "Animasi Scroll On-screen"            },
    ],
  },


  // ┌──────────────────────────────────────────────────────────┐
  // │  PROYEK 2 — Jaringan FTTH                                │
  // └──────────────────────────────────────────────────────────┘
  ftth: {
    cat      : "network",

    // ── Kartu Grid
    cover    : "assets/ftth.jpg",
    shortDesc: "Perancangan jaringan fiber optic FTTH agar rumah tangga dapat menikmati internet berkecepatan tinggi.",

    // ── Info Modal
    title    : "Perancangan Jaringan FTTH",
    badge    : "Network",
    category : "Network Engineering",
    tech     : "Fiber Optic, GPON, Topologi Jaringan",
    year     : "2024",
    descTitle: "Tentang Proyek",
    desc     : "Proyek perancangan jaringan internet menggunakan teknologi FTTH (Fiber To The Home) berbasis fiber optic. Dirancang agar rumah tangga dapat menikmati koneksi internet berkecepatan tinggi dengan latensi rendah. Mencakup topologi jaringan, perencanaan kabel ODP, ONU, dan distribusi sinyal.",
    features : [
      "✅ Topologi GPON",
      "✅ Perencanaan ODP & ONU",
      "✅ Distribusi Sinyal Fiber",
      "✅ Dokumentasi Teknis",
      "✅ Analisis Kebutuhan Bandwidth",
    ],

    // ── Foto Galeri Modal
    images: [
      { src: "assets/ftth.jpg",               alt: "Topologi Jaringan FTTH Keseluruhan" },
      // { src: "assets/ftth-odp.jpg",         alt: "Detail Perangkat ODP"              },
      // { src: "assets/ftth-kabel.jpg",       alt: "Instalasi Kabel Fiber Optik"       },
      // { src: "assets/ftth-onu.jpg",         alt: "Perangkat ONU di Rumah"            },
      // { src: "assets/ftth-splitter.jpg",    alt: "Splitter Jaringan"                 },
      // { src: "assets/ftth-diagram.jpg",     alt: "Diagram Alir Sinyal"               },
    ],
  },


  // ┌──────────────────────────────────────────────────────────┐
  // │  PROYEK 3 — Rancangan Mockup & UI Design                 │
  // └──────────────────────────────────────────────────────────┘
  mockup: {
    cat      : "ui",

    // ── Kartu Grid
    cover    : "assets/MOCKUP MUHAMMAD NAUFAL.png",
    shortDesc: "Perancangan mockup dan UI aplikasi rekomendasi coffeshop terdekat dengan rating tertinggi.",

    // ── Info Modal
    title    : "Rancangan Mockup & UI Design",
    badge    : "UI/UX",
    category : "UI/UX Design",
    tech     : "Figma, Adobe Photoshop",
    year     : "2024",
    descTitle: "Tentang Proyek",
    desc     : "Perancangan mockup dan antarmuka pengguna (UI) untuk sebuah aplikasi rekomendasi coffeshop. Aplikasi ini dirancang untuk membantu pengguna menemukan coffeshop terdekat berdasarkan rating tertinggi. Desain mencakup tampilan onboarding, halaman utama, detail coffeshop, dan fitur pencarian.",
    features : [
      "✅ Hi-Fi Mockup",
      "✅ Design System",
      "✅ Prototype Interaktif",
      "✅ User Flow",
      "✅ Komponen Reusable",
      "✅ Responsive Layout",
    ],

    // ── Foto Galeri Modal
    images: [
      { src: "assets/MOCKUP MUHAMMAD NAUFAL.png", alt: "Mockup Lengkap — Coffeshop App"  },
      { src: "assets/Storyboard.png",             alt: "User Flow & Storyboard"           },
      { src: "assets/Figma.jpg",                  alt: "Komponen UI di Figma"             },
      // { src: "assets/mockup-onboarding.jpg",   alt: "Layar Onboarding"                },
      // { src: "assets/mockup-home.jpg",         alt: "Halaman Utama Aplikasi"           },
      // { src: "assets/mockup-detail.jpg",       alt: "Detail Coffeshop"                },
    ],
  },


  // ┌──────────────────────────────────────────────────────────┐
  // │  PROYEK 4 — Rancangan StoryBoard Coffeshop               │
  // └──────────────────────────────────────────────────────────┘
  storyboard: {
    cat      : "ui",

    // ── Kartu Grid
    cover    : "assets/Storyboard.png",
    shortDesc: "Perancangan storyboard alur cerita pengguna aplikasi rekomendasi coffeshop.",

    // ── Info Modal
    title    : "Rancangan StoryBoard Coffeshop",
    badge    : "UI/UX",
    category : "UI/UX Design",
    tech     : "Figma, Storyboard Design",
    year     : "2024",
    descTitle: "Tentang Proyek",
    desc     : "Perancangan storyboard untuk aplikasi rekomendasi coffeshop yang menggambarkan alur cerita pengguna (user journey) dari awal membuka aplikasi hingga menemukan coffeshop yang diinginkan. Storyboard ini menjadi landasan visualisasi sebelum masuk ke tahap desain antarmuka.",
    features : [
      "✅ User Journey Mapping",
      "✅ Alur Cerita Visual",
      "✅ Skenario Pengguna",
      "✅ Wireframe Awal",
      "✅ Dokumentasi UX",
    ],

    // ── Foto Galeri Modal
    images: [
      { src: "assets/Storyboard.png",             alt: "Storyboard Keseluruhan"           },
      { src: "assets/MOCKUP MUHAMMAD NAUFAL.png", alt: "Hasil UI dari Storyboard"         },
      { src: "assets/Figma.jpg",                  alt: "Proses Desain di Figma"           },
      // { src: "assets/storyboard-panel1.jpg",   alt: "Panel 1 — Buka Aplikasi"         },
      // { src: "assets/storyboard-panel2.jpg",   alt: "Panel 2 — Cari Coffeshop"        },
      // { src: "assets/storyboard-panel3.jpg",   alt: "Panel 3 — Pilih & Navigasi"      },
    ],
  },


  // ┌──────────────────────────────────────────────────────────┐
  // │  PROYEK 5 — Sistem Transportasi Online                   │
  // └──────────────────────────────────────────────────────────┘
  transportasi: {
    cat      : "web",

    // ── Kartu Grid
    cover    : "assets/Struktur opp.jpg",
    shortDesc: "Sistem transportasi online berbasis OOP Python dengan kalkulasi tarif otomatis dan UI web.",

    // ── Info Modal
    title    : "Sistem Transportasi Online",
    badge    : "Web",
    category : "Web Development",
    tech     : "Python (OOP), HTML, CSS, JavaScript",
    year     : "2024",
    descTitle: "Tentang Proyek",
    desc     : "Implementasi sistem transportasi online menggunakan konsep Object-Oriented Programming (OOP) pada Python sebagai backend. Sistem mampu menghitung tarif secara otomatis berdasarkan jenis kendaraan dan jarak tempuh. Tampilan antarmuka dibangun menggunakan HTML, CSS, dan JavaScript.",
    features : [
      "✅ OOP Python Backend",
      "✅ Kalkulasi Tarif Otomatis",
      "✅ Pilihan Jenis Kendaraan",
      "✅ Antarmuka Web Responsif",
      "✅ Validasi Input",
    ],

    // ── Foto Galeri Modal
    images: [
      { src: "assets/Struktur opp.jpg",           alt: "Diagram Struktur OOP Sistem"      },
      // { src: "assets/transportasi-ui.jpg",     alt: "Tampilan Antarmuka Pengguna"      },
      // { src: "assets/transportasi-hitung.jpg", alt: "Fitur Kalkulasi Tarif Otomatis"   },
      // { src: "assets/transportasi-motor.jpg",  alt: "Pilihan Kendaraan Motor"          },
      // { src: "assets/transportasi-mobil.jpg",  alt: "Pilihan Kendaraan Mobil"          },
      // { src: "assets/transportasi-result.jpg", alt: "Hasil Kalkulasi Tarif"            },
    ],
  },


  // ┌──────────────────────────────────────────────────────────┐
  // │  PROYEK 6 — Poster Sepatu Nike Airforce                  │
  // └──────────────────────────────────────────────────────────┘
  nike: {
    cat      : "ui",

    // ── Kartu Grid
    cover    : "assets/Figma.jpg",
    shortDesc: "Rancangan poster promosi sepatu Nike Air Force Limited Edition yang dibuat dengan Figma.",

    // ── Info Modal
    title    : "Poster Sepatu Nike Airforce",
    badge    : "Design",
    category : "Graphic Design",
    tech     : "Figma, Adobe Photoshop",
    year     : "2024",
    descTitle: "Tentang Proyek",
    desc     : "Rancangan poster promosi produk sepatu Nike Air Force edisi terbatas (Limited Edition). Poster dirancang menggunakan Figma dengan memperhatikan komposisi visual, hierarki tipografi, dan estetika merek Nike. Menggunakan warna gelap dengan aksen elegan untuk menonjolkan kesan premium.",
    features : [
      "✅ Visual Composition",
      "✅ Typography Hierarchy",
      "✅ Brand Identity",
      "✅ Color Theory",
      "✅ Export Multi-resolusi",
    ],

    // ── Foto Galeri Modal
    images: [
      { src: "assets/Figma.jpg",               alt: "Poster Nike Airforce Limited Edition" },
      // { src: "assets/nike-closeup.jpg",      alt: "Detail Sepatu Nike Airforce"         },
      // { src: "assets/nike-proses.jpg",       alt: "Proses Desain di Figma"              },
      // { src: "assets/nike-warna.jpg",        alt: "Varian Warna Poster"                 },
      // { src: "assets/nike-typography.jpg",   alt: "Detail Tipografi Poster"             },
      // { src: "assets/nike-final.jpg",        alt: "Hasil Final Poster"                  },
    ],
  },


  // ╔══════════════════════════════════════════════════════════╗
  // ║  TEMPLATE — Salin blok ini untuk menambah proyek baru   ║
  // ╚══════════════════════════════════════════════════════════╝
  //
  // proyek_baru: {
  //   cat      : "web",              // "web" | "network" | "ui"
  //
  //   // ── Kartu Grid
  //   cover    : "assets/sampul.jpg",
  //   shortDesc: "Deskripsi singkat maks ~100 karakter.",
  //
  //   // ── Info Modal
  //   title    : "Nama Proyek",
  //   badge    : "Web",              // Web | Network | UI/UX | Design
  //   category : "Kategori",
  //   tech     : "Teknologi yang digunakan",
  //   year     : "2025",
  //   descTitle: "Tentang Proyek",
  //   desc     : "Deskripsi panjang proyek...",
  //   features : [
  //     "✅ Fitur Pertama",
  //     "✅ Fitur Kedua",
  //   ],
  //
  //   // ── Foto Galeri Modal (min 1, maks 6)
  //   images: [
  //     { src: "assets/foto-1.jpg",  alt: "Deskripsi Foto 1" },  // ← wajib
  //     { src: "assets/foto-2.jpg",  alt: "Deskripsi Foto 2" },
  //     { src: "assets/foto-3.jpg",  alt: "Deskripsi Foto 3" },
  //     // { src: "assets/foto-4.jpg", alt: "Deskripsi Foto 4" },
  //   ],
  // },

}; // ← Jangan hapus baris ini
