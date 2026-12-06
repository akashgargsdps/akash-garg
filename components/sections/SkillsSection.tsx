"use client";

import React, { useState } from "react";
import { Cpu, Sparkles } from "lucide-react";
import {
  profile as defaultProfile,
  type ProfileData,
  type SkillItem,
} from "@/data/profile";
import { SectionHeader } from "@/components/ui/BlueprintChrome";

export function SkillsSection({ profile = defaultProfile }: { profile?: ProfileData }) {
  const fallbackSkill: SkillItem = {
    name: "Java",
    context: "Primary backend language.",
  };
  const firstGroup = profile.skillGroups[0];
  const initialSkill =
    firstGroup?.items[1] ?? firstGroup?.items[0] ?? fallbackSkill;
  const [activeSkill, setActiveSkill] = useState<{
    group: string;
    item: SkillItem;
  }>({
    group: firstGroup?.category ?? "Core",
    item: initialSkill,
  });

  return (
    <section
      id="skills"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={
            profile.sectionHeaders?.skills.eyebrow ?? "06 // TECHNICAL MATRIX"
          }
          title={
            profile.sectionHeaders?.skills.title ?? "Skills & Architecture Stack"
          }
          description={
            profile.sectionHeaders?.skills.description ??
            "Select or hover any capability chip to inspect how it is applied across enterprise middleware and agentic workflows."
          }
        />

        {/* Live Telemetry Inspector */}
        <div
          aria-live="polite"
          className="mb-8 flex flex-col justify-between gap-3 rounded-xl border border-[var(--accent)]/40 bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:px-6"
        >
          <div className="flex items-start gap-3 sm:items-center">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] sm:mt-0">
              <Cpu className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="font-semibold text-[var(--accent)]">
                  {activeSkill.item.name}
                </span>
                <span className="text-[var(--ink-muted)]">
                  {"//"} {activeSkill.group}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                {activeSkill.item.context}
              </p>
            </div>
          </div>
          <span className="shrink-0 font-mono text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
            INTERACTIVE INSPECTOR
          </span>
        </div>

        {/* Skill Category Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {profile.skillGroups.map((group) => (
            <div
              key={group.id}
              className={`rounded-2xl border p-6 shadow-[var(--shadow-card)] transition-colors ${
                group.highlighted
                  ? "border-[var(--accent)]/60 bg-[linear-gradient(155deg,var(--accent-soft),var(--bg-surface)_55%)] md:col-span-2 lg:col-span-1"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${
                    group.highlighted
                      ? "text-[var(--accent)]"
                      : "text-[var(--ink-muted)]"
                  }`}
                >
                  {group.code}
                </span>
                {group.highlighted && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-950">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    HIGHLIGHTED
                  </span>
                )}
              </div>

              <h3 className="mt-2 font-display text-lg font-bold text-[var(--ink-primary)]">
                {group.category}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                {group.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const isActive = activeSkill.item.name === item.name;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() =>
                        setActiveSkill({ group: group.category, item })
                      }
                      onMouseEnter={() =>
                        setActiveSkill({ group: group.category, item })
                      }
                      onFocus={() =>
                        setActiveSkill({ group: group.category, item })
                      }
                      aria-pressed={isActive}
                      className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-all ${
                        isActive
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--accent)] shadow-[0_0_0_1px_var(--accent-glow)]"
                          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
