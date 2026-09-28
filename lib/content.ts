export const profile = {
  name: "Kenji Lawrence",
  firstName: "Kenji",
  lastName: "Lawrence",
  role: "Computer Science Student",
  school: "BINUS University",
  program: "Computer Science",
  studyPeriod: "2024 – Present",
  location: "Indonesia",
  email: "kenjilawrence256@gmail.com",
  github: "https://github.com/FireClow",
  githubLabel: "FireClow",
  linkedin: "",
  cv: "/Kenji-Lawrence-CV.pdf",
  availability: "Open to internship opportunities",
};

export const hero = {
  eyebrow: "Computer Science Student",
  headline: "Building web applications & AI solutions.",
  summary:
    "Computer Science student at BINUS University with an interest in web development, AI, and cloud technologies. I enjoy turning ideas into useful products and learning new technologies through hands-on projects.",
} as const;

export const about = {
  index: "01",
  label: "About",
  title: "More about me.",
  paragraphs: [
    "I'm a Computer Science student at BINUS University. I like building web applications and figuring out where AI is actually useful, not just interesting on paper.",
    "Most of what I know comes from shipping projects: a company website, coursework in NLP and computer vision, and contributions to a product other people can open in a browser.",
  ],
  facts: [
    {
      label: "Education",
      title: "BINUS University",
      detail: "Computer Science · 2024 – Present",
    },
    {
      label: "Location",
      title: "Indonesia",
      detail: "Based here",
    },
    {
      label: "Interests",
      title: "Web, AI, Cloud",
      detail: "Also cybersecurity and product building",
    },
    {
      label: "Currently",
      title: "Open to internships",
      detail: "Software engineering, web, and AI",
    },
  ],
} as const;

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  imageFit?: "cover" | "contain";
  live?: string;
  github?: string;
  status?: "In Progress";
  featured?: boolean;
};

export const featuredProject: Project = {
  slug: "sharp-point-bali",
  title: "Sharp Point Bali",
  category: "Web Development",
  summary:
    "Company website for Sharp Point Bali, a blinds and interior solutions company. Built with Next.js and Sanity, with a responsive layout and a content system the team can update directly.",
  stack: ["Next.js", "Sanity", "Tailwind CSS", "Vercel"],
  image: "/sharp-point.jpg",
  imageAlt:
    "Homepage photograph from the Sharp Point Bali website, showing a bright interior with window blinds.",
  live: "https://sharppointbali.com/",
  featured: true,
};

export const featuredNotes = [
  "Company website using Next.js, Sanity, Tailwind CSS, and Vercel, with a responsive layout and a content system the team can update.",
  "Website work spans the Jul 2025 – Sep 2025 internship and the Jul 2026 – Sep 2026 freelance engagement.",
  "The freelance engagement also included internal tools.",
] as const;

export const projects: Project[] = [
  {
    slug: "indobert",
    title: "IndoBERT Sentiment Classifier",
    category: "AI / NLP",
    summary:
      "University NLP project. A multitask IndoBERT model that classifies Indonesian social media comments by sentiment and toxicity.",
    stack: ["Python", "IndoBERT", "Streamlit"],
    image: "/indobert-home.png",
    imageAlt:
      "Social Media Text Analyzer screen, labeled as powered by IndoBERT.",
    imageFit: "contain",
    github:
      "https://github.com/FireClow/indobert-sentiment-toxicity-classifier",
  },
  {
    slug: "smart-fridge",
    title: "Smart Fridge AI",
    category: "Computer Vision",
    summary:
      "Food inventory management using YOLOv8 object detection, aimed at recognizing items inside a refrigerator in real time.",
    stack: ["YOLOv8", "OpenCV", "Python"],
    image: "/smart-fridge.png",
    imageAlt: "Computer vision screen showing an open refrigerator with food inside.",
    imageFit: "contain",
    github: "https://github.com/FireClow/smart-fridge-ai",
  },
  {
    slug: "suruahai",
    title: "SuruAhai",
    category: "Web App",
    summary:
      "Contributed to a home-services marketplace where customers find providers, negotiate in chat, and follow an order through to payment.",
    stack: ["React", "FastAPI", "MongoDB"],
    image: "/suru-home.png",
    imageAlt:
      "SuruAhai homepage showing service categories and available home services.",
    live: "https://suruahai.vercel.app",
    github: "https://github.com/FireClow/SuruAhai",
  },
  {
    slug: "temantechno",
    title: "TemanTechno",
    category: "Marketing site",
    summary:
      "Personal marketing site for Teman Techno smart-living products. A static catalog of four products, with detail pages and WhatsApp contact. No checkout.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    image: "/temantechno.png",
    imageAlt:
      "Teman Techno homepage with the heading about home technology that feels elegant, calm, and intelligent.",
    imageFit: "contain",
    github: "https://github.com/FireClow/TemanTechno",
  },
  {
    slug: "kasira",
    title: "Kasira",
    category: "Product",
    summary:
      "Currently developing a business management platform. It is not a finished product yet.",
    stack: [],
    status: "In Progress",
  },
];

export type ExperienceItem = {
  org: string;
  role: string;
  period: string;
  detail: string;
};

export const experience: ExperienceItem[] = [
  {
    org: "SWANARAPALA",
    role: "Treasurer",
    period: "Dec 2025 – Present",
    detail: "Managed the organization's finances.",
  },
  {
    org: "Sharp Point Bali",
    role: "Freelance Web Developer",
    period: "Jul 2026 – Sep 2026",
    detail: "Developed the company website and internal tools.",
  },
  {
    org: "GammaCube Network",
    role: "Freelance Web Developer",
    period: "10 Apr 2026 – 18 Apr 2026",
    detail: "Short freelance engagement on web work for internal and client use.",
  },
  {
    org: "Sharp Point Bali",
    role: "Website Developer Intern",
    period: "Jul 2025 – Sep 2025",
    detail: "Contributed to website development and digital solutions.",
  },
  {
    org: "Jakarta International Flower Festival",
    role: "Website Administrator",
    period: "20 Apr 2025 – 11 May 2025",
    detail: "Administered the event website.",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "C", "SQL"],
  },
  {
    title: "Web Development",
    items: ["React", "Next.js", "FastAPI", "Tailwind CSS", "WordPress"],
  },
  {
    title: "Backend & Database",
    items: ["REST API", "Supabase", "PostgreSQL", "MongoDB", "WebSocket"],
  },
  {
    title: "AI / Machine Learning",
    items: ["NLP", "IndoBERT", "Computer Vision", "YOLOv8", "OpenCV"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Vercel", "Sanity", "Figma"],
  },
] as const;

export const contact = {
  index: "05",
  label: "Contact",
  titleLead: "Let's build",
  titleRest: "something together.",
  body: "I'm open to internship opportunities, collaborative projects, or just a friendly chat about tech and ideas.",
} as const;

export const navItems = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
