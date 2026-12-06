import React from "react";
import { Award, Bot, Cpu, Network, Sparkles } from "lucide-react";
import { profile as defaultProfile, type ProfileData } from "@/data/profile";
import { SectionHeader } from "@/components/ui/BlueprintChrome";

const pillarIcons = [Bot, Network, Cpu];

export function AiAgenticSection({ profile = defaultProfile }: { profile?: ProfileData }) {
  return (
    <section
      id="ai-agentic"
      className="blueprint-grid relative overflow-hidden border-b border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,var(--accent-soft),transparent_50%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="07 // AI & AGENTIC SYSTEMS"
            title={profile.aiShowcase.headline}
            description={profile.aiShowcase.subheadline}
          />

          {/* Claude Certified Associate Credential Card */}
          <div className="mb-10 flex items-center gap-4 rounded-2xl border border-[var(--accent)]/60 bg-[var(--bg-surface)] px-5 py-4 shadow-[var(--shadow-glow)] lg:mb-14">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <Award className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-[var(--telemetry)] uppercase">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Verified Credential
              </div>
              <div className="font-display text-base font-bold text-[var(--ink-primary)]">
                {profile.aiShowcase.certificationBadge.title}
              </div>
              <div className="font-mono text-xs text-[var(--ink-muted)]">
                {profile.aiShowcase.certificationBadge.issuer} ·{" "}
                {profile.aiShowcase.certificationBadge.date}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {profile.aiShowcase.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx % pillarIcons.length];
            return (
              <article
                key={pillar.id}
                className="flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    {pillar.code}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[var(--ink-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {pillar.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-hairline)] pt-4">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
