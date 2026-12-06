"use client";

import React from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { AwardItem, ProfileData, SectionHeaderConfig } from "@/data/profile";
import {
  inputCls,
  labelCls,
  SectionHeaderEditor,
} from "@/components/admin/AdminEditors";

const DEFAULT_HEADERS = {
  about: {
    eyebrow: "01 // ABOUT",
    title: "Backend Craft Meets Enterprise Integration & Agentic AI",
    description: "",
  },
  experience: {
    eyebrow: "02 // EXPERIENCE",
    title: "Enterprise Delivery Timeline",
    description: "",
  },
  projects: {
    eyebrow: "05 // PROJECTS & CASE STUDIES",
    title: "Selected Systems & Generalized Case Studies",
    description: "",
  },
  skills: {
    eyebrow: "06 // TECHNICAL MATRIX",
    title: "Skills & Architecture Stack",
    description: "",
  },
  credentials: {
    eyebrow: "08 // AWARDS, CERTIFICATIONS & EDUCATION",
    title: "Recognition & Academic Foundation",
    description: "",
  },
  contact: {
    eyebrow: "09 // CONTACT",
    title: "Initiate a Conversation",
    description: "",
  },
};

function updateHeader(
  profile: ProfileData,
  key: keyof NonNullable<ProfileData["sectionHeaders"]>,
  nextHeader: SectionHeaderConfig
): ProfileData {
  return {
    ...profile,
    sectionHeaders: {
      about: profile.sectionHeaders?.about ?? DEFAULT_HEADERS.about,
      experience:
        profile.sectionHeaders?.experience ?? DEFAULT_HEADERS.experience,
      projects: profile.sectionHeaders?.projects ?? DEFAULT_HEADERS.projects,
      skills: profile.sectionHeaders?.skills ?? DEFAULT_HEADERS.skills,
      credentials:
        profile.sectionHeaders?.credentials ?? DEFAULT_HEADERS.credentials,
      contact: profile.sectionHeaders?.contact ?? DEFAULT_HEADERS.contact,
      [key]: nextHeader,
    },
  };
}

export function AboutMetricsEditor({
  profile,
  onChange,
}: {
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
}) {
  const highlights = profile.aboutHighlights ?? [
    { label: "Domains", value: "Logistics, Connected Car, Healthcare" },
    { label: "Leadership", value: "Led 7–8 Devs · Mentored 4–5 Juniors" },
    { label: "AI Credential", value: "Claude Certified Associate", accent: true },
  ];

  const moveMetric = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= profile.impactMetrics.length) return;
    const next = [...profile.impactMetrics];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange({ ...profile, impactMetrics: next });
  };

  return (
    <div className="space-y-6">
      <SectionHeaderEditor
        title="About Section Heading"
        value={profile.sectionHeaders?.about ?? DEFAULT_HEADERS.about}
        onChange={(next) => onChange(updateHeader(profile, "about", next))}
      />

      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <h3 className="font-display text-base font-bold">About Story</h3>
        <div>
          <label className={labelCls}>
            Story Paragraphs (blank line separates paragraphs)
          </label>
          <textarea
            rows={6}
            value={profile.aboutStory.join("\n\n")}
            onChange={(e) =>
              onChange({
                ...profile,
                aboutStory: e.target.value
                  .split(/\n\s*\n/)
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
            className={inputCls}
          />
        </div>

        {/* Highlight Cards */}
        <div className="space-y-3 border-t border-[var(--border-hairline)] pt-4">
          <div className="flex items-center justify-between">
            <h4 className="font-mono text-xs font-semibold text-[var(--accent)] uppercase">
              About Highlight Cards
            </h4>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...profile,
                  aboutHighlights: [
                    ...highlights,
                    { label: "Focus", value: "New highlight" },
                  ],
                })
              }
              className="inline-flex items-center gap-1 rounded bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
              Add Highlight
            </button>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {highlights.map((card, idx) => (
              <div
                key={idx}
                className="space-y-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                    CARD 0{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...profile,
                        aboutHighlights: highlights.filter((_, i) => i !== idx),
                      })
                    }
                    aria-label="Remove highlight card"
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <input
                  type="text"
                  value={card.label}
                  onChange={(e) => {
                    const next = [...highlights];
                    next[idx] = { ...card, label: e.target.value };
                    onChange({ ...profile, aboutHighlights: next });
                  }}
                  placeholder="Label"
                  className={inputCls}
                />
                <input
                  type="text"
                  value={card.value}
                  onChange={(e) => {
                    const next = [...highlights];
                    next[idx] = { ...card, value: e.target.value };
                    onChange({ ...profile, aboutHighlights: next });
                  }}
                  placeholder="Value"
                  className={inputCls}
                />
                <label className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--ink-secondary)]">
                  <input
                    type="checkbox"
                    checked={Boolean(card.accent)}
                    onChange={(e) => {
                      const next = [...highlights];
                      next[idx] = { ...card, accent: e.target.checked };
                      onChange({ ...profile, aboutHighlights: next });
                    }}
                  />
                  Emerald badge accent
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Impact Metrics */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold">
            Impact Strip Metrics
          </h3>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...profile,
                impactMetrics: [
                  ...profile.impactMetrics,
                  {
                    id: `metric-${Date.now()}`,
                    value: 10,
                    suffix: "+",
                    label: "New Metric",
                    detail: "Brief context",
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-semibold text-slate-950"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Metric
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profile.impactMetrics.map((metric, idx) => (
            <div
              key={metric.id}
              className="space-y-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                  METRIC 0{idx + 1}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveMetric(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move metric left"
                    className="rounded p-1 text-[var(--ink-muted)] disabled:opacity-30"
                  >
                    <ArrowUp className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveMetric(idx, 1)}
                    disabled={idx === profile.impactMetrics.length - 1}
                    aria-label="Move metric right"
                    className="rounded p-1 text-[var(--ink-muted)] disabled:opacity-30"
                  >
                    <ArrowDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                  {profile.impactMetrics.length > 1 && (
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          ...profile,
                          impactMetrics: profile.impactMetrics.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      aria-label="Delete metric"
                      className="rounded p-1 text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className={labelCls}>Value</label>
                  <input
                    type="number"
                    value={metric.value}
                    onChange={(e) => {
                      const next = [...profile.impactMetrics];
                      next[idx] = {
                        ...metric,
                        value: Number(e.target.value) || 0,
                      };
                      onChange({ ...profile, impactMetrics: next });
                    }}
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Suffix</label>
                  <input
                    type="text"
                    value={metric.suffix}
                    onChange={(e) => {
                      const next = [...profile.impactMetrics];
                      next[idx] = { ...metric, suffix: e.target.value };
                      onChange({ ...profile, impactMetrics: next });
                    }}
                    className={inputCls}
                  />
                </div>
              </div>
              <div>
                <label className={labelCls}>Label</label>
                <input
                  type="text"
                  value={metric.label}
                  onChange={(e) => {
                    const next = [...profile.impactMetrics];
                    next[idx] = { ...metric, label: e.target.value };
                    onChange({ ...profile, impactMetrics: next });
                  }}
                  className={inputCls}
                />
              </div>
              <div>
                <label className={labelCls}>Detail</label>
                <input
                  type="text"
                  value={metric.detail}
                  onChange={(e) => {
                    const next = [...profile.impactMetrics];
                    next[idx] = { ...metric, detail: e.target.value };
                    onChange({ ...profile, impactMetrics: next });
                  }}
                  className={inputCls}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ExperienceEditor({
  profile,
  onChange,
}: {
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
}) {
  const moveExp = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= profile.experience.length) return;
    const next = [...profile.experience];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange({ ...profile, experience: next });
  };

  return (
    <div className="space-y-6">
      <SectionHeaderEditor
        title="Experience Section Heading"
        value={profile.sectionHeaders?.experience ?? DEFAULT_HEADERS.experience}
        onChange={(next) =>
          onChange(updateHeader(profile, "experience", next))
        }
      />

      <button
        type="button"
        onClick={() =>
          onChange({
            ...profile,
            experience: [
              ...profile.experience,
              {
                id: `exp-${Date.now()}`,
                client: "Client Name",
                domain: "Domain",
                projectTitle: "Project / Platform Title",
                role: "Senior Java Developer",
                period: "2026 – Present",
                employer: profile.employer,
                summary: "Role summary.",
                highlights: ["Key achievement"],
                stack: ["Java", "Spring Boot"],
              },
            ],
          })
        }
        className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-slate-950"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add Experience Entry
      </button>

      {profile.experience.map((exp, idx) => (
        <div
          key={exp.id}
          className="space-y-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-bold">
              {exp.client} — {exp.projectTitle}
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => moveExp(idx, -1)}
                disabled={idx === 0}
                aria-label="Move experience up"
                className="rounded border border-[var(--border-hairline)] p-1.5 text-[var(--ink-muted)] disabled:opacity-30"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => moveExp(idx, 1)}
                disabled={idx === profile.experience.length - 1}
                aria-label="Move experience down"
                className="rounded border border-[var(--border-hairline)] p-1.5 text-[var(--ink-muted)] disabled:opacity-30"
              >
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...profile,
                    experience: profile.experience.filter((_, i) => i !== idx),
                  })
                }
                className="inline-flex items-center gap-1 font-mono text-xs text-red-400 hover:underline"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className={labelCls}>Client</label>
              <input
                type="text"
                value={exp.client}
                onChange={(e) => {
                  const next = [...profile.experience];
                  next[idx] = { ...exp, client: e.target.value };
                  onChange({ ...profile, experience: next });
                }}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Domain</label>
              <input
                type="text"
                value={exp.domain}
                onChange={(e) => {
                  const next = [...profile.experience];
                  next[idx] = { ...exp, domain: e.target.value };
                  onChange({ ...profile, experience: next });
                }}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Period</label>
              <input
                type="text"
                value={exp.period}
                onChange={(e) => {
                  const next = [...profile.experience];
                  next[idx] = { ...exp, period: e.target.value };
                  onChange({ ...profile, experience: next });
                }}
                className={inputCls}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Platform / Project Title</label>
              <input
                type="text"
                value={exp.projectTitle}
                onChange={(e) => {
                  const next = [...profile.experience];
                  next[idx] = { ...exp, projectTitle: e.target.value };
                  onChange({ ...profile, experience: next });
                }}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Role</label>
              <input
                type="text"
                value={exp.role}
                onChange={(e) => {
                  const next = [...profile.experience];
                  next[idx] = { ...exp, role: e.target.value };
                  onChange({ ...profile, experience: next });
                }}
                className={inputCls}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Summary</label>
            <textarea
              rows={2}
              value={exp.summary}
              onChange={(e) => {
                const next = [...profile.experience];
                next[idx] = { ...exp, summary: e.target.value };
                onChange({ ...profile, experience: next });
              }}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Highlights (one bullet per line)</label>
            <textarea
              rows={4}
              value={exp.highlights.join("\n")}
              onChange={(e) => {
                const next = [...profile.experience];
                next[idx] = {
                  ...exp,
                  highlights: e.target.value
                    .split("\n")
                    .map((s) => s.trim())
                    .filter(Boolean),
                };
                onChange({ ...profile, experience: next });
              }}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Stack Tags (comma-separated)</label>
            <input
              type="text"
              value={exp.stack.join(", ")}
              onChange={(e) => {
                const next = [...profile.experience];
                next[idx] = {
                  ...exp,
                  stack: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                };
                onChange({ ...profile, experience: next });
              }}
              className={inputCls}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkillsAiEditor({
  profile,
  onChange,
}: {
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
}) {
  return (
    <div className="space-y-6">
      <SectionHeaderEditor
        title="Skills Section Heading"
        value={profile.sectionHeaders?.skills ?? DEFAULT_HEADERS.skills}
        onChange={(next) => onChange(updateHeader(profile, "skills", next))}
      />

      {/* AI Showcase */}
      <div className="rounded-xl border border-[var(--accent)]/40 bg-[var(--bg-surface)] p-5 space-y-4">
        <h3 className="font-display text-base font-bold">
          AI &amp; Agentic Showcase
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>AI Section Headline</label>
            <input
              type="text"
              value={profile.aiShowcase.headline}
              onChange={(e) =>
                onChange({
                  ...profile,
                  aiShowcase: {
                    ...profile.aiShowcase,
                    headline: e.target.value,
                  },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>AI Section Subheadline</label>
            <input
              type="text"
              value={profile.aiShowcase.subheadline}
              onChange={(e) =>
                onChange({
                  ...profile,
                  aiShowcase: {
                    ...profile.aiShowcase,
                    subheadline: e.target.value,
                  },
                })
              }
              className={inputCls}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelCls}>Badge Title</label>
            <input
              type="text"
              value={profile.aiShowcase.certificationBadge.title}
              onChange={(e) =>
                onChange({
                  ...profile,
                  aiShowcase: {
                    ...profile.aiShowcase,
                    certificationBadge: {
                      ...profile.aiShowcase.certificationBadge,
                      title: e.target.value,
                    },
                  },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Issuer</label>
            <input
              type="text"
              value={profile.aiShowcase.certificationBadge.issuer}
              onChange={(e) =>
                onChange({
                  ...profile,
                  aiShowcase: {
                    ...profile.aiShowcase,
                    certificationBadge: {
                      ...profile.aiShowcase.certificationBadge,
                      issuer: e.target.value,
                    },
                  },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Date</label>
            <input
              type="text"
              value={profile.aiShowcase.certificationBadge.date}
              onChange={(e) =>
                onChange({
                  ...profile,
                  aiShowcase: {
                    ...profile.aiShowcase,
                    certificationBadge: {
                      ...profile.aiShowcase.certificationBadge,
                      date: e.target.value,
                    },
                  },
                })
              }
              className={inputCls}
            />
          </div>
        </div>

        <div className="space-y-3 border-t border-[var(--border-hairline)] pt-4">
          <div className="flex items-center justify-between">
            <h4 className="font-mono text-xs font-semibold text-[var(--accent)] uppercase">
              AI &amp; Agentic Pillars
            </h4>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...profile,
                  aiShowcase: {
                    ...profile.aiShowcase,
                    pillars: [
                      ...profile.aiShowcase.pillars,
                      {
                        id: `pillar-${Date.now()}`,
                        code: `MOD-0${profile.aiShowcase.pillars.length + 1}`,
                        title: "New AI Capability",
                        description: "Describe the workflow or architecture.",
                        tags: ["Claude Code"],
                      },
                    ],
                  },
                })
              }
              className="inline-flex items-center gap-1 rounded bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
              Add Pillar
            </button>
          </div>
          <div className="grid gap-3 lg:grid-cols-3">
            {profile.aiShowcase.pillars.map((pillar, pIdx) => (
              <div
                key={pillar.id}
                className="space-y-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3"
              >
                <div className="flex items-center justify-between">
                  <input
                    type="text"
                    value={pillar.code}
                    onChange={(e) => {
                      const next = [...profile.aiShowcase.pillars];
                      next[pIdx] = { ...pillar, code: e.target.value };
                      onChange({
                        ...profile,
                        aiShowcase: { ...profile.aiShowcase, pillars: next },
                      });
                    }}
                    className="w-24 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...profile,
                        aiShowcase: {
                          ...profile.aiShowcase,
                          pillars: profile.aiShowcase.pillars.filter(
                            (_, i) => i !== pIdx
                          ),
                        },
                      })
                    }
                    aria-label="Remove pillar"
                    className="text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
                <input
                  type="text"
                  value={pillar.title}
                  onChange={(e) => {
                    const next = [...profile.aiShowcase.pillars];
                    next[pIdx] = { ...pillar, title: e.target.value };
                    onChange({
                      ...profile,
                      aiShowcase: { ...profile.aiShowcase, pillars: next },
                    });
                  }}
                  placeholder="Title"
                  className={inputCls}
                />
                <textarea
                  rows={3}
                  value={pillar.description}
                  onChange={(e) => {
                    const next = [...profile.aiShowcase.pillars];
                    next[pIdx] = { ...pillar, description: e.target.value };
                    onChange({
                      ...profile,
                      aiShowcase: { ...profile.aiShowcase, pillars: next },
                    });
                  }}
                  placeholder="Description"
                  className={inputCls}
                />
                <input
                  type="text"
                  value={pillar.tags.join(", ")}
                  onChange={(e) => {
                    const next = [...profile.aiShowcase.pillars];
                    next[pIdx] = {
                      ...pillar,
                      tags: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    onChange({
                      ...profile,
                      aiShowcase: { ...profile.aiShowcase, pillars: next },
                    });
                  }}
                  placeholder="Tags (comma-separated)"
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Skill Groups */}
      <div className="flex items-center justify-between">
        <h3 className="font-display text-base font-bold">Skill Categories</h3>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...profile,
              skillGroups: [
                ...profile.skillGroups,
                {
                  id: `group-${Date.now()}`,
                  category: "New Category",
                  code: `SYS-0${profile.skillGroups.length + 1}`,
                  description: "Describe how these skills are used.",
                  items: [{ name: "Skill Name", context: "Applied in production." }],
                },
              ],
            })
          }
          className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-semibold text-slate-950"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          Add Skill Group
        </button>
      </div>

      {profile.skillGroups.map((group, gIdx) => (
        <div
          key={group.id}
          className="space-y-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold text-[var(--accent)]">
              {group.category}
            </span>
            {profile.skillGroups.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...profile,
                    skillGroups: profile.skillGroups.filter(
                      (_, i) => i !== gIdx
                    ),
                  })
                }
                className="inline-flex items-center gap-1 font-mono text-xs text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Remove Group
              </button>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className={labelCls}>Category</label>
              <input
                type="text"
                value={group.category}
                onChange={(e) => {
                  const next = [...profile.skillGroups];
                  next[gIdx] = { ...group, category: e.target.value };
                  onChange({ ...profile, skillGroups: next });
                }}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Code Label</label>
              <input
                type="text"
                value={group.code}
                onChange={(e) => {
                  const next = [...profile.skillGroups];
                  next[gIdx] = { ...group, code: e.target.value };
                  onChange({ ...profile, skillGroups: next });
                }}
                className={inputCls}
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 font-mono text-xs">
                <input
                  type="checkbox"
                  checked={Boolean(group.highlighted)}
                  onChange={(e) => {
                    const next = [...profile.skillGroups];
                    next[gIdx] = { ...group, highlighted: e.target.checked };
                    onChange({ ...profile, skillGroups: next });
                  }}
                />
                Highlight Group
              </label>
            </div>
          </div>
          <div>
            <label className={labelCls}>Group Description</label>
            <input
              type="text"
              value={group.description}
              onChange={(e) => {
                const next = [...profile.skillGroups];
                next[gIdx] = { ...group, description: e.target.value };
                onChange({ ...profile, skillGroups: next });
              }}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>
              Skills (one per line: Name | Context description)
            </label>
            <textarea
              rows={5}
              value={group.items
                .map((item) => `${item.name} | ${item.context}`)
                .join("\n")}
              onChange={(e) => {
                const nextItems = e.target.value
                  .split("\n")
                  .map((line) => line.trim())
                  .filter(Boolean)
                  .map((line) => {
                    const [name, ...rest] = line.split("|");
                    return {
                      name: (name || "").trim(),
                      context:
                        rest.join("|").trim() ||
                        "Applied in production engineering.",
                    };
                  });
                const next = [...profile.skillGroups];
                next[gIdx] = { ...group, items: nextItems };
                onChange({ ...profile, skillGroups: next });
              }}
              className={inputCls}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function CredentialsEditor({
  profile,
  onChange,
}: {
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
}) {
  const educations =
    profile.educations && profile.educations.length > 0
      ? profile.educations
      : [{ id: "primary-edu", ...profile.education }];

  const syncEducations = (nextEdus: typeof educations) => {
    const primary = nextEdus[0] ?? profile.education;
    onChange({
      ...profile,
      educations: nextEdus,
      education: {
        degree: primary.degree,
        institution: primary.institution,
        year: primary.year,
      },
    });
  };

  return (
    <div className="space-y-6">
      <SectionHeaderEditor
        title="Awards, Certifications & Education Heading"
        value={
          profile.sectionHeaders?.credentials ?? DEFAULT_HEADERS.credentials
        }
        onChange={(next) =>
          onChange(updateHeader(profile, "credentials", next))
        }
      />

      {/* Certifications */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold">Certifications</h3>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...profile,
                certifications: [
                  ...profile.certifications,
                  {
                    id: `cert-${Date.now()}`,
                    title: "New Certification",
                    issuer: "Issuer",
                    date: "2026",
                    featured: false,
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-semibold text-slate-950"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Certification
          </button>
        </div>
        <div className="space-y-3">
          {profile.certifications.map((cert, cIdx) => (
            <div
              key={cert.id}
              className="grid items-end gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 sm:grid-cols-12"
            >
              <div className="sm:col-span-3">
                <label className={labelCls}>Title</label>
                <input
                  type="text"
                  value={cert.title}
                  onChange={(e) => {
                    const next = [...profile.certifications];
                    next[cIdx] = { ...cert, title: e.target.value };
                    onChange({ ...profile, certifications: next });
                  }}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Issuer</label>
                <input
                  type="text"
                  value={cert.issuer}
                  onChange={(e) => {
                    const next = [...profile.certifications];
                    next[cIdx] = { ...cert, issuer: e.target.value };
                    onChange({ ...profile, certifications: next });
                  }}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Date</label>
                <input
                  type="text"
                  value={cert.date || ""}
                  onChange={(e) => {
                    const next = [...profile.certifications];
                    next[cIdx] = {
                      ...cert,
                      date: e.target.value || undefined,
                    };
                    onChange({ ...profile, certifications: next });
                  }}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-3">
                <label className={labelCls}>Credential URL</label>
                <input
                  type="url"
                  value={cert.credentialUrl || ""}
                  onChange={(e) => {
                    const next = [...profile.certifications];
                    next[cIdx] = {
                      ...cert,
                      credentialUrl: e.target.value || undefined,
                    };
                    onChange({ ...profile, certifications: next });
                  }}
                  placeholder="https://..."
                  className={inputCls}
                />
              </div>
              <div className="flex items-center justify-between sm:col-span-2">
                <label className="inline-flex items-center gap-1.5 font-mono text-xs">
                  <input
                    type="checkbox"
                    checked={Boolean(cert.featured)}
                    onChange={(e) => {
                      const next = [...profile.certifications];
                      next[cIdx] = { ...cert, featured: e.target.checked };
                      onChange({ ...profile, certifications: next });
                    }}
                  />
                  Featured
                </label>
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      certifications: profile.certifications.filter(
                        (_, i) => i !== cIdx
                      ),
                    })
                  }
                  aria-label="Remove certification"
                  className="rounded p-2 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Awards */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold">Awards</h3>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...profile,
                awards: [
                  ...profile.awards,
                  {
                    id: `award-${Date.now()}`,
                    title: "New Award",
                    years: "2026",
                    issuer: profile.employer,
                    category: "spot",
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-semibold text-slate-950"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Award
          </button>
        </div>
        <div className="space-y-3">
          {profile.awards.map((award, aIdx) => (
            <div
              key={award.id}
              className="grid items-end gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 sm:grid-cols-12"
            >
              <div className="sm:col-span-4">
                <label className={labelCls}>Title</label>
                <input
                  type="text"
                  value={award.title}
                  onChange={(e) => {
                    const next = [...profile.awards];
                    next[aIdx] = { ...award, title: e.target.value };
                    onChange({ ...profile, awards: next });
                  }}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Years</label>
                <input
                  type="text"
                  value={award.years || ""}
                  onChange={(e) => {
                    const next = [...profile.awards];
                    next[aIdx] = {
                      ...award,
                      years: e.target.value || undefined,
                    };
                    onChange({ ...profile, awards: next });
                  }}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-3">
                <label className={labelCls}>Issuer</label>
                <input
                  type="text"
                  value={award.issuer}
                  onChange={(e) => {
                    const next = [...profile.awards];
                    next[aIdx] = { ...award, issuer: e.target.value };
                    onChange({ ...profile, awards: next });
                  }}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Category</label>
                <select
                  value={award.category}
                  onChange={(e) => {
                    const next = [...profile.awards];
                    next[aIdx] = {
                      ...award,
                      category: e.target.value as AwardItem["category"],
                    };
                    onChange({ ...profile, awards: next });
                  }}
                  className={inputCls}
                >
                  <option value="commitment">commitment</option>
                  <option value="team">team</option>
                  <option value="spot">spot</option>
                  <option value="learning">learning</option>
                </select>
              </div>
              <div className="flex items-center justify-end sm:col-span-1">
                <button
                  type="button"
                  onClick={() =>
                    onChange({
                      ...profile,
                      awards: profile.awards.filter((_, i) => i !== aIdx),
                    })
                  }
                  aria-label="Remove award"
                  className="rounded p-2 text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold">Education</h3>
          <button
            type="button"
            onClick={() =>
              syncEducations([
                ...educations,
                {
                  id: `edu-${Date.now()}`,
                  degree: "Degree / Program",
                  institution: "University",
                  year: "2026",
                },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 font-mono text-xs font-semibold text-slate-950"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add Education
          </button>
        </div>
        <div className="space-y-3">
          {educations.map((edu, eIdx) => (
            <div
              key={edu.id}
              className="grid items-end gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 sm:grid-cols-12"
            >
              <div className="sm:col-span-5">
                <label className={labelCls}>Degree</label>
                <input
                  type="text"
                  value={edu.degree}
                  onChange={(e) => {
                    const next = [...educations];
                    next[eIdx] = { ...edu, degree: e.target.value };
                    syncEducations(next);
                  }}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-4">
                <label className={labelCls}>Institution</label>
                <input
                  type="text"
                  value={edu.institution}
                  onChange={(e) => {
                    const next = [...educations];
                    next[eIdx] = { ...edu, institution: e.target.value };
                    syncEducations(next);
                  }}
                  className={inputCls}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Year</label>
                <input
                  type="text"
                  value={edu.year}
                  onChange={(e) => {
                    const next = [...educations];
                    next[eIdx] = { ...edu, year: e.target.value };
                    syncEducations(next);
                  }}
                  className={inputCls}
                />
              </div>
              <div className="flex justify-end sm:col-span-1">
                {educations.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      syncEducations(educations.filter((_, i) => i !== eIdx))
                    }
                    aria-label="Remove education"
                    className="rounded p-2 text-red-400 hover:bg-red-500/10"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ContactSimEditor({
  profile,
  onChange,
}: {
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
}) {
  const vendorLabels = profile.signatureWork.vendorLabels ?? [
    "Vendor A",
    "Vendor B",
    "Vendor C",
  ];

  return (
    <div className="space-y-6">
      <SectionHeaderEditor
        title="Contact Section Heading"
        value={profile.sectionHeaders?.contact ?? DEFAULT_HEADERS.contact}
        onChange={(next) => onChange(updateHeader(profile, "contact", next))}
      />

      {/* Contact Channels & Footer */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <h3 className="font-display text-base font-bold">
          Contact Channels &amp; Footer
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Email</label>
            <input
              type="email"
              value={profile.contact.email}
              onChange={(e) =>
                onChange({
                  ...profile,
                  contact: { ...profile.contact, email: e.target.value },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>LinkedIn URL</label>
            <input
              type="url"
              value={profile.contact.linkedinUrl}
              onChange={(e) =>
                onChange({
                  ...profile,
                  contact: { ...profile.contact, linkedinUrl: e.target.value },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>LinkedIn Display Label</label>
            <input
              type="text"
              value={profile.contact.linkedinLabel}
              onChange={(e) =>
                onChange({
                  ...profile,
                  contact: {
                    ...profile.contact,
                    linkedinLabel: e.target.value,
                  },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>GitHub URL (Optional)</label>
            <input
              type="url"
              value={profile.contact.githubUrl || ""}
              onChange={(e) =>
                onChange({
                  ...profile,
                  contact: {
                    ...profile.contact,
                    githubUrl: e.target.value || undefined,
                  },
                })
              }
              placeholder="https://github.com/..."
              className={inputCls}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Formspree Endpoint (Optional)</label>
            <input
              type="url"
              value={profile.contact.formspreeEndpoint || ""}
              onChange={(e) =>
                onChange({
                  ...profile,
                  contact: {
                    ...profile.contact,
                    formspreeEndpoint: e.target.value || undefined,
                  },
                })
              }
              placeholder="https://formspree.io/f/..."
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Direct Channels Intro Text</label>
            <input
              type="text"
              value={
                profile.contactSection?.directChannelsBody ??
                "Prefer direct outreach? Send an email or connect on LinkedIn."
              }
              onChange={(e) =>
                onChange({
                  ...profile,
                  contactSection: {
                    directChannelsBody: e.target.value,
                    footerNote:
                      profile.contactSection?.footerNote ??
                      "Enterprise case studies are generalized and non-confidential.",
                  },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Footer Confidentiality Note</label>
            <input
              type="text"
              value={
                profile.contactSection?.footerNote ??
                "Enterprise case studies are generalized and non-confidential."
              }
              onChange={(e) =>
                onChange({
                  ...profile,
                  contactSection: {
                    directChannelsBody:
                      profile.contactSection?.directChannelsBody ??
                      "Prefer direct outreach? Send an email or connect on LinkedIn.",
                    footerNote: e.target.value,
                  },
                })
              }
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* Signature Architecture Simulator */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <h3 className="font-display text-base font-bold">
          Signature Architecture Simulator
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Eyebrow</label>
            <input
              type="text"
              value={profile.signatureWork.eyebrow}
              onChange={(e) =>
                onChange({
                  ...profile,
                  signatureWork: {
                    ...profile.signatureWork,
                    eyebrow: e.target.value,
                  },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Title</label>
            <input
              type="text"
              value={profile.signatureWork.title}
              onChange={(e) =>
                onChange({
                  ...profile,
                  signatureWork: {
                    ...profile.signatureWork,
                    title: e.target.value,
                  },
                })
              }
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>Subtitle</label>
          <input
            type="text"
            value={profile.signatureWork.subtitle}
            onChange={(e) =>
              onChange({
                ...profile,
                signatureWork: {
                  ...profile.signatureWork,
                  subtitle: e.target.value,
                },
              })
            }
            className={inputCls}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-4">
          <div>
            <label className={labelCls}>Before (ms)</label>
            <input
              type="number"
              value={profile.signatureWork.beforeMs}
              onChange={(e) =>
                onChange({
                  ...profile,
                  signatureWork: {
                    ...profile.signatureWork,
                    beforeMs: Number(e.target.value) || 0,
                  },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>After (ms)</label>
            <input
              type="number"
              value={profile.signatureWork.afterMs}
              onChange={(e) =>
                onChange({
                  ...profile,
                  signatureWork: {
                    ...profile.signatureWork,
                    afterMs: Number(e.target.value) || 0,
                  },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Gain (%)</label>
            <input
              type="number"
              value={profile.signatureWork.reductionPercent}
              onChange={(e) =>
                onChange({
                  ...profile,
                  signatureWork: {
                    ...profile.signatureWork,
                    reductionPercent: Number(e.target.value) || 0,
                  },
                })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Daily Volume</label>
            <input
              type="text"
              value={profile.signatureWork.dailyVolume}
              onChange={(e) =>
                onChange({
                  ...profile,
                  signatureWork: {
                    ...profile.signatureWork,
                    dailyVolume: e.target.value,
                  },
                })
              }
              className={inputCls}
            />
          </div>
        </div>
        <div>
          <label className={labelCls}>
            Vendor Labels (comma-separated, 3 nodes)
          </label>
          <input
            type="text"
            value={vendorLabels.join(", ")}
            onChange={(e) =>
              onChange({
                ...profile,
                signatureWork: {
                  ...profile.signatureWork,
                  vendorLabels: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                },
              })
            }
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Confidentiality Note</label>
          <input
            type="text"
            value={profile.signatureWork.confidentialityNote}
            onChange={(e) =>
              onChange({
                ...profile,
                signatureWork: {
                  ...profile.signatureWork,
                  confidentialityNote: e.target.value,
                },
              })
            }
            className={inputCls}
          />
        </div>
      </div>
    </div>
  );
}
