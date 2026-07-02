export interface Skill {
  name: string;
  icon: string;
  color: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
  gradient: string;
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: "Code2",
    gradient: "from-violet-500 to-purple-600",
    skills: [
      { name: "Java", icon: "FaJava", color: "#ED8B00" },
      { name: "Python", icon: "FaPython", color: "#3776AB" },
      { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
      { name: "TypeScript", icon: "SiTypescript", color: "#3178C6" },
      { name: "SQL", icon: "FaDatabase", color: "#336791" },
      { name: "HTML", icon: "FaHtml5", color: "#E34F26" },
      { name: "CSS", icon: "FaCss3Alt", color: "#1572B6" },
    ],
  },
  {
    title: "Frontend",
    icon: "Monitor",
    gradient: "from-cyan-500 to-blue-600",
    skills: [
      { name: "React", icon: "FaReact", color: "#61DAFB" },
      { name: "Next.js", icon: "SiNextdotjs", color: "#ffffff" },
      { name: "Tailwind", icon: "SiTailwindcss", color: "#06B6D4" },
      { name: "Framer Motion", icon: "SiFramer", color: "#0055FF" },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    gradient: "from-green-500 to-emerald-600",
    skills: [
      { name: "Node.js", icon: "FaNodeJs", color: "#339933" },
      { name: "Express", icon: "SiExpress", color: "#ffffff" },
    ],
  },
  {
    title: "Enterprise",
    icon: "Building2",
    gradient: "from-amber-500 to-orange-600",
    skills: [
      { name: "Polarion ALM", icon: "FaCogs", color: "#FF6B35" },
      { name: "Velocity", icon: "FaBolt", color: "#FF9500" },
      { name: "REST APIs", icon: "FaPlug", color: "#4CAF50" },
      { name: "Workflow Automation", icon: "FaSitemap", color: "#2196F3" },
    ],
  },
  {
    title: "Database",
    icon: "Database",
    gradient: "from-rose-500 to-pink-600",
    skills: [
      { name: "MySQL", icon: "SiMysql", color: "#4479A1" },
      { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169E1" },
      { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
      { name: "Redis", icon: "SiRedis", color: "#DC382D" },
      { name: "Valkey", icon: "FaDatabase", color: "#7C3AED" },
    ],
  },
  {
    title: "Cloud",
    icon: "Cloud",
    gradient: "from-sky-500 to-indigo-600",
    skills: [
      { name: "AWS", icon: "FaAws", color: "#FF9900" },
      { name: "Azure", icon: "SiMicrosoftazure", color: "#0078D4" },
      { name: "Docker", icon: "FaDocker", color: "#2496ED" },
      { name: "GitHub Actions", icon: "SiGithubactions", color: "#2088FF" },
    ],
  },
  {
    title: "AI",
    icon: "Brain",
    gradient: "from-fuchsia-500 to-violet-600",
    skills: [
      { name: "OpenAI", icon: "SiOpenai", color: "#412991" },
      { name: "Claude", icon: "FaRobot", color: "#D4A574" },
      { name: "Gemini", icon: "FaGoogle", color: "#4285F4" },
      { name: "LangChain", icon: "SiLangchain", color: "#1C3C3C" },
      { name: "Vector DBs", icon: "FaVectorSquare", color: "#8B5CF6" },
      { name: "RAG", icon: "FaSearch", color: "#10B981" },
      { name: "Prompt Engineering", icon: "FaPen", color: "#EC4899" },
      { name: "AI Automation", icon: "FaMagic", color: "#F59E0B" },
    ],
  },
  {
    title: "Tools",
    icon: "Wrench",
    gradient: "from-slate-400 to-zinc-600",
    skills: [
      { name: "Git", icon: "FaGitAlt", color: "#F05032" },
      { name: "GitHub", icon: "FaGithub", color: "#ffffff" },
      { name: "VS Code", icon: "SiVisualstudiocode", color: "#007ACC" },
      { name: "Cursor", icon: "FaMousePointer", color: "#00D4FF" },
      { name: "Postman", icon: "SiPostman", color: "#FF6C37" },
      { name: "Linux", icon: "FaLinux", color: "#FCC624" },
    ],
  },
];
