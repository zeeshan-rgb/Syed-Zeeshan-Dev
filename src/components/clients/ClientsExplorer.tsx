"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { clients, clientStats, clientDisclaimer } from "@/data/clients";
import type { ClientEngagement } from "@/data/clients";
import { ClientLogo } from "./ClientLogo";
import { LogoMarquee } from "./LogoMarquee";
import { TiltCard } from "@/components/ui/TiltCard";
import { Badge } from "@/components/ui/Badge";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import {
  Search,
  SearchX,
  Clock,
  MapPin,
  ChevronDown,
  Building2,
  Calendar,
  Factory,
  Globe,
  CheckCircle2,
  Award,
} from "lucide-react";
import { cn } from "@/lib/utils";

const MODES = ["All", "Remote", "On-site", "Contract"] as const;
type ModeFilter = (typeof MODES)[number];

const statIcons: Record<string, React.ReactNode> = {
  Building2: <Building2 className="w-5 h-5" />,
  Calendar: <Calendar className="w-5 h-5" />,
  Factory: <Factory className="w-5 h-5" />,
  Globe: <Globe className="w-5 h-5" />,
  CheckCircle2: <CheckCircle2 className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
};

export function ClientsExplorer() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<ModeFilter>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return clients.filter((client) => {
      if (mode !== "All" && client.mode !== mode) return false;
      if (!q) return true;
      const haystack = [
        client.company,
        client.industry,
        client.summary,
        ...client.focus,
        ...client.technologies,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, mode]);

  const clearFilters = () => {
    setQuery("");
    setMode("All");
  };

  return (
    <div className="space-y-12">
      {/* Logo strip */}
      <LogoMarquee />

      {/* Search + filter controls */}
      <div className="glass-strong rounded-2xl p-4 md:p-5 flex flex-col md:flex-row md:items-center gap-4">
        <div className="relative flex-1">
          <label htmlFor="client-search" className="sr-only">
            Search clients, industries, technologies
          </label>
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40"
            aria-hidden="true"
          />
          <input
            id="client-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search clients, industries, technologies..."
            className="w-full rounded-xl bg-white/5 border border-white/10 pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors duration-200 focus:border-violet-500/50 focus:bg-white/[0.07] focus:ring-2 focus:ring-violet-500/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by engagement mode">
          {MODES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMode(item)}
              aria-pressed={mode === item}
              className={cn(
                "px-4 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-all duration-200 border",
                mode === item
                  ? "border-violet-500/50 bg-violet-500/15 text-violet-200 shadow-sm shadow-violet-500/20"
                  : "border-white/10 bg-white/5 text-white/50 hover:text-white/80 hover:border-white/20"
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Result count */}
      <p aria-live="polite" className="text-sm text-white/40 font-mono -mt-6">
        Showing {filtered.length} of {clients.length} engagements
      </p>

      {/* Cards */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((client) => (
            <motion.div
              key={client.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <ClientCard client={client} />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-2xl py-16 px-6 text-center">
          <SearchX className="w-8 h-8 text-white/30 mx-auto mb-4" aria-hidden="true" />
          <p className="text-white/60 mb-1">No engagements match your search.</p>
          <p className="text-white/35 text-sm mb-6">
            Try a different keyword, technology, or clear the filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="px-5 py-2.5 rounded-xl text-sm font-medium cursor-pointer border border-violet-500/40 bg-violet-500/10 text-violet-200 hover:bg-violet-500/20 transition-colors duration-200"
          >
            Clear filters
          </button>
        </div>
      )}

      {/* Stats band */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 pt-4">
        {clientStats.map((stat) => {
          const numeric = stat.value.match(/^(\d+)(\+?)$/);
          return (
            <div key={stat.label} className="glass-card rounded-xl p-4 text-center">
              <div className="text-violet-400 flex justify-center mb-2">
                {statIcons[stat.icon]}
              </div>
              <p className="text-white font-bold text-lg">
                {numeric ? (
                  <AnimatedCounter
                    value={Number(numeric[1])}
                    suffix={numeric[2]}
                    className="text-lg"
                  />
                ) : (
                  stat.value
                )}
              </p>
              <p className="text-white/35 text-xs mt-1">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Disclaimer */}
      <p className="text-center text-white/25 text-xs max-w-2xl mx-auto italic">
        {clientDisclaimer}
      </p>
    </div>
  );
}

function ClientCard({ client }: { client: ClientEngagement }) {
  const [expanded, setExpanded] = useState(false);
  const visibleFocus = expanded ? client.focus : client.focus.slice(0, 4);
  const hiddenCount = client.focus.length - 4;

  return (
    <TiltCard maxTilt={6} glowColor="rgba(139, 92, 246, 0.12)" className="h-full">
      <div className="glass-card rounded-2xl p-6 h-full group relative overflow-hidden">
        {/* Glow border on hover */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-violet-500/25" />

        {/* Header: logo + identity */}
        <div className="flex items-start gap-4 mb-4">
          <ClientLogo name={client.company} logo={client.logo} size="md" />
          <div className="min-w-0">
            <h3 className="text-white font-semibold text-lg leading-tight">
              {client.company}
            </h3>
            <p className="text-white/40 text-xs mt-1">{client.industry}</p>
            <div className="flex flex-wrap items-center gap-2 mt-2 text-xs">
              <span className="flex items-center gap-1 text-white/50">
                <Clock className="w-3 h-3" aria-hidden="true" />
                {client.duration}
              </span>
              <Badge variant={client.mode === "Remote" ? "glow" : "default"}>
                <MapPin className="w-3 h-3" aria-hidden="true" />
                {client.mode}
              </Badge>
            </div>
          </div>
        </div>

        {/* Summary */}
        <p className="text-white/50 text-sm leading-relaxed mb-4">{client.summary}</p>

        {/* Focus areas */}
        <div className="space-y-1.5 mb-4">
          {visibleFocus.map((item) => (
            <div key={item} className="flex items-start gap-2 text-xs text-white/45">
              <span className="w-1 h-1 rounded-full bg-violet-500 mt-1.5 shrink-0" />
              {item}
            </div>
          ))}
          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              className="flex items-center gap-1 text-xs text-violet-400/80 hover:text-violet-300 cursor-pointer transition-colors duration-200 pt-1"
            >
              <ChevronDown
                className={cn(
                  "w-3 h-3 transition-transform duration-200",
                  expanded && "rotate-180"
                )}
                aria-hidden="true"
              />
              {expanded ? "Show less" : `+${hiddenCount} more focus areas`}
            </button>
          )}
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {client.technologies.map((tech) => (
            <Badge key={tech} variant="outline" className="text-[10px] px-2 py-0.5">
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </TiltCard>
  );
}
