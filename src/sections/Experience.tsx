"use client";

import { motion } from "framer-motion";
import { experiences } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Briefcase, MapPin } from "lucide-react";

export function Experience() {
  return (
    <section id="experience" className="relative py-32">
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-indigo-600/5 rounded-full blur-[120px]" />

      <div className="section-container">
        <SectionHeading
          title="Experience"
          subtitle="Professional journey in enterprise software engineering"
        />

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-[22px] md:left-1/2 md:-translate-x-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-violet-500/50 via-purple-500/30 to-transparent" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="relative pl-14 md:pl-0 mb-12 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-3 md:left-1/2 md:-translate-x-1/2 top-2 w-[14px] h-[14px] rounded-full border-2 border-violet-500 bg-dark-950 z-10">
                <div className="absolute inset-1 rounded-full bg-violet-500 animate-pulse" />
              </div>

              {/* Card */}
              <div
                className={`md:w-[calc(50%-40px)] ${
                  index % 2 === 0 ? "md:ml-auto md:pl-8" : "md:mr-auto md:pr-8"
                }`}
              >
                <div className="glass-card rounded-2xl p-6 group">
                  {/* Company header */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5 text-violet-400" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-lg">
                        {exp.company}
                      </h3>
                      <p className="text-violet-400 text-sm font-mono">
                        {exp.role}
                      </p>
                      <div className="flex items-center gap-3 mt-1 text-xs text-white/40">
                        <span>{exp.period}</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="space-y-2 mb-4">
                    {exp.responsibilities.map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-sm text-white/50"
                      >
                        <span className="w-1 h-1 rounded-full bg-violet-500 mt-2 shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="glow" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
