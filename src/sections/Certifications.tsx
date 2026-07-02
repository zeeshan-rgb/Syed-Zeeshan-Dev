"use client";

import { motion } from "framer-motion";
import { certifications } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { Award, Brain, Cloud, ExternalLink } from "lucide-react";

const certIcons: Record<string, React.ReactNode> = {
  Award: <Award className="w-8 h-8" />,
  Brain: <Brain className="w-8 h-8" />,
  Cloud: <Cloud className="w-8 h-8" />,
};

export function Certifications() {
  return (
    <section className="relative py-32">
      <div className="absolute top-0 left-1/3 w-64 h-64 bg-amber-600/3 rounded-full blur-[120px]" />

      <div className="section-container">
        <SectionHeading
          title="Certifications"
          subtitle="Professional certifications and credentials"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
        >
          {certifications.map((cert) => (
            <motion.div key={cert.id} variants={staggerItem}>
              <GlassCard className="text-center h-full group">
                {/* Icon */}
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform duration-300">
                  {certIcons[cert.icon]}
                </div>

                <h3 className="text-white font-semibold mb-1">
                  {cert.title}
                </h3>
                <p className="text-white/40 text-sm mb-2">{cert.issuer}</p>
                <p className="text-violet-400/60 text-xs font-mono">
                  {cert.date}
                </p>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-violet-400 hover:text-violet-300 mt-3 transition-colors"
                  >
                    View Credential
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
