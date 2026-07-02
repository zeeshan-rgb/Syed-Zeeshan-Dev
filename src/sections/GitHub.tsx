"use client";

import { motion } from "framer-motion";
import { githubStats } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { GlassCard } from "@/components/ui/GlassCard";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { GitCommit, Flame, FolderGit2, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export function GitHubSection() {
  return (
    <section id="github" className="relative py-32">
      <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-green-600/3 rounded-full blur-[120px]" />

      <div className="section-container">
        <SectionHeading
          title="GitHub"
          subtitle="Open source contributions and coding activity"
        />

        {/* Stats Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl mx-auto mb-12"
        >
          <motion.div variants={staggerItem}>
            <GlassCard className="text-center p-8">
              <FolderGit2 className="w-6 h-6 text-violet-400 mx-auto mb-3" />
              <div className="text-3xl font-display font-bold text-white mb-1">
                <AnimatedCounter value={githubStats.repositories} suffix="+" />
              </div>
              <p className="text-white/40 text-sm">Repositories</p>
            </GlassCard>
          </motion.div>

          <motion.div variants={staggerItem}>
            <GlassCard className="text-center p-8">
              <GitCommit className="w-6 h-6 text-cyan-400 mx-auto mb-3" />
              <div className="text-3xl font-display font-bold text-white mb-1">
                <AnimatedCounter value={githubStats.contributions} suffix="+" />
              </div>
              <p className="text-white/40 text-sm">Contributions</p>
            </GlassCard>
          </motion.div>

          <motion.div variants={staggerItem}>
            <GlassCard className="text-center p-8">
              <Flame className="w-6 h-6 text-amber-400 mx-auto mb-3" />
              <div className="text-3xl font-display font-bold text-white mb-1">
                <AnimatedCounter value={githubStats.streak} suffix=" days" />
              </div>
              <p className="text-white/40 text-sm">Streak</p>
            </GlassCard>
          </motion.div>
        </motion.div>

        {/* Top Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-10"
        >
          <h3 className="text-white/70 text-sm font-semibold mb-6 text-center uppercase tracking-wider">
            Top Languages
          </h3>
          <div className="space-y-4">
            {githubStats.topLanguages.map((lang) => (
              <div key={lang.name} className="flex items-center gap-4">
                <span className="text-sm text-white/60 w-24 text-right">
                  {lang.name}
                </span>
                <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: lang.color }}
                  />
                </div>
                <span className="text-sm text-white/40 w-12">
                  {lang.percentage}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contribution Heatmap Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="glass-card rounded-2xl p-6 text-center">
            <div className="grid grid-cols-52 gap-[2px] mb-4 justify-center max-w-full overflow-hidden">
              {Array.from({ length: 364 }).map((_, i) => {
                const intensity = Math.random();
                let bg = "bg-white/3";
                if (intensity > 0.8) bg = "bg-emerald-500/80";
                else if (intensity > 0.6) bg = "bg-emerald-500/50";
                else if (intensity > 0.4) bg = "bg-emerald-500/30";
                else if (intensity > 0.25) bg = "bg-emerald-500/15";
                return (
                  <div
                    key={i}
                    className={`w-[10px] h-[10px] rounded-[2px] ${bg}`}
                  />
                );
              })}
            </div>
            <a
              href={`https://github.com/${githubStats.username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-violet-400 hover:text-violet-300 transition-colors"
            >
              <FaGithub className="w-4 h-4" />
              View Full Profile
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
