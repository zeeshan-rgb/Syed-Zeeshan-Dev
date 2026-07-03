import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Contact } from "@/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch — email, LinkedIn, GitHub, or the contact form. Open to software engineering, AI, and enterprise development opportunities.",
};

export default function ContactPage() {
  return (
    <main className="relative">
      <PageHeader
        eyebrow="Get In Touch"
        title="Let's Build Something"
        highlight="Something"
        description="Have a project, role, or idea in mind? I'd love to hear about it."
      />
      <Contact />
    </main>
  );
}
