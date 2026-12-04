export interface AboutContent {
  headline: string;
  subheadline: string;
  paragraphs: string[];
  mainTools: string[];
  additionalFrameworks: string[];
  locationStatus: string;
  githubUrl: string;
}

export const aboutContent: AboutContent = {
  headline: "Product-minded. Systems-focused.",
  subheadline: "Engineering leadership grounded in hands-on delivery",
  paragraphs: [
    "I’m a Lagos-based software engineer and CTO who moves comfortably between technical direction and hands-on delivery. I build web, backend, and mobile products with TypeScript, PHP, Go, Python, and Flutter.",
    "My work spans the product lifecycle: shaping architecture, building interfaces and APIs, integrating services, and getting applications into production. I’ve worked on multi-tenant platforms, healthcare and payment workflows, agricultural products, and AI-enabled software.",
    "Since starting my career in 2021, I’ve worked with startup and product teams across a range of industries. I hold a B.Sc. in Computer Science with a Second Class Upper distinction and collaborate remotely with teams around the world.",
  ],
  mainTools: [
    "TypeScript",
    "PHP",
    "Go",
    "Python",
    "JavaScript",
    "Java",
    "C",
    "C++",
  ],
  additionalFrameworks: [
    "React",
    "Next.js",
    "Node.js",
    "Flutter",
    "Django",
    "Laravel",
    "Vue",
    "NestJS",
  ],
  locationStatus: "Lagos, Nigeria",
  githubUrl: "https://github.com/PeaceOloruntoba",
};
