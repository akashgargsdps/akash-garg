"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import {
  projectCategories,
  projects as defaultProjects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { SectionHeader } from "@/components/ui/BlueprintChrome";
import { AsyncMotionBoundary } from "@/components/providers/AsyncMotionBoundary";

function ProjectCard({ project }: { project: ProjectItem }) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 6,
      ry: (x - 0.5) * 6,
      mx: x * 100,
      my: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });
  };

  return (
    <m.article
      layout
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.28 }}
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: prefersReduced
          ? undefined
          : `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: hovered
          ? "transform 80ms ease-out"
          : "transform 280ms ease-out",
      }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent)]"
    >
      {/* Cursor-follow spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        style={{
          background: `radial-gradient(360px circle at ${tilt.mx}% ${tilt.my}%, var(--accent-soft), transparent 65%)`,
        }}
      />

      {/* Cover Visual */}
      <div className="relative aspect-[16/10] overflow-hidden border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <Image
          src={project.coverImage}
          alt={project.coverAlt}
          width={1200}
          height={750}
          unoptimized={
            project.coverImage.startsWith("/api/media/") ||
            project.coverImage.startsWith("http")
          }
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--ink-primary)]">
            {project.period}
          </span>
          {project.isPlaceholder ? (
            <span className="inline-flex items-center gap-1 rounded-md border border-[var(--warning)]/50 bg-[var(--bg-surface)]/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--warning)]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              {project.placeholderLabel || "[ADD PROJECT]"}
            </span>
          ) : null}
        </div>
        <div className="absolute bottom-2.5 right-3 rounded bg-[var(--bg-surface)]/95 px-2 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
          {project.isPlaceholder ? "[ADD SCREENSHOT]" : "BLUEPRINT VISUAL"}
        </div>
      </div>

      {/* Card Body */}
      <div className="relative z-10 flex flex-1 flex-col p-6">
        <div className="font-mono text-[11px] text-[var(--accent)]">
          {project.role}
        </div>
        <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--ink-primary)]">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
          {project.oneLineSummary}
        </p>

        {/* Key Outcome */}
        <div className="mt-4 rounded-lg border border-[var(--telemetry)]/30 bg-[var(--telemetry-soft)] px-3 py-2 font-mono text-xs text-[var(--telemetry)]">
          <span className="font-semibold">Outcome:</span> {project.keyOutcome}
        </div>

        {/* Tech Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((tag) => (
            <span
              key={tag}
              className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
            >
              {tag}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
              +{project.tech.length - 5}
            </span>
          )}
        </div>

        {/* Action Links — only render Live Demo / GitHub when URL exists */}
        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
          {project.hasCaseStudy && (
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 font-mono text-xs font-semibold text-slate-950 transition-transform hover:brightness-110"
            >
              Case Study
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live Demo
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}

          {project.isPlaceholder && !project.liveUrl && !project.githubUrl && (
            <span className="font-mono text-[11px] text-[var(--warning)]">
              [ADD LINK]
            </span>
          )}
        </div>
      </div>
    </m.article>
  );
}

export function ProjectsSection({
  projects = defaultProjects,
  header,
}: {
  projects?: ProjectItem[];
  header?: { eyebrow: string; title: string; description: string };
}) {
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered = useMemo(() => {
    if (selected === "All") return projects;
    return projects.filter((p) => p.categories.includes(selected));
  }, [projects, selected]);

  return (
    <AsyncMotionBoundary>
    <section
      id="projects"
      className="border-b border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={header?.eyebrow ?? "05 // PROJECTS & CASE STUDIES"}
            title={
              header?.title ?? "Selected Systems & Generalized Case Studies"
            }
            description={
              header?.description ??
              "Enterprise case studies omit confidential system names and secrets. Personal/AI slots are clearly marked for your upcoming repositories."
            }
          />

          {/* Filter Chips */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-10 flex flex-wrap gap-2 lg:mb-14"
          >
            {projectCategories.map((category) => {
              const active = selected === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(category)}
                  className={`relative rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                    active
                      ? "text-slate-950"
                      : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:text-[var(--ink-primary)]"
                  }`}
                >
                  {active && (
                    <m.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <m.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </AnimatePresence>
        </m.div>
      </div>
    </section>
    </AsyncMotionBoundary>
  );
}
