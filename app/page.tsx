import { NavHeader } from "@/components/nav-header";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { TechStackSection } from "@/components/tech-stack-section";
import { ProjectsSection } from "@/components/project-section";
import Work from "@/components/work";
import { AchievementsSection } from "@/components/win";
import { WorkExperienceSection } from "@/components/WorkExperienceSection";

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <NavHeader />
      <HeroSection />
      <section id="about">
        <AboutSection />
      </section>
    
      <section id="techstack">
        <TechStackSection />
      </section>
      <WorkExperienceSection />
        <Work />
        <AchievementsSection />
         <section id="projects">
        <ProjectsSection />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
    </div>
  );
}