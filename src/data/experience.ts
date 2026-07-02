export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  responsibilities: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: 1,
    company: "Labyrinth Global Solutions",
    role: "Software Engineer",
    period: "Present",
    location: "India",
    type: "Full-time",
    responsibilities: [
      "Enterprise Software Development",
      "Polarion ALM Development & Customization",
      "Workflow Automation & Process Optimization",
      "Live Reports with APIs (Open API, REST API, Google API, Render API)",
      "Custom Extensions & Plugin Development",
      "AI Integrations & Intelligent Solutions",
      "AI-Powered Automation & Prompt Engineering",
      "Client-facing Enterprise Consulting",
    ],
    technologies: [
      "Java",
      "Python",
      "JavaScript",
      "TypeScript",
      "Polarion",
      "REST APIs",
      "OpenAI",
      "Docker",
    ],
  },
];

export interface Education {
  id: number;
  degree: string;
  institution: string;
  period: string;
  description: string;
  achievements: string[];
}

export const education: Education[] = [
  {
    id: 1,
    degree: "Bachelor of Technology",
    institution: "University",
    period: "Graduated",
    description:
      "Studied Computer Science with focus on software engineering, algorithms, and enterprise systems.",
    achievements: [
      "Software Engineering Focus",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Web Technologies",
    ],
  },
];

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  icon: string;
}

export const certifications: Certification[] = [
  {
    id: 1,
    title: "Enterprise Software Development",
    issuer: "Professional Certification",
    date: "2024",
    icon: "Award",
  },
  {
    id: 2,
    title: "AI & Machine Learning",
    issuer: "Professional Certification",
    date: "2024",
    icon: "Brain",
  },
  {
    id: 3,
    title: "Cloud Architecture",
    issuer: "Professional Certification",
    date: "2024",
    icon: "Cloud",
  },
];

export interface Achievement {
  category: string;
  icon: string;
  items: {
    title: string;
    description: string;
  }[];
}

export const achievements: Achievement[] = [
  {
    category: "Hackathons",
    icon: "Trophy",
    items: [
      {
        title: "Valkey Wallet — Hackathon Project",
        description:
          "Built an enterprise wallet using atomic operations with Valkey, showcasing concurrency handling and Docker deployment.",
      },
    ],
  },
  {
    category: "Open Source",
    icon: "GitBranch",
    items: [
      {
        title: "GitHub Contributions",
        description:
          "Active contributor to open-source projects with focus on enterprise tools and developer utilities.",
      },
    ],
  },
  {
    category: "Enterprise Projects",
    icon: "Building2",
    items: [
      {
        title: "8+ Enterprise Client Engagements",
        description:
          "Successfully delivered enterprise solutions for global companies including BRP, Tata Motors, L&T, Elekta, and ZF Rane.",
      },
      {
        title: "20+ Months of Enterprise Experience",
        description:
          "Extensive experience in automotive, manufacturing, and engineering domains.",
      },
    ],
  },
  {
    category: "Technical Blogs",
    icon: "PenTool",
    items: [
      {
        title: "Technical Writing",
        description:
          "Sharing knowledge on enterprise development, AI integrations, and modern web technologies.",
      },
    ],
  },
  {
    category: "Innovation Awards",
    icon: "Award",
    items: [
      {
        title: "Automation Excellence",
        description:
          "Recognized for innovative workflow automation solutions in enterprise environments.",
      },
    ],
  },
];

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  slug: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Building Enterprise ALM Solutions with Polarion",
    excerpt:
      "A deep dive into customizing Polarion ALM for enterprise workflows, live reports, and process automation.",
    category: "Enterprise",
    readTime: "8 min read",
    date: "2024",
    slug: "enterprise-alm-solutions",
  },
  {
    id: 2,
    title: "Integrating AI into Enterprise Workflows",
    excerpt:
      "How to leverage LLMs, RAG pipelines, and prompt engineering to automate business processes.",
    category: "AI",
    readTime: "10 min read",
    date: "2024",
    slug: "ai-enterprise-workflows",
  },
  {
    id: 3,
    title: "Atomic Operations with Valkey for High-Performance Systems",
    excerpt:
      "Building concurrent, reliable systems using Valkey's atomic transaction capabilities.",
    category: "Backend",
    readTime: "6 min read",
    date: "2024",
    slug: "valkey-atomic-operations",
  },
];

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Project Manager",
    role: "Senior Project Manager",
    company: "Enterprise Client",
    content:
      "Zeeshan delivered exceptional Polarion customization work. His deep understanding of enterprise workflows and ability to automate complex processes significantly improved our team's productivity.",
    rating: 5,
  },
  {
    id: 2,
    name: "Technical Lead",
    role: "Technical Lead",
    company: "Enterprise Client",
    content:
      "Outstanding technical skills in enterprise software development. Zeeshan's work on live reports and form extensions transformed our ALM processes.",
    rating: 5,
  },
  {
    id: 3,
    name: "Engineering Manager",
    role: "Engineering Manager",
    company: "Enterprise Client",
    content:
      "A highly skilled developer who combines strong technical expertise with excellent problem-solving abilities. His AI integration work was particularly impressive.",
    rating: 5,
  },
];

export const githubStats = {
  username: "zeeshan-rgb",
  repositories: 15,
  contributions: 500,
  streak: 30,
  topLanguages: [
    { name: "Java", percentage: 35, color: "#ED8B00" },
    { name: "Python", percentage: 25, color: "#3776AB" },
    { name: "JavaScript", percentage: 20, color: "#F7DF1E" },
    { name: "TypeScript", percentage: 12, color: "#3178C6" },
    { name: "HTML/CSS", percentage: 8, color: "#E34F26" },
  ],
};
