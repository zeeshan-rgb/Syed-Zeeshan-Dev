"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/personal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { staggerContainer, staggerItem } from "@/lib/animations";
import {
  Code2,
  Building2,
  Settings2,
  Brain,
  Workflow,
  Lightbulb,
  Layers,
  GraduationCap,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-6 h-6" />,
  Building2: <Building2 className="w-6 h-6" />,
  Settings2: <Settings2 className="w-6 h-6" />,
  Brain: <Brain className="w-6 h-6" />,
  Workflow: <Workflow className="w-6 h-6" />,
  Lightbulb: <Lightbulb className="w-6 h-6" />,
  Layers: <Layers className="w-6 h-6" />,
  GraduationCap: <GraduationCap className="w-6 h-6" />,
};

export function About() {
  return (
    <section id="about" className="relative py-32">
      {/* Background accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-violet-600/5 rounded-full blur-[120px]" />

      <div className="section-container">
        <SectionHeading
          title="About"
          subtitle="Passionate about building enterprise-grade software and AI-powered solutions"
        />

        {/* Bio paragraphs */}
        <div className="max-w-3xl mx-auto mb-20">
          {personalInfo.about.paragraphs.map((paragraph, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-white/50 text-lg leading-relaxed mb-6 last:mb-0"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Expertise Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {personalInfo.about.expertise.map((item, index) => (
            <motion.div key={item.title} variants={staggerItem}>
              <GlassCard className="h-full">
                <div className="text-violet-400 mb-4">
                  {iconMap[item.icon]}
                </div>
                <h3 className="text-white font-semibold mb-2 text-sm">
                  {item.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {item.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
