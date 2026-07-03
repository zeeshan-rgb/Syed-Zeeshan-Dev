import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { About } from "@/sections/About";
import { Testimonials } from "@/sections/Testimonials";

export const metadata: Metadata = {
  title: "About",
  description:
    "Software Engineer specializing in enterprise applications, Polarion ALM development, AI integrations, and workflow automation for global organizations.",
};

export default function AboutPage() {
  return (
    <main className="relative">
      <PageHeader
        eyebrow="Who I Am"
        title="About Me"
        highlight="Me"
        description="Engineering enterprise-grade software, intelligent automation, and AI-powered solutions at the intersection of enterprise systems and emerging technology."
      />
      <About />
      <Testimonials />
    </main>
  );
}
