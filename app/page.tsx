import dynamicImport from "next/dynamic";
import { getPortfolioData } from "@/lib/cms-store";
import { HeroSection } from "@/components/sections/HeroSection";
import { ImpactStrip } from "@/components/sections/ImpactStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { AiAgenticSection } from "@/components/sections/AiAgenticSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";

export const dynamic = "force-dynamic";

const ExperienceSection = dynamicImport(() =>
  import("@/components/sections/ExperienceSection").then(
    (m) => m.ExperienceSection
  )
);
const SignatureWorkSection = dynamicImport(() =>
  import("@/components/sections/SignatureWorkSection").then(
    (m) => m.SignatureWorkSection
  )
);
const ProjectsSection = dynamicImport(() =>
  import("@/components/sections/ProjectsSection").then((m) => m.ProjectsSection)
);
const SkillsSection = dynamicImport(() =>
  import("@/components/sections/SkillsSection").then((m) => m.SkillsSection)
);
const ContactSection = dynamicImport(() =>
  import("@/components/sections/ContactSection").then((m) => m.ContactSection)
);

export default async function HomePage() {
  const { profile, projects } = await getPortfolioData();

  return (
    <>
      <HeroSection profile={profile} />
      <ImpactStrip profile={profile} />
      <AboutSection profile={profile} />
      <ExperienceSection profile={profile} />
      <div className="cv-auto">
        <SignatureWorkSection profile={profile} />
      </div>
      <div className="cv-auto">
        <ProjectsSection projects={projects} />
      </div>
      <div className="cv-auto">
        <SkillsSection profile={profile} />
      </div>
      <div className="cv-auto">
        <AiAgenticSection profile={profile} />
      </div>
      <div className="cv-auto">
        <CredentialsSection profile={profile} />
      </div>
      <div className="cv-auto">
        <ContactSection profile={profile} />
      </div>
    </>
  );
}
