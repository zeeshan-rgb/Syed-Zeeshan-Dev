import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClientsExplorer } from "@/components/clients/ClientsExplorer";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Enterprise client engagements — Polarion ALM customization, workflow automation, and live reporting for BRP, Elekta, Tata Motors, L&T, ZF Rane, and more.",
};

export default function ClientsPage() {
  return (
    <main className="relative">
      <PageHeader
        eyebrow="Enterprise Engagements"
        title="Clients I've Worked With"
        highlight="Clients"
        description="Enterprise software development, Polarion ALM customization, workflow automation, and digital transformation for globally recognized organizations across automotive, manufacturing, engineering, and medical domains."
      />
      <div className="relative py-12 md:py-16">
        <div className="section-container">
          <ClientsExplorer />
        </div>
      </div>
    </main>
  );
}
