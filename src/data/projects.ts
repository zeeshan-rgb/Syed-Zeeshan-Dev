export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  technologies: string[];
  github?: string;
  liveDemo?: string;
  caseStudy?: string;
  gradient: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Valkey Wallet",
    subtitle: "Enterprise Wallet with Atomic Operations",
    description:
      "A high-performance enterprise wallet system built using atomic operations with Valkey, ensuring data consistency and reliability for concurrent financial transactions.",
    features: [
      "Atomic Transactions",
      "Concurrency Handling",
      "Docker Deployment",
      "Node.js Backend",
      "Redis/Valkey Integration",
      "Hackathon Project",
    ],
    technologies: ["Node.js", "Valkey", "Redis", "Docker", "TypeScript"],
    github: "https://github.com/zeeshan-rgb",
    gradient: "from-violet-600 via-purple-600 to-indigo-700",
    icon: "Wallet",
  },
  {
    id: 2,
    title: "Polarion Live Reports Framework",
    subtitle: "Interactive Enterprise Reporting",
    description:
      "A comprehensive enterprise reporting framework for Polarion ALM, enabling dynamic, interactive reports with real-time data visualization and workflow integration.",
    features: [
      "Python Integration",
      "Velocity Templates",
      "JavaScript Interactivity",
      "Dynamic Reports",
      "Workflow Integration",
      "Approval Tracking",
    ],
    technologies: ["Python", "Velocity", "JavaScript", "Polarion", "REST APIs"],
    gradient: "from-cyan-600 via-blue-600 to-indigo-700",
    icon: "BarChart3",
  },
  {
    id: 3,
    title: "Polarion Form Extensions",
    subtitle: "Enterprise Form Validation Framework",
    description:
      "An extensible form validation framework for Polarion ALM that enforces business rules, approval logic, and workflow validation across enterprise projects.",
    features: [
      "Dynamic Forms",
      "Business Rules Engine",
      "Approval Logic",
      "Workflow Validation",
      "Custom UI Components",
      "Role-based Access",
    ],
    technologies: ["Java", "JavaScript", "Polarion", "HTML", "CSS"],
    gradient: "from-amber-600 via-orange-600 to-red-700",
    icon: "FileCheck",
  },
  {
    id: 4,
    title: "AI Workflow Automation",
    subtitle: "Enterprise AI Assistant",
    description:
      "An intelligent AI assistant for enterprise workflows, integrating LLMs, knowledge bases, and automation pipelines to streamline business processes.",
    features: [
      "LLM Integration",
      "Workflow Automation",
      "Knowledge Base",
      "Prompt Engineering",
      "RAG Pipeline",
      "API Integration",
    ],
    technologies: [
      "Python",
      "OpenAI",
      "LangChain",
      "Vector DB",
      "REST APIs",
    ],
    github: "https://github.com/zeeshan-rgb",
    gradient: "from-emerald-600 via-teal-600 to-cyan-700",
    icon: "Bot",
  },
];
