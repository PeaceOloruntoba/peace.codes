// src/data/projectsData.ts

export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  techStack?: string[];
  category?: string;
  liveUrl: string;
  githubUrl?: string;
  imageFallback: string;
  imageUrl?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 8,
    title: "Aurevia Learn",
    description:
      "A digital learning experience designed to help learners discover and engage with educational content through a clear, accessible web platform.",
    category: "Learning platform",
    techStack: [],
    liveUrl: "https://aurevialearn.com",
    imageFallback: "AL",
    imageUrl: "/images/projects/aurevia-learn.png",
  },
  {
    id: 3,
    title: "BunziMeal",
    description:
      "A smart meal-planning experience for Nigerian households. It turns dietary preferences, budgets, and ingredients on hand into practical meal plans, guided preparation, and an automatically organized grocery list, with an AI nutritionist for food and ingredient questions.",
    category: "Meal planning",
    techStack: ["TypeScript", "React Native", "Expo", "OpenAI API", "Node.js", "Tailwind CSS"],
    liveUrl: "https://bunzimeal.com",
    imageFallback: "BM",
    imageUrl: "/images/projects/bunzimeal.png",
  },
  {
    id: 9,
    title: "FutoLife",
    description:
      "A responsive digital experience for the FutoLife platform, providing a clear way for visitors to explore the service and its core offering.",
    category: "Web platform",
    techStack: [],
    liveUrl: "https://futolife.app",
    imageFallback: "FL",
    imageUrl: "/images/projects/futolife.png",
  },
  {
    id: 10,
    title: "HRMAN",
    description:
      "A multi-tenant HR and workforce management platform built for growing African businesses. It brings payroll, recruitment, attendance, shift scheduling, performance, training, and multi-location operations into one system, with connected insights and local statutory payroll workflows.",
    category: "HR & workforce",
    techStack: [],
    liveUrl: "https://hrman.com.ng",
    imageFallback: "HR",
    imageUrl: "/images/projects/hrman.png",
  },
  {
    id: 11,
    title: "Landfairy Global",
    description:
      "A corporate website for a Nigerian landscape architecture and horticulture firm. It presents the full project lifecycle—from landscape planning and installation to irrigation and ongoing property maintenance—alongside recent work and a direct quote-request journey.",
    category: "Landscape & property",
    techStack: [],
    liveUrl: "https://landfairyglobal.com",
    imageFallback: "LG",
    imageUrl: "/images/projects/landfairy.png",
  },
  {
    id: 12,
    title: "Nigeria Lex",
    description:
      "An independent research and market-intelligence platform for Nigeria’s corporate legal sector. It brings together legal market research, firm and practitioner profiles, institutional intelligence, and analysis to help investors, businesses, and advisers make informed decisions.",
    category: "Legal market intelligence",
    techStack: [],
    liveUrl: "https://nigerialex.com",
    imageFallback: "NL",
    imageUrl: "/images/projects/nigeria-lex.png",
  },
  {
    id: 1,
    title: "VC-Store",
    description:
      "A high-performance e-commerce platform for a premier sports apparel and equipment brand. Features a seamless shopping experience, dynamic product categorization for jerseys and footwear, secure checkout, and an optimized interface designed to handle high-volume retail traffic.",
    techStack: [
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    liveUrl: "https://shopfromvcstore.com",
    imageUrl: "/images/projects/vc-store.png",
    imageFallback: "VC",
  },
  {
    id: 2,
    title: "Kunibi Fashion Software",
    description:
      "A comprehensive SaaS platform built for professional fashion designers to streamline client management, store body measurements, catalog internal notes, and manage complex design lifecycles. Features an interactive Design Board to draw patterns alongside an AI Pattern Enhancer & Generator powered by Google Gemini AI.",
    techStack: [
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Gemini AI API",
      "Node.js",
    ],
    liveUrl: "https://kunibi.vercel.app",
    imageFallback: "KF",
    imageUrl: "/images/kunibi.jpeg",
  },
  {
    id: 4,
    title: "Nikita Restaurant AI",
    description:
      "A highly scalable, cross-platform enterprise application built for the hospitality industry. It empowers independent restaurants to maximize commercial growth by deploying custom-trained, localized AI systems backed by a highly performance-optimized backend infrastructure to automate personalized guest interactions.",
    techStack: [
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "OpenAI API",
      "MongoDB",
    ],
    liveUrl: "https://nikita-theta.vercel.app",
    imageFallback: "NR",
    imageUrl: "/images/nikita.png",
  },
  {
    id: 5,
    title: "MyFarmSight",
    description:
      "A robust, production-ready agricultural supply chain ecosystem built completely from scratch and successfully deployed to production. This comprehensive platform consists of full-scale web modules linked seamlessly with native Android and iOS mobile applications published on the Google Play Store and Apple App Store.",
    techStack: [
      "TypeScript",
      "React",
      "React Native",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    liveUrl: "https://myfarmsight.com",
    imageFallback: "MF",
    imageUrl: "/images/projects/myfarmsight.png",
  },
  {
    id: 6,
    title: "Nigeria States Free API",
    description:
      "An open-source developer tool providing a public, highly performant REST API to fetch comprehensive geographical information about Nigeria, including all states and their respective Local Government Areas (LGAs). Currently scaling the core datasets to safely map out population indices, total landmass calculations, and regional socio-political data points.",
    techStack: ["TypeScript", "Node.js", "Firebase", "Serverless Functions"],
    liveUrl: "https://nigeria-states-free-api.vercel.app",
    githubUrl: "https://github.com/PeaceOloruntoba/nigeria-states-free-api",
    imageFallback: "NG",
    imageUrl: "/images/projects/nigeria-states-api.png",
  },
  {
    id: 7,
    title: "Esther Ekoko Portfolio",
    description:
      "A premium, lightning-fast digital portfolio website designed and optimized for modern web presence. Built leveraging advanced Next.js server architectural patterns and utility-first Tailwind CSS classes, backed by comprehensive programmatic Search Engine Optimization (SEO) mapping for pristine discoverability.",
    techStack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Semantic SEO",
      "Meta Optimization",
    ],
    liveUrl: "https://esther-ekoko.vercel.app",
    imageFallback: "EE",
    imageUrl: "/images/esther.jpeg",
  },
];
