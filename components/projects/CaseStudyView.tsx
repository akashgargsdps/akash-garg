"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";
import { AsyncMotionBoundary } from "@/components/providers/AsyncMotionBoundary";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import type { ProjectItem } from "@/data/projects";

interface CaseStudyViewProps {
  project: ProjectItem;
  prevProject?: ProjectItem;
  nextProject?: ProjectItem;
}

export function CaseStudyView({
  project,
  prevProject,
  nextProject,
}: CaseStudyViewProps) {
  const prefersReduced = useReducedMotion();

  return (
    <AsyncMotionBoundary>
    <m.article
      initial={prefersReduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="blueprint-grid pb-20 pt-10 sm:pb-24 sm:pt-14"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Projects
        </Link>

        {/* Header */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded bg-[var(--accent-soft)] px-2.5 py-1 font-semibold text-[var(--accent)]">
              {project.period}
            </span>
            <span className="text-[var(--ink-muted)]">{project.domain}</span>
            {project.isPlaceholder && (
              <span className="inline-flex items-center gap-1 rounded bg-[var(--warning-soft)] px-2.5 py-1 font-semibold text-[var(--warning)]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {project.placeholderLabel || "[ADD PROJECT]"}
              </span>
            )}
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 font-mono text-sm text-[var(--accent)]">
            {project.role}
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {project.oneLineSummary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold text-slate-950"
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
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent)]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                GitHub
              </a>
            )}
            {project.isPlaceholder && !project.liveUrl && !project.githubUrl && (
              <span className="rounded-lg border border-[var(--warning)]/40 bg-[var(--warning-soft)] px-3 py-1.5 font-mono text-xs text-[var(--warning)]">
                [ADD LINK] Add Live Demo / GitHub URLs in /data/projects.ts
              </span>
            )}
          </div>
        </header>

        {/* Cover Visual */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]">
          <div className="relative aspect-[16/9]">
            <Image
              src={project.coverImage}
              alt={project.coverAlt}
              width={1200}
              height={750}
              priority
              unoptimized={
                project.coverImage.startsWith("/api/media/") ||
                project.coverImage.startsWith("http")
              }
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Confidentiality Notice */}
        {project.caseStudy.confidentialityNotice && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 font-mono text-xs text-[var(--ink-muted)]">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
            <span>{project.caseStudy.confidentialityNotice}</span>
          </div>
        )}

        {/* Problem & Approach */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
              01 // Problem Context
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
              {project.caseStudy.problem}
            </p>
          </section>

          <section className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[var(--telemetry)] uppercase">
              02 // Verified Results
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {project.caseStudy.results.map((result, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--telemetry)]"
                    aria-hidden="true"
                  />
                  <span>{result}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Approach */}
        <section className="mt-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            03 // Engineering Approach
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            {project.caseStudy.approach.map((step, idx) => (
              <li key={idx} className="flex gap-3">
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                  0{idx + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Architecture Diagram */}
        <section className="mt-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            04 // Generalized Architecture Flow
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
            {project.caseStudy.architectureSummary}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {project.caseStudy.architectureNodes.map((node, idx) => (
              <div
                key={node.id}
                className="relative rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="font-mono text-[10px] text-[var(--accent)] uppercase">
                  STAGE 0{idx + 1} · {node.kind}
                </div>
                <div className="mt-1.5 font-display text-sm font-bold text-[var(--ink-primary)]">
                  {node.label}
                </div>
                <div className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                  {node.sublabel}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="mt-6 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
            05 // Technologies Used
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--ink-secondary)]"
              >
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Case Study Navigation */}
        <nav
          aria-label="Case study pagination"
          className="mt-10 grid gap-4 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent)]"
            >
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous Case Study
              </div>
              <div className="mt-1 font-display text-base font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)]">
                {prevProject.title}
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 text-right transition-colors hover:border-[var(--accent)]"
            >
              <div className="flex items-center justify-end gap-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
                Next Case Study
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </div>
              <div className="mt-1 font-display text-base font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)]">
                {nextProject.title}
              </div>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </m.article>
    </AsyncMotionBoundary>
  );
}
