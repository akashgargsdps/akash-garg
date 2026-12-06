import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPortfolioData } from "@/lib/cms-store";
import { CaseStudyView } from "@/components/projects/CaseStudyView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { projects } = await getPortfolioData();
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.oneLineSummary,
    openGraph: {
      title: project.title,
      description: project.oneLineSummary,
      images: [project.coverImage],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { projects } = await getPortfolioData();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const prevProject = index > 0 ? projects[index - 1] : undefined;
  const nextProject =
    index < projects.length - 1 ? projects[index + 1] : undefined;

  return (
    <CaseStudyView
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
