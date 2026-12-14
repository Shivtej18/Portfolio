import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CurrentlyExploringSection } from "@/components/sections/CurrentlyExploringSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProjectsSection />
      <CapabilitiesSection />
      <ExperienceSection />
      <CurrentlyExploringSection />
      <ContactSection />
    </>
  );
}
