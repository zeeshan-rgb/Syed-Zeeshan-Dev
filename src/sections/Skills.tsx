"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillCategories } from "@/data/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { staggerContainer, staggerItem } from "@/lib/animations";
import {
  Code2,
  Monitor,
  Server,
  Building2,
  Database,
  Cloud,
  Brain,
  Wrench,
} from "lucide-react";

const categoryIcons: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5" />,
  Monitor: <Monitor className="w-5 h-5" />,
  Server: <Server className="w-5 h-5" />,
  Building2: <Building2 className="w-5 h-5" />,
  Database: <Database className="w-5 h-5" />,
  Cloud: <Cloud className="w-5 h-5" />,
  Brain: <Brain className="w-5 h-5" />,
  Wrench: <Wrench className="w-5 h-5" />,
};

export function Skills() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="skills" className="relative py-32">
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-600/5 rounded-full blur-[120px]" />

      <div className="section-container">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and tools I use to build exceptional software"
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {skillCategories.map((category, index) => (
            <motion.button
              key={category.title}
              onClick={() => setActiveCategory(index)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === index
                  ? "bg-white/10 text-white border border-white/10"
                  : "text-white/40 hover:text-white/60 hover:bg-white/5"
              }`}
            >
              {categoryIcons[category.icon]}
              {category.title}
            </motion.button>
          ))}
        </div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
          >
            {skillCategories[activeCategory].skills.map((skill) => (
              <motion.div key={skill.name} variants={staggerItem}>
                <TiltCard maxTilt={12} glowColor={`${skill.color}25`}>
                  <div className="glass-card rounded-xl p-5 group text-center">
                    {/* Skill icon placeholder */}
                    <div
                      className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center text-2xl font-bold transition-all duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `${skill.color}15`,
                        color: skill.color,
                      }}
                    >
                      {skill.name.charAt(0)}
                    </div>

                    <h3 className="text-white font-medium text-sm">
                      {skill.name}
                    </h3>

                    {/* Glow dot */}
                    <div
                      className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ backgroundColor: skill.color }}
                    />
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
