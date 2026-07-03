import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Skills } from "@/sections/Skills";
import { GitHubSection } from "@/sections/GitHub";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Full-stack, enterprise, and AI engineering skills — Java, Python, TypeScript, React, Next.js, Polarion ALM, LangChain, RAG, cloud, and automation tooling.",
};

export default function SkillsPage() {
  return (
    <main className="relative">
      <PageHeader
        eyebrow="What I Work With"
        title="Skills & Technologies"
        highlight="Technologies"
        description="A full-spectrum toolkit spanning programming languages, enterprise platforms, AI systems, databases, and cloud infrastructure."
      />
      <Skills />
      <GitHubSection />
    </main>
  );
}
