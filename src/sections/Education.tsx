"use client";

import { motion } from "framer-motion";
import { education } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { GraduationCap, Calendar } from "lucide-react";

export function Education() {
  return (
    <section className="relative py-32">
      <div className="section-container">
        <SectionHeading
          title="Education"
          subtitle="Academic foundation in computer science"
        />

        <div className="max-w-2xl mx-auto">
          {education.map((edu) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <GlassCard>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-6 h-6 text-violet-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg">
                      {edu.degree}
                    </h3>
                    <p className="text-violet-400 text-sm font-mono mb-1">
                      {edu.institution}
                    </p>
                    <p className="text-white/30 text-xs flex items-center gap-1 mb-3">
                      <Calendar className="w-3 h-3" />
                      {edu.period}
                    </p>
                    <p className="text-white/40 text-sm mb-4">
                      {edu.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {edu.achievements.map((item) => (
                        <span
                          key={item}
                          className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/50 border border-white/5"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
