window.PORTFOLIO_DATA = {
  profil: {
    brand: "Angga Aditia",
    nama: "Angga Aditia Permana",
    peran: "Full-Stack Web Developer & Software Engineer",
    status: "Terbuka untuk proyek baru & kerja remote",
    foto: "assets/img/profile.jpg",
    fotoAlt: "Foto Angga Aditia Permana",
    badgeFoto: "Software Engineer",
    bioSingkat:
      "Menangani perancangan sistem, manajemen proyek, sampai pengembangan web end-to-end.",
    ringkasanHero:
      "Saya mengerjakan pengembangan perangkat lunak dan aplikasi web secara menyeluruh, mulai dari analisis kebutuhan, perancangan sistem, manajemen proyek, hingga implementasi backend, database, dan frontend.",
    email: "anggaaditiapermana01@gmail.com",
    lokasi: "Indonesia (Remote / Hybrid)",
    sorotan: [
      { nilai: "Full-Stack", label: "Backend & Frontend" },
      { nilai: "System Design", label: "Perancangan & Arsitektur" },
      { nilai: "Project Mgmt", label: "Timeline & Delivery" }
    ],
    spesifikasi: [
      { label: "Fokus", nilai: "Perancangan Sistem, Web App, API & Manajemen Proyek" },
      { label: "Stack Utama", nilai: "React / Next.js, Node.js, Laravel, SQL" },
      { label: "Lokasi", nilai: "Indonesia" },
      { label: "Status", nilai: "Open for Work", aksen: true }
    ]
  },

  // Tautan profil eksternal (bisa tambah Instagram atau CV kapan saja)
  sosial: [
    {
      nama: "GitHub",
      handle: "github.com/anggaaditiapermana",
      url: "https://github.com/anggaaditiapermana"
    },
    {
      nama: "LinkedIn",
      handle: "linkedin.com/in/anggaaditiapermana",
      url: "https://www.linkedin.com/in/anggaaditiapermana/"
    }
  ],

  tentang: {
    paragraf: [
      "Halo, saya Angga Aditia Permana, seorang Full-Stack Web Developer dan Software Engineer. Saya terbiasa menangani proyek dari tahap awal: menerjemahkan kebutuhan bisnis menjadi rancangan sistem, menyusun alur data dan database, lalu membangunnya sampai siap dipakai.",
      "Selain menulis kode di sisi backend dan frontend, saya juga terbiasa mengatur jalannya proyek (project management), mulai dari pemecahan fitur, estimasi timeline, koordinasi dengan klien atau tim, sampai memastikan hasil akhir stabil dan mudah dirawat."
    ],
    fokusKerja: [
      {
        judul: "Perancangan Sistem & Arsitektur",
        deskripsi: "Analisis kebutuhan, perancangan alur bisnis, ERD/skema database, hingga struktur modul aplikasi."
      },
      {
        judul: "Project Management & Delivery",
        deskripsi: "Perencanaan scope fitur, pembagian milestone, manajemen timeline, dan koordinasi klien maupun tim."
      },
      {
        judul: "Aplikasi Web & Sistem Informasi",
        deskripsi: "Pengembangan sistem web custom seperti manajemen operasional, reservasi, e-commerce, dan portal multi-role."
      },
      {
        judul: "Backend & Integrasi API",
        deskripsi: "Pembuatan REST/GraphQL API yang aman, autentikasi, payment gateway, serta integrasi layanan eksternal."
      },
      {
        judul: "Dashboard Admin & Pelaporan",
        deskripsi: "Panel manajemen data interaktif, filter dinamis, grafik ringkasan, hingga export laporan Excel dan PDF."
      },
      {
        judul: "Optimasi & Deployment",
        deskripsi: "Perbaikan bug, refactor kode lama, optimasi kueri database, hingga setup VPS Linux, Docker, dan SSL."
      }
    ]
  },

  keahlian: [
    {
      ikon: "frontend",
      kategori: "Frontend",
      daftar: [
        "React",
        "Next.js",
        "Vue.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Tailwind CSS",
        "Bootstrap",
        "HTML5 & CSS3"
      ]
    },
    {
      ikon: "backend",
      kategori: "Backend & API",
      daftar: [
        "Node.js",
        "Express.js",
        "NestJS",
        "PHP 8+",
        "Laravel",
        "CodeIgniter",
        "Python / FastAPI",
        "REST API",
        "GraphQL",
        "WebSocket"
      ]
    },
    {
      ikon: "database",
      kategori: "Database & Infrastruktur",
      daftar: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Redis",
        "SQLite",
        "Firebase / Supabase",
        "Docker",
        "Nginx",
        "Linux VPS"
      ]
    },
    {
      ikon: "tools",
      kategori: "Perancangan, Project Mgmt & Tools",
      daftar: [
        "System Design",
        "ERD & Flowchart",
        "SDLC / Agile",
        "Project Management",
        "Git",
        "Postman",
        "Testing & CI/CD",
        "Figma / Notion"
      ]
    }
  ],

  // Contoh sementara — nanti tinggal ganti dengan daftar proyek real milikmu
  proyek: [
    {
      id: "manajemen-inventaris",
      judul: "Aplikasi Manajemen Inventaris & Reservasi",
      kategori: "Full-Stack",
      jenis: "Web Application",
      tahun: "2026",
      sorotan: "Multi-role & Realtime Stock",
      gambar: "",
      ringkasan:
        "Sistem operasional berbasis web untuk mencatat stok barang, jadwal sewa, transaksi bertahap, dan laporan harian dengan pembagian hak akses pengguna.",
      stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
      urlDemo: "#",
      urlRepo: "#",
      detail: {
        tantangan:
          "Pencatatan stok dan pemesanan sebelumnya sering bentrok saat dipakai bersamaan dan susah dilacak kalau ada perubahan status.",
        solusi:
          "Menggunakan transaksi database dengan locking per baris, perhitungan total penuh di server, serta catatan riwayat aktivitas admin.",
        fiturUtama: [
          "Pengecekan ketersediaan stok otomatis agar tidak terjadi double-booking",
          "Pembagian hak akses admin, staf, dan pengelola laporan",
          "Export rekap transaksi dan ringkasan operasional",
          "Pengujian otomatis untuk alur pemesanan dan pembayaran"
        ]
      }
    },
    {
      id: "layanan-tagihan",
      judul: "Sistem Sinkronisasi Tagihan & Pembayaran",
      kategori: "Backend",
      jenis: "Backend Service",
      tahun: "2025",
      sorotan: "Webhook & Queue",
      gambar: "",
      ringkasan:
        "Layanan backend untuk memverifikasi status pembayaran otomatis, mengelola antrean notifikasi, dan menyamakan status tagihan tanpa pencatatan ganda.",
      stack: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker"],
      urlDemo: "#",
      urlRepo: "#",
      detail: {
        tantangan:
          "Notifikasi webhook dari penyedia pembayaran kadang masuk berulang kali atau terlambat sehingga berisiko tercatat dua kali.",
        solusi:
          "Menyusun endpoint webhook yang idempoten dengan pengecekan signature, antrean ulang memakai Redis, dan log pencatatan yang rapi.",
        fiturUtama: [
          "Verifikasi signature webhook untuk mencegah request palsu",
          "Pemrosesan background job terpisah supaya respon server tetap cepat",
          "Riwayat log transaksi untuk memudahkan pengecekan kendala"
        ]
      }
    },
    {
      id: "dashboard-kinerja",
      judul: "Dashboard Monitoring & Laporan Tim",
      kategori: "Frontend",
      jenis: "Admin Dashboard",
      tahun: "2025",
      sorotan: "Filter & Visualisasi Data",
      gambar: "",
      ringkasan:
        "Antarmuka dashboard untuk memantau target harian, menyaring data berdasarkan periode, dan melihat progres kerja tim tanpa perlu reload halaman.",
      stack: ["Vue.js", "TypeScript", "Tailwind CSS", "REST API"],
      urlDemo: "#",
      urlRepo: "#",
      detail: {
        tantangan:
          "Laporan sebelumnya tersebar di beberapa file spreadsheet terpisah sehingga makan waktu saat ingin melihat ringkasan harian.",
        solusi:
          "Menyatukan data ke dalam tabel dan grafik interaktif dengan filter rentang tanggal yang langsung tersimpan di URL.",
        fiturUtama: [
          "Filter periode dan kategori yang bisa langsung dibagikan lewat link",
          "Tampilan ringan dan tetap responsif di laptop spesifikasi standar",
          "Struktur komponen rapi sehingga mudah ditambah widget baru"
        ]
      }
    },
    {
      id: "portal-tiket",
      judul: "Portal Layanan & Tiket Pelanggan",
      kategori: "Full-Stack",
      jenis: "Customer Portal",
      tahun: "2024",
      sorotan: "Ticketing & SLA",
      gambar: "",
      ringkasan:
        "Web layanan pelanggan untuk membuat tiket kendala, melampirkan berkas pendukung, memantau progres penanganan, dan mengirim notifikasi otomatis.",
      stack: ["PHP", "Laravel", "MySQL", "JavaScript", "CSS3"],
      urlDemo: "#",
      urlRepo: "#",
      detail: {
        tantangan:
          "Laporan dari pelanggan sebelumnya masuk lewat banyak jalur terpisah sehingga sering ada kendala yang terlewat.",
        solusi:
          "Membuat satu portal terpusat dengan penomoran tiket otomatis, penyimpanan file lampiran privat, dan pengingat batas waktu penanganan.",
        fiturUtama: [
          "Pelacakan status tiket yang jelas untuk pelanggan maupun tim support",
          "Validasi jenis dan ukuran file lampiran di sisi server",
          "Pengingat otomatis untuk tiket yang mendekati batas waktu"
        ]
      }
    }
  ],

  pengalaman: [
    {
      periode: "2024 - Sekarang",
      tipe: "Freelance / Mandiri",
      peran: "Full-Stack Web Developer",
      organisasi: "Proyek Mandiri & Klien",
      poin: [
        "Mengerjakan aplikasi web end-to-end dengan stack yang menyesuaikan kebutuhan proyek, mulai dari React/Next.js, Vue, Node.js, hingga Laravel.",
        "Menyusun skema database (SQL & NoSQL), integrasi API, autentikasi, sampai tampilan responsif.",
        "Berkoordinasi langsung dengan pemilik usaha untuk mengubah proses kerja manual menjadi sistem web."
      ],
      stack: ["Next.js", "React", "Node.js", "Laravel", "PostgreSQL", "Tailwind CSS"]
    },
    {
      periode: "2022 - 2024",
      tipe: "Full-Time",
      peran: "Web Developer",
      organisasi: "Tim Pengembangan Web",
      poin: [
        "Mengembangkan antarmuka frontend interaktif serta integrasi REST API untuk portal internal dan layanan pelanggan.",
        "Merapikan struktur kode lama dan menstandarkan komponen UI supaya pengembangan fitur baru lebih cepat.",
        "Menangani deployment rutin, pemeliharaan server Linux, dan perbaikan bug harian."
      ],
      stack: ["TypeScript", "Vue.js", "Express.js", "PHP", "MySQL", "Docker"]
    },
    {
      periode: "2021 - 2022",
      tipe: "Proyek",
      peran: "Junior Web Developer",
      organisasi: "Pengembangan Website & Sistem Informasi",
      poin: [
        "Membangun website profil usaha, sistem informasi berbasis web, serta pengelolaan konten dan formulir.",
        "Mendalami desain database relasional, keamanan dasar web, dan kolaborasi kode menggunakan Git."
      ],
      stack: ["HTML5", "CSS3", "JavaScript", "PHP", "Bootstrap", "SQL"]
    }
  ],

  // Contoh sementara — nanti tinggal ganti dengan sertifikasi asli milikmu
  // Kalau punya foto/gambar sertifikat, simpan di assets/img/certs/ lalu isi path-nya di field "gambar"
  sertifikasi: [
    {
      judul: "Full-Stack Web Development",
      penerbit: "Lembaga Pelatihan / Bootcamp",
      tahun: "2025",
      kategori: "Web Development",
      kredensialId: "",
      gambar: "",
      urlKredensial: "#",
      ringkasan:
        "Mencakup perancangan database, pengembangan backend API, autentikasi, serta pembuatan antarmuka frontend responsif."
    },
    {
      judul: "Software Engineering & System Design",
      penerbit: "Sertifikasi Kompetensi",
      tahun: "2024",
      kategori: "Software Engineering",
      kredensialId: "",
      gambar: "",
      urlKredensial: "#",
      ringkasan:
        "Analisis kebutuhan sistem, pemodelan ERD dan alur bisnis, pola arsitektur aplikasi, serta praktik pengujian kode."
    },
    {
      judul: "Project Management Dasar & Agile",
      penerbit: "Pelatihan Profesional",
      tahun: "2024",
      kategori: "Project Management",
      kredensialId: "",
      gambar: "",
      urlKredensial: "#",
      ringkasan:
        "Perencanaan scope proyek, penyusunan milestone dan timeline, manajemen risiko, serta kolaborasi tim berbasis Agile."
    }
  ],

  kontak: {
    deskripsi:
      "Silakan hubungi lewat email atau langsung kirim pesan lewat form di sebelah. Biasanya saya balas di hari yang sama."
  }
};
