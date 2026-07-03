"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
}

/** Cinematic hero header for dedicated pages, rendered over the 3D backdrop. */
export function PageHeader({ eyebrow, title, highlight, description }: PageHeaderProps) {
  const renderTitle = () => {
    if (!highlight || !title.includes(highlight)) {
      return <span className="text-white">{title}</span>;
    }
    const [before, after] = title.split(highlight);
    return (
      <>
        <span className="text-white">{before}</span>
        <span className="gradient-text">{highlight}</span>
        <span className="text-white">{after}</span>
      </>
    );
  };

  return (
    <div className="relative pt-36 md:pt-44 pb-10 overflow-hidden">
      {/* Decorative glow orb */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[32rem] h-64 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none"
      />

      <div className="section-container text-center relative">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-violet-400 uppercase tracking-widest text-sm mb-4"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display text-4xl md:text-6xl font-bold tracking-tight"
        >
          {renderTitle()}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 text-lg text-white/60 max-w-2xl mx-auto leading-relaxed"
          >
            {description}
          </motion.p>
        )}
      </div>
    </div>
  );
}
