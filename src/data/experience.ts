export interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  locationStatus?: string;
  duration: string;
  logoUrl?: string;
  employmentType?: string;
  achievements: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: 1,
    role: "CTO & Lead Backend Engineer",
    company: "BediaTech Ltd",
    locationStatus: "Remote",
    duration: "September 2025 – Present",
    employmentType: "Leadership",
    achievements: [
      "Set technical direction and lead the engineering team building a multi-tenant human resources platform.",
      "Lead backend engineering across the TypeScript stack while partnering with frontend engineers and guiding overall technical delivery as CTO.",
    ],
  },
  {
    id: 2,
    role: "CTO & Software Engineer",
    company: "Bunzi Tech",
    locationStatus: "Remote",
    duration: "May 2023 – Present",
    employmentType: "Leadership",
    logoUrl: "/images/logos/logo-bunzi.png",
    achievements: [
      "Set technical direction and shape the product roadmap while leading full-stack delivery across Flutter, TypeScript, JavaScript, Python, and PHP.",
      "Design and integrate AI capabilities and multi-currency payment systems for consumer products.",
      "Lead cross-functional engineering teams and establish code review and iterative delivery practices.",
    ],
  },
  {
    id: 3,
    role: "Software Engineer",
    company: "LogicPointNG",
    locationStatus: "Hybrid",
    duration: "March 2026 – Present",
    logoUrl: "https://www.logicpointng.com/assets/Logicpoint-Logo-m2IqMg1T.svg",
    achievements: [
      "Build and maintain enterprise CRM capabilities across PHP and Node.js backend services.",
      "Improve database schemas and API endpoints to reduce latency and remove operational bottlenecks.",
    ],
  },
  {
    id: 5,
    role: "Software Engineer Intern",
    company: "Kindredd Health",
    locationStatus: "Remote",
    duration: "June – July 2026",
    employmentType: "Internship",
    achievements: [
      "Built and maintained the Care App and Patient App using TypeScript and React.",
      "Developed the shared Django modular monolith serving both applications and managed their frontend deployments on Vercel.",
    ],
  },
  {
    id: 6,
    role: "Software Engineer Intern",
    company: "Workbrook",
    locationStatus: "Remote",
    duration: "March – April 2026",
    employmentType: "Internship",
    achievements: [
      "Delivered TypeScript features across Workbrook and JaraPay, contributing to both frontend and backend with a frontend-heavy focus.",
    ],
  },
  {
    id: 7,
    role: "Frontend Engineer",
    company: "Bethellabs",
    locationStatus: "Remote",
    duration: "February – May 2026",
    employmentType: "Contract",
    achievements: [
      "Built React and TypeScript interfaces and integrated APIs across multi-tenant applications with separate admin and user dashboards.",
      "Contributed to the Node.js and TypeScript backend when needed.",
    ],
  },
  {
    id: 4,
    role: "Full-Stack Mobile Engineer",
    company: "CharisBlueWeb",
    locationStatus: "Remote",
    duration: "November 2025 – May 2026",
    employmentType: "Contract",
    logoUrl: "https://charisblueweb.com/assets/images/resources/logo.png",
    achievements: [
      "Built an agricultural supply chain product from the ground up, delivering its web interface, mobile app, and backend.",
      "Implemented end-to-end TypeScript workflows for inventory, location-aware features, and vendor checkout.",
    ],
  },
  {
    id: 8,
    role: "Software Engineer",
    company: "MarketIN AI",
    locationStatus: "Remote",
    duration: "January 2025 – January 2026",
    logoUrl: "/images/logos/logo-marketin.png",
    achievements: [
      "Built responsive React and TypeScript dashboards for data-intensive workflows.",
      "Partnered with the engineering team to develop and deploy AI analytics services with Python and Django.",
    ],
  },
  {
    id: 9,
    role: "Junior Software Engineer",
    company: "Viviane Health Ltd",
    locationStatus: "Remote",
    duration: "September 2025 – December 2025",
    logoUrl: "/images/logos/logo-viviane.png",
    achievements: [
      "Delivered PHP and Laravel features across health technology and financial services products.",
      "Integrated third-party health insurance portals and billing APIs with secure data handling.",
    ],
  },
  {
    id: 10,
    role: "Full-Stack Software Developer Intern",
    company: "Business Codes and Technology (BCT)",
    locationStatus: "Remote",
    duration: "March 2024 – September 2024",
    logoUrl: "/images/logos/logo-bct.png",
    achievements: [
      "Built web and mobile interfaces with JavaScript, TypeScript, React, and React Native with Expo.",
      "Contributed modular server features within a collaborative team delivering web and mobile products.",
    ],
  },
  {
    id: 11,
    role: "Full-Stack Developer",
    company: "EasingLife Group of Companies (Ghana)",
    locationStatus: "Remote",
    duration: "December 2022 – December 2024",
    logoUrl: "https://easinglife.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fnewlogo.527c17a9.png&w=96&q=75",
    achievements: [
      "Delivered e-commerce, food delivery, and CMS applications for products operating across Ghana.",
      "Built frontend and backend features with TypeScript, JavaScript, and PHP.",
    ],
  },
  {
    id: 12,
    role: "Android Developer Intern",
    company: "Trusoft Ltd",
    locationStatus: "Remote",
    duration: "July 2023 – September 2023",
    logoUrl: "/images/logos/logo-trusoft.png",
    achievements: [
      "Developed embedded software for PAX payment terminals using C/C++ on the Linux-based Prolin OS.",
      "Built point-of-collection fintech features for payment collection and merchant remittance.",
      "Contributed to low-level device integrations, including drivers and hardware abstraction layers.",
    ],
  },
];
