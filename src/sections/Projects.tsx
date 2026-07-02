"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { staggerContainer, staggerItem } from "@/lib/animations";
import {
  ExternalLink,
  BookOpen,
  Wallet,
  BarChart3,
  FileCheck,
  Bot,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projectIcons: Record<string, React.ReactNode> = {
  Wallet: <Wallet className="w-8 h-8" />,
  BarChart3: <BarChart3 className="w-8 h-8" />,
  FileCheck: <FileCheck className="w-8 h-8" />,
  Bot: <Bot className="w-8 h-8" />,
};

export function Projects() {
  return (
    <section id="projects" className="relative py-32">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[150px]" />

      <div className="section-container">
        <SectionHeading
          title="Featured Projects"
          subtitle="Showcasing enterprise solutions and innovative applications"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {projects.map((project) => (
            <motion.div key={project.id} variants={staggerItem}>
              <div className="glass-card rounded-2xl overflow-hidden group h-full">
                {/* Project preview area */}
                <div
                  className={`relative h-48 bg-gradient-to-br ${project.gradient} p-8 flex items-center justify-center overflow-hidden`}
                >
                  {/* Animated grid */}
                  <div className="absolute inset-0 grid-pattern opacity-20" />

                  {/* Icon */}
                  <motion.div
                    className="text-white/80"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    {projectIcons[project.icon]}
                  </motion.div>

                  {/* Floating elements */}
                  <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-white/5 blur-xl group-hover:scale-150 transition-transform duration-700" />
                  <div className="absolute bottom-4 left-4 w-16 h-16 rounded-full bg-white/5 blur-xl group-hover:scale-150 transition-transform duration-700 delay-100" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {project.title}
                  </h3>
                  <p className="text-violet-400 text-sm mb-3 font-mono">
                    {project.subtitle}
                  </p>
                  <p className="text-white/40 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.features.map((feature) => (
                      <Badge key={feature} variant="default" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="glow" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-white/50 hover:text-white transition-colors duration-300"
                      >
                        <FaGithub className="w-4 h-4" />
                        Code
                      </a>
                    )}
                    {project.liveDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-white/50 hover:text-white transition-colors duration-300"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Demo
                      </a>
                    )}
                    <span className="flex items-center gap-1.5 text-sm text-white/30 cursor-default">
                      <BookOpen className="w-4 h-4" />
                      Case Study
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
