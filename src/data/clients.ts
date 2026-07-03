export interface ClientEngagement {
  id: number;
  company: string;
  logo?: string;
  industry: string;
  duration: string;
  mode: "On-site" | "Remote" | "Contract" | "Hybrid";
  focus: string[];
  technologies: string[];
  summary: string;
}

export const clients: ClientEngagement[] = [
  {
    id: 1,
    company: "BRP",
    logo: "/logos/brp.png",
    industry: "Automotive & Powersports",
    duration: "10 Months",
    mode: "Contract",
    focus: [
      "Polarion ALM Development",
      "Enterprise Workflow Automation",
      "Custom Live Reports",
      "Process Automation",
      "Form Extensions",
      "Git Commits to Development, Production & QA Servers",
      "Backend Access & Configuration",
      "Merge Tool Enhancement for Projects",
      "Automated Scripts (Save Hook / Conditions / Functions)",
      "Projects Configurations",
    ],
    technologies: [
      "Polarion",
      "Java",
      "Velocity",
      "JavaScript",
      "REST APIs",
      "Git",
    ],
    summary:
      "Extensive enterprise engagement delivering Polarion ALM customization, workflow automation, live reporting, and process automation for a global powersports leader.",
  },
  {
    id: 2,
    company: "Elekta",
    logo: "/logos/elekta.png",
    industry: "Medical Technology",
    duration: "2 Weeks",
    mode: "On-site",
    focus: [
      "Polarion Configuration",
      "Process Improvements",
      "Custom Macro Development for Live Documents",
    ],
    technologies: ["Polarion", "Velocity", "JavaScript"],
    summary:
      "Rapid-delivery engagement focused on Polarion configuration optimization and custom macro development for a leading radiation therapy company.",
  },
  {
    id: 3,
    company: "Tata Motors",
    logo: "/logos/tata-motors.png",
    industry: "Automotive Manufacturing",
    duration: "1 Month",
    mode: "On-site",
    focus: [
      "Enterprise Development",
      "Polarion Customization",
      "Scripts Development",
    ],
    technologies: ["Polarion", "Java", "JavaScript"],
    summary:
      "Enterprise software development and Polarion customization for one of India's largest automotive manufacturers.",
  },
  {
    id: 4,
    company: "Tata AutoComp Systems",
    logo: "/logos/tata-autocomp.svg",
    industry: "Automotive Components",
    duration: "3 Months",
    mode: "On-site",
    focus: [
      "Workflow Automation (Conditions / Functions)",
      "Advance Scripts",
      "Polarion Development",
      "Live Reports",
      "Custom Macro Development for Live Documents",
      "Configurations of Project",
    ],
    technologies: ["Polarion", "Java", "Velocity", "JavaScript", "REST APIs"],
    summary:
      "Comprehensive workflow automation and Polarion development engagement for a leading automotive component manufacturer.",
  },
  {
    id: 5,
    company: "Larsen & Toubro (L&T)",
    logo: "/logos/lnt.png",
    industry: "Engineering & Construction",
    duration: "1 Month (Ongoing)",
    mode: "Remote",
    focus: [
      "Enterprise ALM Solutions",
      "Data Migration",
      "Process Optimization",
      "Form Extensions",
      "Live Reports (Page Parameters)",
    ],
    technologies: ["Polarion", "Java", "REST APIs", "SQL"],
    summary:
      "Ongoing enterprise ALM solutions engagement including data migration and process optimization for India's largest engineering conglomerate.",
  },
  {
    id: 6,
    company: "Micro System Interface",
    industry: "Electronics & Technology",
    duration: "1 Month (Ongoing)",
    mode: "Remote",
    focus: [
      "Enterprise Software Development",
      "Workflow Automation",
      "Custom Solutions",
    ],
    technologies: ["Polarion", "Java", "JavaScript"],
    summary:
      "Enterprise software development and custom workflow automation solutions for a technology company.",
  },
  {
    id: 7,
    company: "Napino Auto & Electronics",
    logo: "/logos/napino.png",
    industry: "Automotive Electronics",
    duration: "1 Month (Ongoing)",
    mode: "Remote",
    focus: [
      "Polarion Development",
      "Configurations & Customizations",
      "Business Process Automation",
    ],
    technologies: ["Polarion", "Java", "Velocity"],
    summary:
      "Polarion development and business process automation for a leading automotive electronics manufacturer.",
  },
  {
    id: 8,
    company: "ZF Rane",
    logo: "/logos/zf-rane.png",
    industry: "Automotive Engineering",
    duration: "2 Months",
    mode: "Remote",
    focus: [
      "Enterprise Workflow Development",
      "Live Reports",
      "Polarion Extensions",
    ],
    technologies: ["Polarion", "Java", "Velocity", "JavaScript"],
    summary:
      "Enterprise workflow development and Polarion extensions for a joint venture in automotive engineering.",
  },
];

export const clientStats = [
  { label: "Enterprise Client Engagements", value: "8+", icon: "Building2" },
  { label: "Months of Enterprise Experience", value: "20+", icon: "Calendar" },
  {
    label: "Industry Domains",
    value: "Auto, Mfg & Eng",
    icon: "Factory",
  },
  {
    label: "Collaboration Models",
    value: "Remote & On-site",
    icon: "Globe",
  },
  {
    label: "Enterprise Software Solutions",
    value: "Delivered",
    icon: "CheckCircle2",
  },
  { label: "Polarion ALM Specialist", value: "Expert", icon: "Award" },
];

export const clientDisclaimer =
  "Client engagements were delivered as part of professional consulting and enterprise software development assignments through my employer and contractual engagements.";
