"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Hero } from "@/sections/Hero";
import { LogoMarquee } from "@/components/clients/LogoMarquee";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem } from "@/lib/animations";
import {
  User,
  Cpu,
  Building2,
  FolderGit2,
  Briefcase,
  Mail,
  ArrowRight,
} from "lucide-react";

const exploreCards = [
  {
    name: "About",
    href: "/about",
    icon: User,
    description: "Who I am, what drives me, and how I approach engineering.",
  },
  {
    name: "Skills",
    href: "/skills",
    icon: Cpu,
    description: "Languages, frameworks, AI systems, and enterprise platforms.",
  },
  {
    name: "Clients",
    href: "/clients",
    icon: Building2,
    description: "Enterprise engagements — BRP, Tata, L&T, Elekta, ZF Rane & more.",
  },
  {
    name: "Projects",
    href: "/projects",
    icon: FolderGit2,
    description: "Featured work across wallets, live reports, and AI automation.",
  },
  {
    name: "Experience",
    href: "/experience",
    icon: Briefcase,
    description: "Professional journey, certifications, education, achievements.",
  },
  {
    name: "Contact",
    href: "/contact",
    icon: Mail,
    description: "Let's talk about your next project or opportunity.",
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Explore the portfolio */}
      <section id="explore" className="relative py-32">
        <div className="section-container">
          <SectionHeading
            title="Explore"
            subtitle="Everything lives on its own page now — dive into the area that interests you most."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {exploreCards.map((card) => (
              <motion.div key={card.name} variants={staggerItem}>
                <Link
                  href={card.href}
                  className="glass-card rounded-2xl p-6 h-full group relative overflow-hidden flex flex-col cursor-pointer block"
                >
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-violet-500/25" />

                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/10 flex items-center justify-center mb-4">
                    <card.icon className="w-6 h-6 text-violet-400" aria-hidden="true" />
                  </div>

                  <h3 className="text-white font-semibold text-lg mb-2">
                    {card.name}
                  </h3>
                  <p className="text-white/45 text-sm leading-relaxed mb-4 flex-1">
                    {card.description}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-sm text-violet-400 group-hover:text-violet-300 group-hover:gap-2.5 transition-all duration-300">
                    View
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="relative py-16">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="font-mono text-violet-400 uppercase tracking-widest text-sm mb-2">
              Trusted by enterprise teams
            </p>
            <Link
              href="/clients"
              className="text-white/40 hover:text-white/70 text-sm transition-colors duration-300 inline-flex items-center gap-1.5"
            >
              See all client engagements
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
        <LogoMarquee />
      </section>

      {/* Final CTA */}
      <section className="relative py-24">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-strong rounded-3xl px-6 py-16 md:p-16 text-center relative overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-violet-600/15 rounded-full blur-[100px] pointer-events-none"
            />
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              <span className="text-white">Have a project in </span>
              <span className="gradient-text">mind?</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto mb-8">
              From enterprise Polarion solutions to AI-powered automation — let&apos;s
              build something exceptional together.
            </p>
            <MagneticButton variant="primary" size="lg" href="/contact">
              Get In Touch
              <ArrowRight className="w-5 h-5" />
            </MagneticButton>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
