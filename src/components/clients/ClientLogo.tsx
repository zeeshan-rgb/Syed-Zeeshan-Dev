"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ClientLogoProps {
  name: string;
  logo?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles = {
  sm: "h-10 w-28",
  md: "h-14 w-36",
  lg: "h-16 w-44",
};

const initialsOf = (name: string) =>
  name
    .replace(/\(.*?\)/g, "")
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

export function ClientLogo({ name, logo, size = "md", className }: ClientLogoProps) {
  const [failed, setFailed] = useState(false);
  const showImage = logo && !failed;

  return (
    <div
      className={cn(
        "shrink-0 rounded-xl flex items-center justify-center overflow-hidden select-none",
        showImage
          ? "bg-white/95 p-2 shadow-sm shadow-black/20"
          : "bg-gradient-to-br from-violet-500/20 to-cyan-500/10 border border-white/10",
        sizeStyles[size],
        className
      )}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo}
          alt={`${name} logo`}
          loading="lazy"
          draggable={false}
          onError={() => setFailed(true)}
          className="max-h-full max-w-full object-contain"
        />
      ) : (
        <span
          aria-label={`${name} logo placeholder`}
          className="font-display font-bold text-lg gradient-text tracking-wider"
        >
          {initialsOf(name)}
        </span>
      )}
    </div>
  );
}
