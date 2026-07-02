"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  gradient?: boolean;
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  title,
  subtitle,
  gradient = true,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-16 md:mb-20",
        align === "center" && "text-center",
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
      >
        {/* Decorative line */}
        <div
          className={cn(
            "flex items-center gap-4 mb-6",
            align === "center" && "justify-center"
          )}
        >
          <div className="h-px w-8 bg-gradient-to-r from-transparent to-violet-500/50" />
          <span className="text-violet-400 text-sm font-mono tracking-wider uppercase">
            {title}
          </span>
          <div className="h-px w-8 bg-gradient-to-l from-transparent to-violet-500/50" />
        </div>

        <h2
          className={cn(
            "text-3xl md:text-4xl lg:text-5xl font-display font-bold tracking-tight",
            gradient ? "gradient-text" : "text-white"
          )}
        >
          {title}
        </h2>
      </motion.div>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={cn(
            "mt-4 text-lg text-white/50 max-w-2xl",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
