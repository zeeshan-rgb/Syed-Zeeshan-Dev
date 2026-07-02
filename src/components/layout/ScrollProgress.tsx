"use client";

import { motion } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <motion.div className="fixed top-0 left-0 right-0 z-[100] h-[2px]">
      <motion.div
        className="h-full bg-gradient-to-r from-violet-600 via-cyan-500 to-purple-600 origin-left"
        style={{ scaleX: progress }}
        transition={{ ease: "linear" }}
      />
    </motion.div>
  );
}
