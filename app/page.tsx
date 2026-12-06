import dynamicImport from "next/dynamic";
import { getPortfolioData } from "@/lib/cms-store";
import { HeroSection } from "@/components/sections/HeroSection";
import { ImpactStrip } from "@/components/sections/ImpactStrip";
import { AboutSection } from "@/components/sections/AboutSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { AiAgenticSection } from "@/components/sections/AiAgenticSection";
import { CredentialsSection } from "@/components/sections/CredentialsSection";

export const dynamic = "force-dynamic";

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
      <SignatureWorkSection profile={profile} />
      <ProjectsSection
        projects={projects}
        header={profile.sectionHeaders?.projects}
      />
      <SkillsSection profile={profile} />
      <AiAgenticSection profile={profile} />
      <CredentialsSection profile={profile} />
      <ContactSection profile={profile} />
    </>
  );
}
