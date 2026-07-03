import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Experience } from "@/sections/Experience";
import { Certifications } from "@/sections/Certifications";
import { Education } from "@/sections/Education";
import { Achievements } from "@/sections/Achievements";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional journey — software engineering at Labyrinth Global Solutions, certifications, education, and achievements across enterprise and AI development.",
};

export default function ExperiencePage() {
  return (
    <main className="relative">
      <PageHeader
        eyebrow="My Journey"
        title="Experience & Credentials"
        highlight="Experience"
        description="A track record of enterprise software delivery, Polarion development, and AI-powered solutions — backed by continuous learning."
      />
      <Experience />
      <Certifications />
      <Education />
      <Achievements />
    </main>
  );
}
