"use client";

import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "glow" | "outline";
  color?: string;
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  color,
  className,
}: BadgeProps) {
  const variants = {
    default: "bg-white/5 text-white/70 border-white/10",
    glow: "bg-violet-500/10 text-violet-300 border-violet-500/20 shadow-sm shadow-violet-500/10",
    outline: "bg-transparent border-white/20 text-white/60",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full border transition-colors duration-300",
        variants[variant],
        className
      )}
      style={color ? { borderColor: `${color}30`, color, backgroundColor: `${color}10` } : undefined}
    >
      {children}
    </span>
  );
}
