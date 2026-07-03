"use client";

import { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { clients } from "@/data/clients";
import { ClientLogo } from "./ClientLogo";

/** % of the strip scrolled per second (strip = 2x list, loops at -50%). */
const SPEED = 1.7;

export function LogoMarquee() {
  const reducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const progress = useRef(0);
  const x = useMotionValue("0%");

  useAnimationFrame((_, delta) => {
    if (paused || reducedMotion) return;
    progress.current = (progress.current + (SPEED * delta) / 1000) % 50;
    x.set(`-${progress.current}%`);
  });

  if (reducedMotion) {
    return (
      <div className="flex flex-wrap justify-center gap-4">
        {clients.map((client) => (
          <MarqueeItem key={client.id} name={client.company} logo={client.logo} />
        ))}
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-32 z-10 bg-gradient-to-r from-dark-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-32 z-10 bg-gradient-to-l from-dark-950 to-transparent" />

      <motion.div style={{ x }} className="flex w-max gap-4 py-2">
        {[...clients, ...clients].map((client, index) => (
          <MarqueeItem
            key={`${client.id}-${index}`}
            name={client.company}
            logo={client.logo}
            ariaHidden={index >= clients.length}
          />
        ))}
      </motion.div>
    </div>
  );
}

function MarqueeItem({
  name,
  logo,
  ariaHidden,
}: {
  name: string;
  logo?: string;
  ariaHidden?: boolean;
}) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="glass rounded-2xl px-4 py-3 flex items-center gap-3 shrink-0"
    >
      <ClientLogo name={name} logo={logo} size="sm" />
      <span className="text-sm text-white/60 font-medium whitespace-nowrap pr-1">
        {name}
      </span>
    </div>
  );
}
