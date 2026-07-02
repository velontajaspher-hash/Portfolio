"use client";

import { BackToTop, CursorGlow, ScrollProgress } from "@/components/portfolio/Chrome";
import { Navigation } from "@/components/portfolio/Navigation";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { SkillsSection } from "@/components/portfolio/Skills";
import { ProjectsSection } from "@/components/portfolio/Projects";
import { UnifiedFooter } from "@/components/portfolio/UnifiedFooter";
import { CyberBackground, CyberRobot } from "./CyberEnvironment";
import { ExperienceSection } from "./Experience";
export function PremiumPortfolio() {
  return (
    <>
      <CyberBackground />
      <ScrollProgress />
      <CursorGlow />
      <Navigation />
      <main id="main-content">
        <Hero />
        <About />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
      </main>
      <UnifiedFooter />
      <BackToTop />
    </>
  );
}
