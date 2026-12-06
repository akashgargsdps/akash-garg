import dynamic from "next/dynamic";
import { HeroSection } from "@/components/sections/HeroSection";
import { ImpactStrip } from "@/components/sections/ImpactStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { AiAgenticSection } from "@/components/sections/AiAgenticSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";

const ExperienceSection = dynamic(() =>
  import("@/components/sections/ExperienceSection").then(
    (m) => m.ExperienceSection
  )
);
const SignatureWorkSection = dynamic(() =>
  import("@/components/sections/SignatureWorkSection").then(
    (m) => m.SignatureWorkSection
  )
);
const ProjectsSection = dynamic(() =>
  import("@/components/sections/ProjectsSection").then((m) => m.ProjectsSection)
);
const SkillsSection = dynamic(() =>
  import("@/components/sections/SkillsSection").then((m) => m.SkillsSection)
);
const ContactSection = dynamic(() =>
  import("@/components/sections/ContactSection").then((m) => m.ContactSection)
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ImpactStrip />
      <AboutSection />
      <ExperienceSection />
      <div className="cv-auto">
        <SignatureWorkSection />
      </div>
      <div className="cv-auto">
        <ProjectsSection />
      </div>
      <div className="cv-auto">
        <SkillsSection />
      </div>
      <div className="cv-auto">
        <AiAgenticSection />
      </div>
      <div className="cv-auto">
        <CredentialsSection />
      </div>
      <div className="cv-auto">
        <ContactSection />
      </div>
    </>
  );
}
