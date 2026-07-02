"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { achievements } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { staggerContainer, staggerItem } from "@/lib/animations";
import {
  Trophy,
  GitBranch,
  Building2,
  PenTool,
  Award,
} from "lucide-react";

const achievementIcons: Record<string, React.ReactNode> = {
  Trophy: <Trophy className="w-5 h-5" />,
  GitBranch: <GitBranch className="w-5 h-5" />,
  Building2: <Building2 className="w-5 h-5" />,
  PenTool: <PenTool className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
};

export function Achievements() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="achievements" className="relative py-32">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-600/3 rounded-full blur-[120px]" />

      <div className="section-container">
        <SectionHeading
          title="Achievements"
          subtitle="Milestones, contributions, and recognition"
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {achievements.map((achievement, index) => (
            <motion.button
              key={achievement.category}
              onClick={() => setActiveTab(index)}
              whileHover={{ y: -2 }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${
                activeTab === index
                  ? "bg-white/10 text-white border border-white/10"
                  : "text-white/40 hover:text-white/60 hover:bg-white/5"
              }`}
            >
              {achievementIcons[achievement.icon]}
              {achievement.category}
            </motion.button>
          ))}
        </div>

        {/* Achievement Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto"
          >
            {achievements[activeTab].items.map((item) => (
              <motion.div key={item.title} variants={staggerItem}>
                <GlassCard className="h-full">
                  <div className="text-violet-400 mb-3">
                    {achievementIcons[achievements[activeTab].icon]}
                  </div>
                  <h3 className="text-white font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
