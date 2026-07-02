"use client";

import { motion } from "framer-motion";
import { clients, clientStats, clientDisclaimer } from "@/data/clients";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { Badge } from "@/components/ui/Badge";
import { staggerContainer, staggerItem } from "@/lib/animations";
import {
  Building2,
  Calendar,
  MapPin,
  Clock,
  Factory,
  Globe,
  CheckCircle2,
  Award,
} from "lucide-react";

const statIcons: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />,
  Factory: <Factory className="w-5 h-5" />,
  Globe: <Globe className="w-5 h-5" />,
  CheckCircle2: <CheckCircle2 className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
};

export function Clients() {
  return (
    <section id="clients" className="relative py-32">
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-amber-600/3 rounded-full blur-[150px]" />

      <div className="section-container">
        <SectionHeading
          title="Enterprise Clients & Industry Experience"
          subtitle="Throughout my career, I have contributed to enterprise software development, Polarion ALM customization, workflow automation, live reporting, and digital transformation initiatives for globally recognized organizations."
        />

        {/* Client Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {clients.map((client) => (
            <motion.div key={client.id} variants={staggerItem}>
              <TiltCard maxTilt={8} glowColor="rgba(139, 92, 246, 0.1)">
                <div className="glass-card rounded-2xl p-6 h-full group relative overflow-hidden">
                  {/* Glow border on hover */}
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-violet-500/20" />

                  {/* Company Logo Placeholder */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Building2 className="w-6 h-6 text-violet-400" />
                  </div>

                  {/* Company Name */}
                  <h3 className="text-white font-semibold text-lg mb-1">
                    {client.company}
                  </h3>

                  {/* Industry */}
                  <p className="text-white/40 text-xs mb-3">
                    {client.industry}
                  </p>

                  {/* Duration & Mode */}
                  <div className="flex items-center gap-3 mb-4 text-xs">
                    <span className="flex items-center gap-1 text-white/50">
                      <Clock className="w-3 h-3" />
                      {client.duration}
                    </span>
                    <Badge
                      variant={client.mode === "Remote" ? "glow" : "default"}
                    >
                      <MapPin className="w-3 h-3" />
                      {client.mode}
                    </Badge>
                  </div>

                  {/* Focus Areas */}
                  <div className="space-y-1.5 mb-4">
                    {client.focus.slice(0, 4).map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 text-xs text-white/40"
                      >
                        <span className="w-1 h-1 rounded-full bg-violet-500 mt-1.5 shrink-0" />
                        {item}
                      </div>
                    ))}
                    {client.focus.length > 4 && (
                      <p className="text-xs text-violet-400/60">
                        +{client.focus.length - 4} more
                      </p>
                    )}
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {client.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="outline" className="text-[10px] px-2 py-0.5">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
        >
          {clientStats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-4 text-center"
            >
              <div className="text-violet-400 flex justify-center mb-2">
                {statIcons[stat.icon]}
              </div>
              <p className="text-white font-bold text-lg">{stat.value}</p>
              <p className="text-white/30 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-white/20 text-xs mt-10 max-w-2xl mx-auto italic"
        >
          {clientDisclaimer}
        </motion.p>
      </div>
    </section>
  );
}
