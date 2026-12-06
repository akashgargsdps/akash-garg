"use client";

import React, { useEffect, useRef, useState } from "react";
import { Briefcase, ChevronDown } from "lucide-react";
import { profile as defaultProfile, type ProfileData } from "@/data/profile";
import { SectionHeader } from "@/components/ui/BlueprintChrome";

export function ExperienceSection({
  profile = defaultProfile,
}: {
  profile?: ProfileData;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    ups: true,
    "avis-budget": false,
    "cvs-pharmacy": false,
  });

  useEffect(() => {
    const section = sectionRef.current;
    const spine = spineRef.current;
    if (!section || !spine) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      spine.style.transform = "scaleY(1)";
      return;
    }

    let rafId = 0;
    const updateSpine = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.72;
      const total = rect.height * 0.75;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, total)));
      spine.style.transform = `scaleY(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateSpine);
      }
    };

    updateSpine();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-b border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeader
            eyebrow={profile.sectionHeaders?.experience.eyebrow ?? "02 // EXPERIENCE"}
            title={
              profile.sectionHeaders?.experience.title ??
              "Enterprise Delivery Timeline"
            }
            description={
              profile.sectionHeaders?.experience.description ??
              "7+ years at Tata Consultancy Services (IT Analyst, 2019 – Present) delivering mission-critical backend platforms."
            }
          />

          <div className="mb-10 inline-flex items-center gap-2.5 self-start rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-xs text-[var(--ink-secondary)] md:mb-14">
            <Briefcase className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <span>
              {profile.employer} · {profile.employerRole} ({profile.employerTenure})
            </span>
          </div>
        </div>

        <div className="relative pl-6 sm:pl-10">
          {/* Background track spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-[9px] top-2 w-[2px] bg-[var(--border-hairline)] sm:left-[15px]"
          />
          {/* Scroll-drawn active spine (GPU compositor transform only) */}
          <div
            ref={spineRef}
            aria-hidden="true"
            style={{ transform: "scaleY(0)" }}
            className="absolute bottom-2 left-[9px] top-2 w-[2px] origin-top bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)] will-change-transform sm:left-[15px]"
          />

          <div className="space-y-6">
            {profile.experience.map((item) => {
              const isOpen = Boolean(expandedIds[item.id]);
              return (
                <article key={item.id} className="relative">
                  {/* Timeline node marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:-left-10 sm:h-8 sm:w-8 ${
                      isOpen
                        ? "border-[var(--accent)] bg-[var(--bg-surface)] shadow-[0_0_12px_var(--accent-glow)]"
                        : "border-[var(--border-strong)] bg-[var(--bg-canvas)]"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isOpen ? "bg-[var(--accent)]" : "bg-[var(--ink-muted)]"
                      }`}
                    />
                  </span>

                  <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] transition-colors hover:border-[var(--border-strong)]">
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`exp-panel-${item.id}`}
                      className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-7"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                          <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-semibold text-[var(--accent)]">
                            {item.period}
                          </span>
                          <span className="text-[var(--ink-muted)]">
                            {item.domain}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-bold text-[var(--ink-primary)] sm:text-2xl">
                          {item.client} — {item.projectTitle}
                        </h3>
                        <p className="font-mono text-xs text-[var(--ink-secondary)]">
                          {item.role} · {item.employer}
                        </p>
                        <p className="pt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                          {item.summary}
                        </p>
                      </div>

                      <span className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]">
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-[var(--accent)]" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>

                    <div
                      id={`exp-panel-${item.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="border-t border-[var(--border-hairline)] px-5 pb-6 pt-5 sm:px-7">
                          <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {item.highlights.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex gap-3">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {item.stack.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
