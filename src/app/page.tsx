"use client";

import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { PageLoader } from "@/components/layout/PageLoader";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Clients } from "@/sections/Clients";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Certifications } from "@/sections/Certifications";
import { Education } from "@/sections/Education";
import { Achievements } from "@/sections/Achievements";
import { GitHubSection } from "@/sections/GitHub";
import { Blog } from "@/sections/Blog";
import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";

// Lazy-load heavy client component (custom cursor)
const CustomCursor = dynamic(
  () =>
    import("@/components/layout/CustomCursor").then(
      (mod) => mod.CustomCursor
    ),
  { ssr: false }
);

export default function Home() {
  return (
    <>
      <PageLoader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Clients />
        <Projects />
        <Experience />
        <Certifications />
        <Education />
        <Achievements />
        <GitHubSection />
        <Blog />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
