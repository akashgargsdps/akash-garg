"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { Briefcase, ChevronDown } from "lucide-react";
import { profile as defaultProfile, type ProfileData } from "@/data/profile";
import { SectionHeader } from "@/components/ui/BlueprintChrome";
import { AsyncMotionBoundary } from "@/components/providers/AsyncMotionBoundary";

export function ExperienceSection({ profile = defaultProfile }: { profile?: ProfileData }) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    ups: true,
    "avis-budget": false,
    "cvs-pharmacy": false,
  });

  useEffect(() => {
    if (prefersReduced || !sectionRef.current || !spineRef.current) return;

    let revertCtx: (() => void) | undefined;
    let cancelled = false;

    const initScrollTimeline = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !sectionRef.current || !spineRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 65%",
              end: "bottom 75%",
              scrub: 0.5,
            },
          }
        );
      }, sectionRef);

      revertCtx = () => ctx.revert();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          observer.disconnect();
          void initScrollTimeline();
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(sectionRef.current);

    return () => {
      cancelled = true;
      observer.disconnect();
      revertCtx?.();
    };
  }, [prefersReduced]);

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <AsyncMotionBoundary>
    <section
      id="experience"
      ref={sectionRef}
      className="border-b border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="02 // EXPERIENCE"
            title="Enterprise Delivery Timeline"
            description="7+ years at Tata Consultancy Services (IT Analyst, 2019 – Present) delivering mission-critical backend platforms."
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
          {/* Scroll-drawn active spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-[9px] top-2 w-[2px] origin-top bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)] sm:left-[15px]"
          />

          <div className="space-y-6">
            {profile.experience.map((item, idx) => {
              const isOpen = Boolean(expandedIds[item.id]);
              return (
                <m.article
                  key={item.id}
                  initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: prefersReduced ? 0 : idx * 0.06 }}
                  className="relative"
                >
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

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          id={`exp-panel-${item.id}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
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
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                </m.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
    </AsyncMotionBoundary>
  );
}
