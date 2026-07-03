import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Projects } from "@/sections/Projects";
import { Blog } from "@/sections/Blog";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Featured engineering work — Valkey Wallet, Polarion Live Reports Framework, Form Extensions, and AI Workflow Automation projects.",
};

export default function ProjectsPage() {
  return (
    <main className="relative">
      <PageHeader
        eyebrow="Selected Work"
        title="Featured Projects"
        highlight="Projects"
        description="Production systems, enterprise frameworks, and AI-powered tools — built for correctness, concurrency, and scale."
      />
      <Projects />
      <Blog />
    </main>
  );
}
