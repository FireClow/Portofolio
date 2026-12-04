import { featuredNotes, featuredProject, projects, type Localized, type Project } from "@/lib/content";

function copy(en: string, id: string): Localized {
  return { en, id };
}

export type DetailLines = {
  en: readonly string[];
  id: readonly string[];
};

export type ProjectDetailCopy = {
  about: DetailLines;
  role: Localized;
  team?: Localized;
  contribution?: Localized;
  workedOn?: DetailLines;
  implemented?: DetailLines;
  planned?: DetailLines;
  stack?: readonly string[];
  status: Localized;
  statusNote: Localized;
};

export const projectPageCopy = {
  back: copy("Back to Projects", "Kembali ke Project"),
  about: copy("About the Project", "Tentang Project"),
  role: copy("My Role", "Peran Saya"),
  team: copy("Project team", "Tim project"),
  contribution: copy("My contribution", "Kontribusi saya"),
  stack: copy("Tech Stack", "Teknologi"),
  workedOn: copy("What I Worked On", "Yang Saya Kerjakan"),
  implemented: copy("Implemented", "Sudah dikerjakan"),
  planned: copy("Planned / Specified", "Direncanakan / Dispesifikasikan"),
  status: copy("Project Status", "Status Project"),
  view: copy("View project", "Lihat project"),
  problem: copy("The Problem", "Masalah"),
  solution: copy("The Solution", "Solusi"),
  features: copy("Core Features", "Fitur Inti"),
  architecture: copy("Technical Architecture", "Arsitektur Teknis"),
  challenges: copy("Engineering Challenges", "Tantangan Engineering"),
  testing: copy("Testing and Quality", "Pengujian dan Kualitas"),
  stackMissing: copy(
    "Technology details to be documented.",
    "Detail teknologi belum didokumentasikan.",
  ),
  contributionMissing: copy(
    "Contribution details to be documented.",
    "Detail kontribusi belum didokumentasikan.",
  ),
} as const;

const completed = copy("Completed", "Selesai");
const contribution = copy("Contribution", "Kontribusi");
const inProgress = copy("In Progress", "Dalam pengerjaan");

const details: Record<string, ProjectDetailCopy> = {
  "sharp-point-bali": {
    about: {
      en: [
        "Sharp Point Bali is a blinds and interior solutions company. The public website uses Next.js and Sanity, with a responsive layout and a content system the team can update directly.",
        "The public website is separate from internal tools that were part of the freelance engagement. This page does not describe those internal tools.",
      ],
      id: [
        "Sharp Point Bali adalah perusahaan blinds dan solusi interior. Website publik memakai Next.js dan Sanity, dengan tata letak responsif dan sistem konten yang bisa diperbarui langsung oleh tim.",
        "Website publik terpisah dari alat internal yang termasuk dalam kerja freelance. Halaman ini tidak menjelaskan alat internal tersebut.",
      ],
    },
    role: copy(
      "I contributed as a Website Developer Intern (Jul 2025 – Sep 2025) and later as a Freelance Web Developer (Jul 2026 – Sep 2026). The internship was a contribution to website development. The freelance engagement included the company website and internal tools.",
      "Saya berkontribusi sebagai Intern Pengembang Website (Jul 2025 – Sep 2025) dan kemudian sebagai Web Developer Freelance (Jul 2026 – Sep 2026). Magang berupa kontribusi pada pengembangan website. Kerja freelance mencakup website perusahaan dan alat internal.",
    ),
    workedOn: {
      en: featuredNotes.map((note) => note.en),
      id: featuredNotes.map((note) => note.id),
    },
    status: completed,
    statusNote: copy(
      "The public website is live. Website work spans the Jul 2025 – Sep 2025 internship and the Jul 2026 – Sep 2026 freelance engagement.",
      "Website publik sudah tayang. Pekerjaan website mencakup magang Jul 2025 – Sep 2025 dan kerja freelance Jul 2026 – Sep 2026.",
    ),
  },
  indobert: {
    about: {
      en: [
        "This is a university NLP coursework project. It classifies Indonesian social media comments for sentiment (negative, neutral, positive) and toxicity (non-toxic, toxic) with one multitask IndoBERT model.",
        "A shared IndoBERT encoder feeds two prediction heads. The repository includes dataset preparation, training, and evaluation scripts, plus a Streamlit app for entering text and reading the classification. No performance metrics are stated here.",
      ],
      id: [
        "Ini adalah proyek tugas kuliah NLP. Proyek ini mengklasifikasikan komentar media sosial berbahasa Indonesia untuk sentimen (negatif, netral, positif) dan toksisitas (tidak toksik, toksik) dengan satu model IndoBERT multitask.",
        "Encoder IndoBERT yang sama terhubung ke dua prediction head. Repositori berisi skrip persiapan dataset, training, dan evaluasi, plus aplikasi Streamlit untuk memasukkan teks dan membaca hasil klasifikasi. Metrik performa tidak dicantumkan di sini.",
      ],
    },
    role: copy(
      "I developed this coursework project in the public GitHub repository: the multitask model, the data preparation flow, and the Streamlit inference app.",
      "Saya mengembangkan proyek tugas kuliah ini di repositori GitHub publik: model multitask, alur persiapan data, dan aplikasi inferensi Streamlit.",
    ),
    workedOn: {
      en: [
        "Sentiment classification into negative, neutral, and positive",
        "Toxicity classification into non-toxic and toxic",
        "Shared IndoBERT encoder with two task heads",
        "Dataset preparation, training, and evaluation scripts",
        "Streamlit app for text input and classification output",
      ],
      id: [
        "Klasifikasi sentimen menjadi negatif, netral, dan positif",
        "Klasifikasi toksisitas menjadi tidak toksik dan toksik",
        "Encoder IndoBERT bersama dengan dua task head",
        "Skrip persiapan dataset, training, dan evaluasi",
        "Aplikasi Streamlit untuk input teks dan hasil klasifikasi",
      ],
    },
    status: completed,
    statusNote: copy(
      "University coursework project in the GitHub repository. No accuracy or other performance numbers are published on this page.",
      "Proyek tugas kuliah di repositori GitHub. Angka akurasi atau performa lain tidak dipublikasikan di halaman ini.",
    ),
  },
  "smart-fridge-ai": {
    about: {
      en: [
        "Smart Fridge AI is a computer vision project for food inventory. It uses YOLOv8 object detection, with OpenCV and Python, to recognize items inside a refrigerator.",
        "The aim is real-time recognition. Model performance metrics are not published here.",
      ],
      id: [
        "Smart Fridge AI adalah proyek computer vision untuk inventaris makanan. Proyek ini memakai deteksi objek YOLOv8, bersama OpenCV dan Python, untuk mengenali barang di dalam kulkas.",
        "Arahnya adalah pengenalan secara waktu nyata. Metrik performa model tidak dipublikasikan di sini.",
      ],
    },
    role: copy(
      "I built this computer vision project in the public GitHub repository, using YOLOv8, OpenCV, and Python for refrigerator item detection.",
      "Saya membangun proyek computer vision ini di repositori GitHub publik, memakai YOLOv8, OpenCV, dan Python untuk deteksi barang di dalam kulkas.",
    ),
    workedOn: {
      en: [
        "Object detection aimed at items inside a refrigerator",
        "YOLOv8 with OpenCV and Python",
        "A food-inventory direction, aimed at real-time recognition",
      ],
      id: [
        "Deteksi objek yang diarahkan pada barang di dalam kulkas",
        "YOLOv8 bersama OpenCV dan Python",
        "Arah inventaris makanan, dengan target pengenalan waktu nyata",
      ],
    },
    status: completed,
    statusNote: copy(
      "Published in the GitHub repository. No model performance metrics are listed.",
      "Dipublikasikan di repositori GitHub. Metrik performa model tidak dicantumkan.",
    ),
  },
  suruahai: {
    about: {
      en: [
        "SuruAhai is a home-services marketplace. Customers can find providers, negotiate in chat, and follow an order through to payment.",
        "It is a five-person university team project. The public repository lists the team and does not assign individual modules.",
      ],
      id: [
        "SuruAhai adalah marketplace jasa rumah. Pelanggan dapat mencari penyedia, bernegosiasi lewat chat, dan mengikuti pesanan sampai pembayaran.",
        "Ini adalah proyek tim kampus beranggotakan lima orang. Repositori publik mencantumkan tim dan tidak membagi modul per orang.",
      ],
    },
    role: copy(
      "I am a member of the project team. The repository does not document which parts I implemented.",
      "Saya adalah anggota tim proyek. Repositori tidak mendokumentasikan bagian mana yang saya kerjakan.",
    ),
    team: copy(
      "Brandon Alexander, Giovan Prilsky Wongso, Kenji Lawrence, Nicholas Driyadis Tjoe, and Yoel Abraham Uktolseja.",
      "Brandon Alexander, Giovan Prilsky Wongso, Kenji Lawrence, Nicholas Driyadis Tjoe, dan Yoel Abraham Uktolseja.",
    ),
    contribution: projectPageCopy.contributionMissing,
    status: contribution,
    statusNote: copy(
      "Team project with a live site and a public repository. Individual contribution details are not documented.",
      "Proyek tim dengan situs yang tayang dan repositori publik. Detail kontribusi per orang tidak didokumentasikan.",
    ),
  },
  temantechno: {
    about: {
      en: [
        "TemanTechno is a personal marketing site for smart-living products. I created it independently.",
        "It is a static catalog of four products, with product detail pages and WhatsApp contact. There is no checkout. It is not an e-commerce platform.",
      ],
      id: [
        "TemanTechno adalah situs pemasaran pribadi untuk produk smart-living. Saya membuatnya secara mandiri.",
        "Ini adalah katalog statis berisi empat produk, dengan halaman detail produk dan kontak WhatsApp. Tidak ada checkout. Ini bukan platform e-commerce.",
      ],
    },
    role: copy(
      "Personal project. I created it independently.",
      "Proyek pribadi. Saya membuatnya secara mandiri.",
    ),
    workedOn: {
      en: [
        "Static catalog of four products",
        "Product detail pages",
        "WhatsApp contact",
        "No checkout",
      ],
      id: [
        "Katalog statis berisi empat produk",
        "Halaman detail produk",
        "Kontak WhatsApp",
        "Tidak ada checkout",
      ],
    },
    status: completed,
    statusNote: copy(
      "The catalog is in the GitHub repository. No public live URL is listed.",
      "Katalog ada di repositori GitHub. Tidak ada URL situs publik yang dicantumkan.",
    ),
  },
  kasira: {
    about: {
      en: [
        "Kasira is a business management platform for daily operations: sales, checkout, inventory, purchases, expenses, financial reporting, and payment settings.",
        "The source repository is private.",
      ],
      id: [
        "Kasira adalah platform manajemen bisnis untuk operasi harian: penjualan, checkout, stok, pembelian, pengeluaran, laporan keuangan, dan pengaturan pembayaran.",
        "Repositori sumbernya privat.",
      ],
    },
    role: copy(
      "I am developing Kasira. It began as a Venture Creation project. The current work includes the Next.js application, Supabase authentication, PostgreSQL operations for sales and stock, Row Level Security, and private file access.",
      "Saya mengembangkan Kasira. Proyek ini berawal dari Venture Creation. Pekerjaan saat ini mencakup aplikasi Next.js, autentikasi Supabase, operasi PostgreSQL untuk penjualan dan stok, Row Level Security, dan akses berkas privat.",
    ),
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vitest"],
    implemented: {
      en: [
        "Sales management",
        "Checkout management",
        "Inventory management",
        "Purchase management",
        "Expense management",
        "Financial reporting",
        "Payment settings",
      ],
      id: [
        "Manajemen penjualan",
        "Manajemen checkout",
        "Manajemen stok",
        "Manajemen pembelian",
        "Manajemen pengeluaran",
        "Laporan keuangan",
        "Pengaturan pembayaran",
      ],
    },
    status: inProgress,
    statusNote: copy(
      "Actively in development. The source repository is private.",
      "Masih dikembangkan secara aktif. Repositori sumbernya privat.",
    ),
  },
  gammacube: {
    about: {
      en: [
        "GammaCube Network is a Minecraft community. During a freelance engagement from 7 Apr 2026 to 25 Apr 2026, I built the website from scratch.",
        "That work included player-count functionality and a JSON-driven wiki, along with authentication and Discord and Minecraft integration. The current website has since changed. Some functionality from the original implementation remains in use. This page does not claim the current site's appearance.",
      ],
      id: [
        "GammaCube Network adalah komunitas Minecraft. Selama kerja freelance dari 7 Apr 2026 sampai 25 Apr 2026, saya membangun websitenya dari awal.",
        "Pekerjaan itu mencakup fungsi jumlah pemain dan wiki berbasis JSON, beserta autentikasi serta integrasi Discord dan Minecraft. Website yang tayang sekarang sudah berubah. Sebagian fungsionalitas dari implementasi awal masih dipakai. Halaman ini tidak mengklaim tampilan situs yang sekarang.",
      ],
    },
    role: copy(
      "Freelance Web Developer for that engagement. I built the original website from scratch. I did not build the current site's present appearance.",
      "Web Developer Freelance untuk engagement tersebut. Saya membangun website awal dari nol. Saya tidak membangun tampilan situs yang sekarang.",
    ),
    workedOn: {
      en: [
        "Website built from scratch during the engagement",
        "Player count (real-time player statistics)",
        "JSON-driven wiki",
        "Authentication, Discord integration, and Minecraft integration",
      ],
      id: [
        "Website yang dibangun dari awal selama engagement",
        "Jumlah pemain (statistik pemain secara waktu nyata)",
        "Wiki berbasis JSON",
        "Autentikasi, integrasi Discord, dan integrasi Minecraft",
      ],
    },
    stack: ["React"],
    status: contribution,
    statusNote: copy(
      "The engagement ran 7 Apr 2026 – 25 Apr 2026. The current website has since changed, and some original functionality remains in use.",
      "Engagement berlangsung 7 Apr 2026 – 25 Apr 2026. Website yang sekarang sudah berubah, dan sebagian fungsionalitas awal masih dipakai.",
    ),
  },
};

export const kasiraMeta = {
  title: "Kasira — Business Management Platform | Kenji Lawrence",
  description:
    "In-progress business management platform for sales, inventory, purchases, expenses, and financial records. Built with Next.js, Supabase, and PostgreSQL.",
} as const;

export const kasiraStudy = {
  eyebrow: copy("Product case study", "Studi kasus produk"),
  tagline: copy("Know your sales. Understand your profit.", "Ketahui penjualan. Pahami laba."),
  screenshotCaption: copy(
    "Homepage from the current build, with the product on a laptop and phone. Figures in the interface are not published business results.",
    "Beranda dari build saat ini, dengan produk pada laptop dan ponsel. Angka pada antarmuka bukan hasil bisnis yang dipublikasikan.",
  ),
  problem: {
    en: [
      "Small businesses often record sales, inventory, purchases, expenses, and financial results in separate places.",
      "A sale is then harder to match with the stock on hand, an expense can be missing from the day's numbers, and profit is not visible from one record.",
    ],
    id: [
      "Usaha kecil sering mencatat penjualan, stok, pembelian, pengeluaran, dan hasil keuangan di tempat yang terpisah.",
      "Penjualan lalu lebih sulit dicocokkan dengan stok yang ada, pengeluaran bisa luput dari angka hari itu, dan laba tidak terlihat dari satu catatan.",
    ],
  },
  solution: {
    en: [
      "Kasira puts those workflows in one platform: sales and checkout, inventory, purchases, expenses, financial reporting, and payment settings.",
      "Stock changes and financial records are stored in PostgreSQL. Critical operations run through database functions, so a sale and its stock update commit together instead of as separate writes from the browser.",
    ],
    id: [
      "Kasira menempatkan alur itu dalam satu platform: penjualan dan checkout, stok, pembelian, pengeluaran, laporan keuangan, dan pengaturan pembayaran.",
      "Perubahan stok dan catatan keuangan disimpan di PostgreSQL. Operasi penting berjalan lewat fungsi basis data, sehingga penjualan dan pembaruan stoknya di-commit bersama, bukan sebagai tulisan terpisah dari browser.",
    ],
  },
  featuresNote: copy(
    "These capabilities are in the current build. Work that exists only as a specification is not listed as a finished feature.",
    "Kemampuan berikut ada pada build saat ini. Pekerjaan yang baru berupa spesifikasi tidak dicantumkan sebagai fitur yang sudah selesai.",
  ),
  architecture: {
    en: [
      "The interface is Next.js 16 with React 19, TypeScript, and Tailwind CSS 4. Server Actions call the database operations. People sign in with Supabase, and the business data lives in PostgreSQL.",
    ],
    id: [
      "Antarmukanya adalah Next.js 16 dengan React 19, TypeScript, dan Tailwind CSS 4. Server Actions memanggil operasi basis data. Pengguna masuk lewat Supabase, dan data bisnis berada di PostgreSQL.",
    ],
  },
  steps: [
    {
      title: "Next.js",
      detail: copy(
        "The screen reads and submits work through Server Actions. The browser does not write business rows directly.",
        "Layar membaca dan mengirim pekerjaan lewat Server Actions. Browser tidak menulis baris bisnis secara langsung.",
      ),
    },
    {
      title: "PostgreSQL RPC",
      detail: copy(
        "Critical operations, including stock deduction and the financial write that belongs with a sale, run inside PostgreSQL. Inventory movement is recorded with the stock change.",
        "Operasi penting, termasuk pengurangan stok dan catatan keuangan yang menyertai penjualan, berjalan di dalam PostgreSQL. Pergerakan stok dicatat bersama perubahan stok.",
      ),
    },
    {
      title: "Supabase",
      detail: copy(
        "Authentication identifies the session. Row Level Security limits which business rows that session can read or change. Business files stay in private storage and are opened with signed URLs.",
        "Autentikasi mengidentifikasi sesi. Row Level Security membatasi baris bisnis yang boleh dibaca atau diubah sesi itu. Berkas bisnis tetap di penyimpanan privat dan dibuka dengan signed URL.",
      ),
    },
  ],
  challenges: [
    {
      title: copy("Concurrent checkout and stock consistency", "Checkout bersamaan dan konsistensi stok"),
      body: copy(
        "Two checkouts can request the same units at the same time. Stock is deducted inside a database transaction so the quantity on record matches the sale that was accepted. A concurrency test starts at 5 units and attempts two sales of 4 units simultaneously. Exactly one transaction succeeds.",
        "Dua checkout dapat meminta unit yang sama pada waktu yang sama. Stok dikurangi di dalam transaksi basis data agar jumlah yang tercatat sesuai dengan penjualan yang diterima. Satu pengujian konkurensi dimulai dari 5 unit dan mencoba dua penjualan 4 unit secara bersamaan. Tepat satu transaksi yang berhasil.",
      ),
    },
    {
      title: copy("Transaction safety", "Keamanan transaksi"),
      body: copy(
        "A sale changes both the financial record and the stock. Those writes are stored in PostgreSQL and commit together, so the money record is not kept without the matching stock movement.",
        "Satu penjualan mengubah catatan keuangan dan stok. Kedua penulisan disimpan di PostgreSQL dan di-commit bersama, sehingga catatan uang tidak tersimpan tanpa pergerakan stok yang sesuai.",
      ),
    },
    {
      title: copy("Database-level business logic", "Logika bisnis di basis data"),
      body: copy(
        "The rules for those operations live in PostgreSQL RPC. The application asks the database to perform the operation instead of sending a chain of separate updates.",
        "Aturan untuk operasi itu berada di RPC PostgreSQL. Aplikasi meminta basis data menjalankan operasinya, bukan mengirim serangkaian pembaruan yang terpisah.",
      ),
    },
    {
      title: copy("Authorization and Row Level Security", "Otorisasi dan Row Level Security"),
      body: copy(
        "Kasira is built to hold data for more than one business. Supabase authentication identifies the user, and Row Level Security restricts the rows that user can access. Credentials and policy internals are not published here.",
        "Kasira dibuat untuk menyimpan data lebih dari satu bisnis. Autentikasi Supabase mengidentifikasi pengguna, dan Row Level Security membatasi baris yang boleh diakses pengguna itu. Kredensial dan isi kebijakan tidak dipublikasikan di sini.",
      ),
    },
    {
      title: copy("Private documents", "Dokumen privat"),
      body: copy(
        "Business files use private Supabase Storage. The application does not publish a public file URL. A file is opened with a signed URL.",
        "Berkas bisnis memakai Supabase Storage yang privat. Aplikasi tidak menerbitkan URL berkas publik. Berkas dibuka dengan signed URL.",
      ),
    },
  ],
  testing: {
    en: [
      "Automated tests run with Vitest. One stock test sets the starting quantity to 5 and runs two simultaneous sale attempts of 4 units. Exactly one transaction succeeds.",
    ],
    id: [
      "Pengujian otomatis dijalankan dengan Vitest. Satu pengujian stok menetapkan jumlah awal 5 dan menjalankan dua percobaan penjualan 4 unit secara bersamaan. Tepat satu transaksi yang berhasil.",
    ],
  },
} as const;

export const projectSlugs = Object.keys(details);

export function getProjectPage(slug: string): { project: Project; copy: ProjectDetailCopy } | undefined {
  const project = [featuredProject, ...projects].find((item) => item.slug === slug);
  const copy = details[slug];
  if (!project || !copy) return undefined;
  return { project, copy };
}
