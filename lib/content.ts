export type Localized = {
  en: string;
  id: string;
};

function copy(en: string, id: string): Localized {
  return { en, id };
}

export const profile = {
  name: "Kenji Lawrence",
  firstName: "Kenji",
  lastName: "Lawrence",
  role: copy("Computer Science Student", "Mahasiswa Ilmu Komputer"),
  school: "BINUS University",
  program: "Computer Science",
  studyPeriod: "2024 – Present",
  location: "Indonesia",
  email: "kenjilawrence256@gmail.com",
  github: "https://github.com/FireClow",
  githubLabel: "FireClow",
  linkedin: "",
  cvEnglish: "/Kenji-Lawrence-CV-English.pdf",
  cvIndonesia: "/Kenji-Lawrence-CV-Indonesia.pdf",
  availability: copy("Open to internship opportunities", "Terbuka untuk kesempatan magang"),
};

export const hero = {
  eyebrow: copy("Computer Science Student", "Mahasiswa Ilmu Komputer"),
  headline: copy("Building web applications & AI solutions.", "Membangun aplikasi web dan solusi AI."),
  summary: copy(
    "Computer Science student at BINUS University with an interest in web development, AI, and cloud technologies. I enjoy turning ideas into useful products and learning new technologies through hands-on projects.",
    "Mahasiswa Ilmu Komputer di BINUS University dengan minat pada pengembangan web, AI, dan teknologi cloud. Saya senang mengubah ide menjadi produk yang berguna dan mempelajari teknologi baru lewat proyek langsung.",
  ),
  portraitAlt: copy(
    "Kenji Lawrence, photographed outdoors with a city and mountains behind him.",
    "Kenji Lawrence, difoto di luar ruangan dengan kota dan pegunungan di belakangnya.",
  ),
} as const;

export const about = {
  index: "01",
  label: copy("About", "Tentang"),
  title: copy("More about me.", "Lebih lanjut tentang saya."),
  paragraphs: [
    copy(
      "I'm a Computer Science student at BINUS University. I like building web applications and figuring out where AI is actually useful, not just interesting on paper.",
      "Saya mahasiswa Ilmu Komputer di BINUS University. Saya suka membangun aplikasi web dan mencari tahu di mana AI benar-benar berguna, bukan hanya menarik di atas kertas.",
    ),
    copy(
      "Most of what I know comes from shipping projects: a company website, coursework in NLP and computer vision, and contributions to a product other people can open in a browser.",
      "Sebagian besar yang saya kuasai berasal dari menyelesaikan proyek: website perusahaan, tugas kuliah di bidang NLP dan computer vision, serta kontribusi pada produk yang bisa dibuka orang lain di browser.",
    ),
  ],
  facts: [
    {
      label: copy("Education", "Pendidikan"),
      title: copy("BINUS University", "BINUS University"),
      detail: copy("Computer Science · 2024 – Present", "Ilmu Komputer · 2024 – Present"),
    },
    {
      label: copy("Location", "Lokasi"),
      title: copy("Indonesia", "Indonesia"),
      detail: copy("Based here", "Berbasis di sini"),
    },
    {
      label: copy("Interests", "Minat"),
      title: copy("Web, AI, Cloud", "Web, AI, Cloud"),
      detail: copy("Also cybersecurity and product building", "Juga keamanan siber dan pengembangan produk"),
    },
    {
      label: copy("Currently", "Saat ini"),
      title: copy("Open to internships", "Terbuka untuk magang"),
      detail: copy("Software engineering, web, and AI", "Rekayasa perangkat lunak, web, dan AI"),
    },
  ],
} as const;

export type Project = {
  slug: string;
  title: string;
  category: Localized;
  summary: Localized;
  stack: string[];
  image?: string;
  imageAlt?: Localized;
  imageFit?: "cover" | "contain";
  live?: string;
  github?: string;
  status?: Localized;
  featured?: boolean;
};

export const featuredProject: Project = {
  slug: "sharp-point-bali",
  title: "Sharp Point Bali",
  category: copy("Web Development", "Pengembangan Web"),
  summary: copy(
    "Company website for Sharp Point Bali, a blinds and interior solutions company. Built with Next.js and Sanity, with a responsive layout and a content system the team can update directly.",
    "Website perusahaan untuk Sharp Point Bali, perusahaan blinds dan solusi interior. Dibangun dengan Next.js dan Sanity, dengan tata letak responsif dan sistem konten yang bisa diperbarui langsung oleh tim.",
  ),
  stack: ["Next.js", "Sanity", "Tailwind CSS", "Vercel"],
  image: "/sharp-point.png",
  imageAlt: copy(
    "Laptop and phone showing the Sharp Point Bali homepage.",
    "Laptop dan ponsel menampilkan beranda Sharp Point Bali.",
  ),
  live: "https://sharppointbali.com/",
  featured: true,
};

export const featuredNotes = [
  copy(
    "Company website using Next.js, Sanity, Tailwind CSS, and Vercel, with a responsive layout and a content system the team can update.",
    "Website perusahaan menggunakan Next.js, Sanity, Tailwind CSS, dan Vercel, dengan tata letak responsif dan sistem konten yang bisa diperbarui tim.",
  ),
  copy(
    "Website work spans the Jul 2025 – Sep 2025 internship and the Jul 2026 – Sep 2026 freelance engagement.",
    "Pekerjaan website mencakup magang Jul 2025 – Sep 2025 dan kerja freelance Jul 2026 – Sep 2026.",
  ),
  copy(
    "The freelance engagement also included internal tools.",
    "Keterlibatan freelance tersebut juga mencakup alat internal.",
  ),
] as const;

export const projectsIntro = {
  index: "02",
  label: copy("Projects", "Proyek"),
  title: copy("Selected work.", "Karya pilihan."),
  lede: copy(
    "Sharp Point Bali is the featured company website. The other work covers business software, NLP, computer vision, and product contributions.",
    "Sharp Point Bali adalah website perusahaan yang menjadi proyek unggulan. Karya lain mencakup perangkat lunak bisnis, NLP, computer vision, dan kontribusi produk.",
  ),
  other: copy("Other projects.", "Proyek lainnya."),
} as const;

export const featuredCopy = {
  eyebrow: copy("Featured project", "Proyek unggulan"),
  workedOn: copy("What I worked on", "Yang saya kerjakan"),
  visit: copy("Visit Website", "Kunjungi Website"),
} as const;

export const projects: Project[] = [
  {
    slug: "indobert",
    title: "IndoBERT Sentiment Classifier",
    category: copy("AI / NLP", "AI / NLP"),
    summary: copy(
      "University NLP project. A multitask IndoBERT model that classifies Indonesian social media comments by sentiment and toxicity.",
      "Proyek NLP kampus. Model IndoBERT multitask yang mengklasifikasikan komentar media sosial berbahasa Indonesia berdasarkan sentimen dan toksisitas.",
    ),
    stack: ["Python", "IndoBERT", "Streamlit"],
    image: "/indobert-home.png",
    imageAlt: copy(
      "Social Media Text Analyzer screen, labeled as powered by IndoBERT.",
      "Layar Social Media Text Analyzer, dengan keterangan didukung oleh IndoBERT.",
    ),
    imageFit: "contain",
    github: "https://github.com/FireClow/indobert-sentiment-toxicity-classifier",
  },
  {
    slug: "smart-fridge-ai",
    title: "Smart Fridge AI",
    category: copy("Computer Vision", "Computer Vision"),
    summary: copy(
      "Food inventory management using YOLOv8 object detection, aimed at recognizing items inside a refrigerator in real time.",
      "Pengelolaan inventaris makanan menggunakan deteksi objek YOLOv8, untuk mengenali barang di dalam kulkas secara waktu nyata.",
    ),
    stack: ["YOLOv8", "OpenCV", "Python"],
    image: "/smart-fridge.png",
    imageAlt: copy(
      "Computer vision screen showing an open refrigerator with food inside.",
      "Layar computer vision yang menampilkan kulkas terbuka berisi makanan.",
    ),
    imageFit: "contain",
    github: "https://github.com/FireClow/smart-fridge-ai",
  },
  {
    slug: "suruahai",
    title: "SuruAhai",
    category: copy("Web App", "Aplikasi Web"),
    summary: copy(
      "Contributed to a home-services marketplace where customers find providers, negotiate in chat, and follow an order through to payment.",
      "Berkontribusi pada marketplace jasa rumah tempat pelanggan mencari penyedia, bernegosiasi lewat chat, dan memantau pesanan hingga pembayaran.",
    ),
    stack: ["React", "FastAPI", "MongoDB"],
    image: "/suru-home.png",
    imageAlt: copy(
      "SuruAhai homepage showing service categories and available home services.",
      "Beranda SuruAhai yang menampilkan kategori layanan dan jasa rumah yang tersedia.",
    ),
    live: "https://suruahai.vercel.app",
    github: "https://github.com/FireClow/SuruAhai",
  },
  {
    slug: "gammacube",
    title: "GammaCube Network",
    category: copy("Web Development", "Pengembangan Web"),
    summary: copy(
      "Built the GammaCube Network website from scratch during a freelance engagement, including player count and a JSON-driven wiki. The live site has since been redesigned; some of that original functionality is still in use.",
      "Membangun website GammaCube Network dari awal selama kerja freelance, termasuk fitur jumlah pemain dan sistem wiki berbasis JSON. Website tersebut kemudian mengalami perubahan desain, dengan beberapa fungsi dari implementasi awal yang masih digunakan.",
    ),
    stack: [],
    image: "/gammacube.png",
    imageAlt: copy(
      "GammaCube homepage with a welcome heading over a Minecraft scene.",
      "Beranda GammaCube dengan judul selamat datang di atas pemandangan Minecraft.",
    ),
    imageFit: "contain",
  },
  {
    slug: "temantechno",
    title: "TemanTechno",
    category: copy("Marketing site", "Situs pemasaran"),
    summary: copy(
      "Personal marketing site for Teman Techno smart-living products. A static catalog of four products, with detail pages and WhatsApp contact. No checkout.",
      "Website marketing pribadi untuk produk smart-living Teman Techno. Menampilkan katalog statis empat produk, halaman detail, dan kontak melalui WhatsApp. Tidak memiliki fitur checkout.",
    ),
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/temantechno.png",
    imageAlt: copy(
      "Teman Techno homepage with the heading about home technology that feels elegant, calm, and intelligent.",
      "Beranda Teman Techno dengan judul tentang teknologi rumah yang terasa elegan, tenang, dan cerdas.",
    ),
    imageFit: "contain",
    github: "https://github.com/FireClow/TemanTechno",
  },
  {
    slug: "kasira",
    title: "Kasira",
    category: copy("Business Management Platform", "Platform Manajemen Bisnis"),
    summary: copy(
      "A business management platform for sales, inventory, purchases, expenses, and financial records.",
      "Platform manajemen bisnis untuk penjualan, stok, pembelian, pengeluaran, dan catatan keuangan.",
    ),
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Vitest"],
    image: "/kasira.png",
    imageAlt: copy(
      "Kasira homepage with a laptop and phone showing the product, under a heading about managing a store, stock, and finances.",
      "Beranda Kasira dengan laptop dan ponsel yang menampilkan produk, di bawah judul tentang mengelola toko, stok, dan keuangan.",
    ),
    imageFit: "contain",
    live: "https://kasira-vc.vercel.app",
  },
];

export type ExperienceItem = {
  org: string;
  role: Localized;
  period: string;
  detail: Localized;
};

export const experienceIntro = {
  index: "03",
  label: copy("Experience", "Pengalaman"),
  title: copy("My journey.", "Perjalanan saya."),
  lede: copy(
    "Internships, freelance work, and a student organization role.",
    "Magang, pekerjaan freelance, dan peran di organisasi mahasiswa.",
  ),
} as const;

export const experience: ExperienceItem[] = [
  {
    org: "SWANARAPALA",
    role: copy("Treasurer", "Bendahara"),
    period: "Dec 2025 – Present",
    detail: copy("Managed the organization's finances.", "Mengelola keuangan organisasi."),
  },
  {
    org: "Sharp Point Bali",
    role: copy("Freelance Web Developer", "Web Developer Freelance"),
    period: "Jul 2026 – Sep 2026",
    detail: copy("Developed the company website and internal tools.", "Mengembangkan website perusahaan dan alat internal."),
  },
  {
    org: "GammaCube Network",
    role: copy("Freelance Web Developer", "Web Developer Freelance"),
    period: "7 Apr 2026 – 25 Apr 2026",
    detail: copy(
      "Built a React web platform from scratch for a Minecraft community, including authentication, Discord and Minecraft integration, real-time player statistics, and a JSON-driven wiki.",
      "Membangun platform web React dari awal untuk komunitas Minecraft, termasuk autentikasi, integrasi Discord dan Minecraft, statistik pemain secara waktu nyata, dan wiki berbasis JSON.",
    ),
  },
  {
    org: "Sharp Point Bali",
    role: copy("Website Developer Intern", "Intern Pengembang Website"),
    period: "Jul 2025 – Sep 2025",
    detail: copy(
      "Contributed to website development and digital solutions.",
      "Berkontribusi pada pengembangan website dan solusi digital.",
    ),
  },
  {
    org: "Jakarta International Flower Festival",
    role: copy("Website Administrator", "Administrator Website"),
    period: "20 Apr 2025 – 11 May 2025",
    detail: copy("Administered the event website.", "Mengelola website acara."),
  },
];

export const skillsIntro = {
  index: "04",
  label: copy("Skills", "Keahlian"),
  title: copy("Technologies I work with.", "Teknologi yang saya gunakan."),
} as const;

export const skillGroups = [
  {
    title: copy("Languages", "Bahasa Pemrograman"),
    items: ["Python", "JavaScript", "C", "SQL"],
  },
  {
    title: copy("Web Development", "Pengembangan Web"),
    items: ["React", "Next.js", "FastAPI", "Tailwind CSS", "WordPress"],
  },
  {
    title: copy("Backend & Database", "Backend & Basis Data"),
    items: ["REST API", "Supabase", "PostgreSQL", "MongoDB", "WebSocket"],
  },
  {
    title: copy("AI / Machine Learning", "AI / Machine Learning"),
    items: ["NLP", "IndoBERT", "Computer Vision", "YOLOv8", "OpenCV"],
  },
  {
    title: copy("Tools", "Alat"),
    items: ["Git", "GitHub", "Vercel", "Sanity", "Figma"],
  },
] as const;

export const contact = {
  index: "05",
  label: copy("Contact", "Kontak"),
  titleLead: copy("Let's build", "Mari membangun"),
  titleRest: copy("something together.", "sesuatu bersama."),
  body: copy(
    "I'm open to internship opportunities, collaborative projects, or just a friendly chat about tech and ideas.",
    "Saya terbuka untuk kesempatan magang, proyek kolaboratif, atau sekadar berbincang tentang teknologi dan ide.",
  ),
  linkedin: "https://www.linkedin.com/in/kenji-lawrence-5a6547326",
  instagram: "https://www.instagram.com/kenjilawrence",
  whatsapp: "https://wa.me/6281803639067",
  detailAlt: copy(
    "A closer crop of Kenji Lawrence from the same outdoor portrait.",
    "Potongan lebih dekat Kenji Lawrence dari potret luar ruangan yang sama.",
  ),
} as const;

export const navItems = [
  { href: "#home", label: copy("Home", "Beranda") },
  { href: "#about", label: copy("About", "Tentang") },
  { href: "#projects", label: copy("Projects", "Proyek") },
  { href: "#experience", label: copy("Experience", "Pengalaman") },
  { href: "#skills", label: copy("Skills", "Keahlian") },
  { href: "#contact", label: copy("Contact", "Kontak") },
] as const;

export const ui = {
  skip: copy("Skip to content", "Loncat ke konten"),
  openMenu: copy("Open menu", "Buka menu"),
  closeMenu: copy("Close menu", "Tutup menu"),
  primaryNav: copy("Primary", "Utama"),
  mobileNav: copy("Mobile", "Seluler"),
  footerNav: copy("Footer", "Footer"),
  language: copy("Language", "Bahasa"),
  switchToEnglish: copy("Switch to English", "Ganti ke bahasa Inggris"),
  switchToIndonesian: copy("Switch to Indonesian", "Ganti ke bahasa Indonesia"),
  viewWork: copy("View My Work", "Lihat Karya Saya"),
  downloadCv: copy("Download CV", "Unduh CV"),
  chooseCvLanguage: copy("Choose your preferred language", "Pilih bahasa yang diinginkan"),
  cancel: copy("Cancel", "Batal"),
  closeCv: copy("Close CV language selection", "Tutup pilihan bahasa CV"),
  downloadEnglishCv: copy("Download English CV", "Unduh CV bahasa Inggris"),
  downloadIndonesianCv: copy("Download Indonesian CV", "Unduh CV bahasa Indonesia"),
  email: copy("Email", "Email"),
  sendEmail: copy("Send Email", "Kirim Email"),
  github: copy("GitHub", "GitHub"),
  linkedin: copy("LinkedIn", "LinkedIn"),
  instagram: copy("Instagram", "Instagram"),
  whatsapp: copy("WhatsApp", "WhatsApp"),
  githubProfile: copy("GitHub profile", "Profil GitHub"),
  linkedinProfile: copy("LinkedIn profile", "Profil LinkedIn"),
  instagramProfile: copy("Instagram profile", "Profil Instagram"),
  whatsappContact: copy("WhatsApp contact", "Kontak WhatsApp"),
  visitSite: copy("Visit site", "Kunjungi situs"),
  sourceOnGithub: copy("Source on GitHub", "Sumber di GitHub"),
  noPublicRelease: copy("No public release yet", "Belum ada rilis publik"),
  colorTheme: copy("Color theme", "Tema warna"),
  lightTheme: copy("Light theme", "Tema terang"),
  darkTheme: copy("Dark theme", "Tema gelap"),
  studentLine: copy("Computer Science student at", "Mahasiswa Ilmu Komputer di"),
} as const;
