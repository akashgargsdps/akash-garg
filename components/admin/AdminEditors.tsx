"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from "lucide-react";
import type { ProfileData, SectionHeaderConfig } from "@/data/profile";
import type {
  ArchitectureNode,
  ProjectCategory,
  ProjectItem,
} from "@/data/projects";

const ALL_CATEGORIES: ProjectCategory[] = [
  "Integration",
  "Microservices",
  "AI & Agentic",
  "Cloud & Data",
];

const NODE_KINDS: ArchitectureNode["kind"][] = [
  "ingress",
  "router",
  "service",
  "vendor",
  "storage",
];

export const inputCls =
  "w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none";

export const labelCls =
  "mb-1 block font-mono text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase";

export function SectionHeaderEditor({
  title,
  value,
  onChange,
}: {
  title: string;
  value: SectionHeaderConfig;
  onChange: (next: SectionHeaderConfig) => void;
}) {
  return (
    <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
      <h3 className="font-display text-base font-bold">{title}</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Eyebrow Tag</label>
          <input
            type="text"
            value={value.eyebrow}
            onChange={(e) => onChange({ ...value, eyebrow: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Section Title</label>
          <input
            type="text"
            value={value.title}
            onChange={(e) => onChange({ ...value, title: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>
      <div>
        <label className={labelCls}>Section Subtitle / Description</label>
        <input
          type="text"
          value={value.description}
          onChange={(e) => onChange({ ...value, description: e.target.value })}
          className={inputCls}
        />
      </div>
    </div>
  );
}

export function HeroMediaEditor({
  profile,
  onChange,
  onUpload,
  uploadingKey,
}: {
  profile: ProfileData;
  onChange: (next: ProfileData) => void;
  onUpload: (
    file: File,
    kind: "image" | "resume",
    prefix: string
  ) => Promise<string | null>;
  uploadingKey: string | null;
}) {
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await onUpload(file, "image", "avatar");
    if (url) {
      onChange({
        ...profile,
        photoPlaceholder: {
          ...profile.photoPlaceholder,
          src: url,
          label: "",
          alt: `${profile.name} portrait`,
        },
      });
    }
    e.target.value = "";
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await onUpload(file, "resume", "resume");
    if (url) {
      onChange({
        ...profile,
        resume: {
          href: url,
          filename: file.name || "Akash_Garg_Resume.pdf",
          isPlaceholder: false,
        },
      });
    }
    e.target.value = "";
  };

  return (
    <div className="space-y-6">
      {/* Media Uploads: Photo & Resume */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
          <h3 className="font-display text-base font-bold">Profile Photo</h3>
          <p className="text-xs text-[var(--ink-muted)]">
            Upload PNG, JPG, WebP, or AVIF (max 5 MB). Clears the [ADD PHOTO] badge.
          </p>
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.photoPlaceholder.src}
              alt={profile.photoPlaceholder.alt}
              className="h-20 w-20 rounded-xl border border-[var(--border-strong)] object-cover"
            />
            <div className="flex-1 space-y-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-slate-950">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                {uploadingKey === "avatar" ? "Uploading..." : "Upload Photo"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif"
                  onChange={handlePhotoUpload}
                  className="sr-only"
                />
              </label>
              <input
                type="text"
                value={profile.photoPlaceholder.label}
                onChange={(e) =>
                  onChange({
                    ...profile,
                    photoPlaceholder: {
                      ...profile.photoPlaceholder,
                      label: e.target.value,
                    },
                  })
                }
                placeholder="Overlay label (leave blank to hide)"
                className={inputCls}
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Photo Alt Text</label>
            <input
              type="text"
              value={profile.photoPlaceholder.alt}
              onChange={(e) =>
                onChange({
                  ...profile,
                  photoPlaceholder: {
                    ...profile.photoPlaceholder,
                    alt: e.target.value,
                  },
                })
              }
              className={inputCls}
            />
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
          <h3 className="font-display text-base font-bold">Resume PDF</h3>
          <p className="text-xs text-[var(--ink-muted)]">
            Upload your formatted resume PDF (max 10 MB). Served from Download Resume buttons.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-slate-950">
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              {uploadingKey === "resume" ? "Uploading..." : "Upload PDF"}
              <input
                type="file"
                accept="application/pdf"
                onChange={handleResumeUpload}
                className="sr-only"
              />
            </label>
            <a
              href={profile.resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-[var(--ink-secondary)] underline"
            >
              Current: {profile.resume.filename}
            </a>
          </div>
          <div>
            <label className={labelCls}>Download Filename</label>
            <input
              type="text"
              value={profile.resume.filename}
              onChange={(e) =>
                onChange({
                  ...profile,
                  resume: { ...profile.resume, filename: e.target.value },
                })
              }
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* Hero & Core Identity */}
      <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
        <h3 className="font-display text-base font-bold">Hero &amp; Identity</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={labelCls}>Full Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => onChange({ ...profile, name: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Initials</label>
            <input
              type="text"
              value={profile.initials}
              onChange={(e) => onChange({ ...profile, initials: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Headline Title</label>
            <input
              type="text"
              value={profile.title}
              onChange={(e) => onChange({ ...profile, title: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Employer</label>
            <input
              type="text"
              value={profile.employer}
              onChange={(e) => onChange({ ...profile, employer: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Employer Role</label>
            <input
              type="text"
              value={profile.employerRole}
              onChange={(e) =>
                onChange({ ...profile, employerRole: e.target.value })
              }
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Tenure</label>
            <input
              type="text"
              value={profile.employerTenure}
              onChange={(e) =>
                onChange({ ...profile, employerTenure: e.target.value })
              }
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className={labelCls}>Hero Top Badge Text</label>
          <input
            type="text"
            value={profile.heroBadgeText ?? ""}
            onChange={(e) =>
              onChange({ ...profile, heroBadgeText: e.target.value })
            }
            placeholder="Claude Certified Associate (Anthropic, Oct 2026)"
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Hero One-Liner</label>
          <input
            type="text"
            value={profile.oneLiner}
            onChange={(e) => onChange({ ...profile, oneLiner: e.target.value })}
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Tagline Stack (comma-separated)</label>
          <input
            type="text"
            value={profile.taglineStack.join(", ")}
            onChange={(e) =>
              onChange({
                ...profile,
                taglineStack: e.target.value
                  .split(",")
                  .map((s) => s.trim())
                  .filter(Boolean),
              })
            }
            className={inputCls}
          />
        </div>

        <div>
          <label className={labelCls}>Summary (SEO &amp; Meta Description)</label>
          <textarea
            rows={3}
            value={profile.summary}
            onChange={(e) => onChange({ ...profile, summary: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>
    </div>
  );
}

export function ProjectsEditor({
  projects,
  header,
  onHeaderChange,
  onChange,
  onUpload,
  uploadingKey,
}: {
  projects: ProjectItem[];
  header: SectionHeaderConfig;
  onHeaderChange: (next: SectionHeaderConfig) => void;
  onChange: (next: ProjectItem[]) => void;
  onUpload: (
    file: File,
    kind: "image" | "resume",
    prefix: string
  ) => Promise<string | null>;
  uploadingKey: string | null;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = projects[selectedIdx] ?? projects[0];

  const updateCurrent = (patch: Partial<ProjectItem>) => {
    const next = [...projects];
    next[selectedIdx] = { ...current, ...patch };
    onChange(next);
  };

  const moveProject = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= projects.length) return;
    const next = [...projects];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
    setSelectedIdx(target);
  };

  const addProject = () => {
    const id = Date.now().toString().slice(-4);
    const created: ProjectItem = {
      slug: `new-project-${id}`,
      title: "New Engineering Project",
      oneLineSummary: "Concise summary of the architecture and outcome.",
      role: "Senior Java Developer",
      period: "2026",
      domain: "Backend & Integration",
      categories: ["Microservices"],
      tech: ["Java", "Spring Boot"],
      keyOutcome: "Measurable latency or reliability outcome",
      coverImage: "/images/project-placeholder-integration.png",
      coverAlt: "Project architecture diagram",
      isPlaceholder: false,
      placeholderLabel: "[ADD PROJECT]",
      hasCaseStudy: true,
      caseStudy: {
        confidentialityNotice: "",
        problem: "Describe the architectural problem.",
        approach: ["Step 1: Design & implementation."],
        architectureSummary: "High-level data and control flow.",
        architectureNodes: [
          {
            id: "ingress",
            label: "API Ingress",
            sublabel: "REST / Broker",
            kind: "ingress",
          },
          {
            id: "service",
            label: "Core Service",
            sublabel: "Spring Boot",
            kind: "service",
          },
        ],
        results: ["Outcome metric 1"],
      },
    };
    const next = [...projects, created];
    onChange(next);
    setSelectedIdx(next.length - 1);
  };

  const deleteCurrent = () => {
    if (projects.length <= 1) return;
    const next = projects.filter((_, i) => i !== selectedIdx);
    onChange(next);
    setSelectedIdx(Math.max(0, selectedIdx - 1));
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !current) return;
    const url = await onUpload(file, "image", `proj-${current.slug}`);
    if (url) {
      updateCurrent({ coverImage: url, isPlaceholder: false });
    }
    e.target.value = "";
  };

  if (!current) return null;

  return (
    <div className="space-y-6">
      <SectionHeaderEditor
        title="Projects Section Heading"
        value={header}
        onChange={onHeaderChange}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Sidebar list */}
        <div className="space-y-2 lg:col-span-4">
          <button
            type="button"
            onClick={addProject}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold text-slate-950 hover:brightness-110"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add New Project
          </button>

          <div className="space-y-1.5 pt-2">
            {projects.map((proj, idx) => (
              <div
                key={`${proj.slug}-${idx}`}
                className={`flex items-center gap-2 rounded-xl border p-2.5 transition-colors ${
                  idx === selectedIdx
                    ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                    : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className="min-w-0 flex-1 text-left"
                >
                  <div className="font-mono text-[10px] text-[var(--ink-muted)]">
                    {proj.period} {proj.isPlaceholder ? "· PLACEHOLDER" : ""}
                  </div>
                  <div className="mt-0.5 truncate font-display text-sm font-bold text-[var(--ink-primary)]">
                    {proj.title}
                  </div>
                </button>
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    onClick={() => moveProject(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move project up"
                    className="rounded p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] disabled:opacity-30"
                  >
                    <ArrowUp className="h-3 w-3" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveProject(idx, 1)}
                    disabled={idx === projects.length - 1}
                    aria-label="Move project down"
                    className="rounded p-1 text-[var(--ink-muted)] hover:text-[var(--ink-primary)] disabled:opacity-30"
                  >
                    <ArrowDown className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Selected project editor */}
        <div className="space-y-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
            <h3 className="font-display text-lg font-bold">Edit Project</h3>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)]">
                <input
                  type="checkbox"
                  checked={Boolean(current.hasCaseStudy)}
                  onChange={(e) =>
                    updateCurrent({ hasCaseStudy: e.target.checked })
                  }
                />
                Show Case Study link
              </label>
              <label className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)]">
                <input
                  type="checkbox"
                  checked={Boolean(current.isPlaceholder)}
                  onChange={(e) =>
                    updateCurrent({ isPlaceholder: e.target.checked })
                  }
                />
                Placeholder badge
              </label>
              {projects.length > 1 && (
                <button
                  type="button"
                  onClick={deleteCurrent}
                  className="inline-flex items-center gap-1 rounded-md border border-red-500/40 px-2.5 py-1 font-mono text-xs text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete
                </button>
              )}
            </div>
          </div>

          {/* Cover Image */}
          <div className="flex flex-wrap items-center gap-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.coverImage}
              alt={current.coverAlt}
              className="h-20 w-32 rounded-lg border border-[var(--border-strong)] object-cover"
            />
            <div className="flex-1 space-y-2">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent)]">
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                {uploadingKey === `proj-${current.slug}`
                  ? "Uploading..."
                  : "Upload Cover Image"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/avif"
                  onChange={handleCoverUpload}
                  className="sr-only"
                />
              </label>
              <input
                type="text"
                value={current.coverAlt}
                onChange={(e) => updateCurrent({ coverAlt: e.target.value })}
                placeholder="Cover image alt text"
                className={inputCls}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Project Title</label>
              <input
                type="text"
                value={current.title}
                onChange={(e) => updateCurrent({ title: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>URL Slug (/projects/[slug])</label>
              <input
                type="text"
                value={current.slug}
                onChange={(e) =>
                  updateCurrent({
                    slug: e.target.value
                      .toLowerCase()
                      .replace(/[^a-z0-9-]/g, "-"),
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Role</label>
              <input
                type="text"
                value={current.role}
                onChange={(e) => updateCurrent({ role: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Period</label>
              <input
                type="text"
                value={current.period}
                onChange={(e) => updateCurrent({ period: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Domain Label</label>
              <input
                type="text"
                value={current.domain}
                onChange={(e) => updateCurrent({ domain: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Key Outcome</label>
              <input
                type="text"
                value={current.keyOutcome}
                onChange={(e) => updateCurrent({ keyOutcome: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Live Demo URL (Optional)</label>
              <input
                type="url"
                value={current.liveUrl || ""}
                onChange={(e) =>
                  updateCurrent({ liveUrl: e.target.value || undefined })
                }
                placeholder="https://..."
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>GitHub URL (Optional)</label>
              <input
                type="url"
                value={current.githubUrl || ""}
                onChange={(e) =>
                  updateCurrent({ githubUrl: e.target.value || undefined })
                }
                placeholder="https://github.com/..."
                className={inputCls}
              />
            </div>
          </div>

          {current.isPlaceholder && (
            <div>
              <label className={labelCls}>Placeholder Badge Text</label>
              <input
                type="text"
                value={current.placeholderLabel || "[ADD PROJECT]"}
                onChange={(e) =>
                  updateCurrent({ placeholderLabel: e.target.value })
                }
                className={inputCls}
              />
            </div>
          )}

          <div>
            <label className={labelCls}>Categories</label>
            <div className="flex flex-wrap gap-3">
              {ALL_CATEGORIES.map((cat) => {
                const checked = current.categories.includes(cat);
                return (
                  <label
                    key={cat}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)]"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => {
                        const nextCats = e.target.checked
                          ? [...current.categories, cat]
                          : current.categories.filter((c) => c !== cat);
                        updateCurrent({ categories: nextCats });
                      }}
                    />
                    {cat}
                  </label>
                );
              })}
            </div>
          </div>

          <div>
            <label className={labelCls}>One-Line Summary</label>
            <textarea
              rows={2}
              value={current.oneLineSummary}
              onChange={(e) => updateCurrent({ oneLineSummary: e.target.value })}
              className={inputCls}
            />
          </div>

          <div>
            <label className={labelCls}>Tech Tags (comma-separated)</label>
            <input
              type="text"
              value={current.tech.join(", ")}
              onChange={(e) =>
                updateCurrent({
                  tech: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className={inputCls}
            />
          </div>

          <div className="space-y-4 border-t border-[var(--border-hairline)] pt-4">
            <h4 className="font-mono text-xs font-semibold text-[var(--accent)] uppercase">
              Case Study Details
            </h4>
            <div>
              <label className={labelCls}>
                Confidentiality Notice (Optional)
              </label>
              <textarea
                rows={2}
                value={current.caseStudy.confidentialityNotice || ""}
                onChange={(e) =>
                  updateCurrent({
                    caseStudy: {
                      ...current.caseStudy,
                      confidentialityNotice: e.target.value || undefined,
                    },
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Problem Statement</label>
              <textarea
                rows={3}
                value={current.caseStudy.problem}
                onChange={(e) =>
                  updateCurrent({
                    caseStudy: {
                      ...current.caseStudy,
                      problem: e.target.value,
                    },
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>
                Engineering Approach (one step per line)
              </label>
              <textarea
                rows={4}
                value={current.caseStudy.approach.join("\n")}
                onChange={(e) =>
                  updateCurrent({
                    caseStudy: {
                      ...current.caseStudy,
                      approach: e.target.value
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    },
                  })
                }
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Architecture Summary</label>
              <textarea
                rows={2}
                value={current.caseStudy.architectureSummary}
                onChange={(e) =>
                  updateCurrent({
                    caseStudy: {
                      ...current.caseStudy,
                      architectureSummary: e.target.value,
                    },
                  })
                }
                className={inputCls}
              />
            </div>

            {/* Architecture Flow Nodes */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className={labelCls}>Architecture Flow Stages</label>
                <button
                  type="button"
                  onClick={() =>
                    updateCurrent({
                      caseStudy: {
                        ...current.caseStudy,
                        architectureNodes: [
                          ...current.caseStudy.architectureNodes,
                          {
                            id: `node-${Date.now()}`,
                            label: "New Stage",
                            sublabel: "Service / Queue",
                            kind: "service",
                          },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1 rounded bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]"
                >
                  <Plus className="h-3 w-3" aria-hidden="true" />
                  Add Stage
                </button>
              </div>
              <div className="space-y-2">
                {current.caseStudy.architectureNodes.map((node, nIdx) => (
                  <div
                    key={node.id}
                    className="grid items-end gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-4">
                      <label className={labelCls}>Stage Label</label>
                      <input
                        type="text"
                        value={node.label}
                        onChange={(e) => {
                          const nodes = [...current.caseStudy.architectureNodes];
                          nodes[nIdx] = { ...node, label: e.target.value };
                          updateCurrent({
                            caseStudy: {
                              ...current.caseStudy,
                              architectureNodes: nodes,
                            },
                          });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className={labelCls}>Sublabel</label>
                      <input
                        type="text"
                        value={node.sublabel}
                        onChange={(e) => {
                          const nodes = [...current.caseStudy.architectureNodes];
                          nodes[nIdx] = { ...node, sublabel: e.target.value };
                          updateCurrent({
                            caseStudy: {
                              ...current.caseStudy,
                              architectureNodes: nodes,
                            },
                          });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label className={labelCls}>Kind</label>
                      <select
                        value={node.kind}
                        onChange={(e) => {
                          const nodes = [...current.caseStudy.architectureNodes];
                          nodes[nIdx] = {
                            ...node,
                            kind: e.target.value as ArchitectureNode["kind"],
                          };
                          updateCurrent({
                            caseStudy: {
                              ...current.caseStudy,
                              architectureNodes: nodes,
                            },
                          });
                        }}
                        className={inputCls}
                      >
                        {NODE_KINDS.map((k) => (
                          <option key={k} value={k}>
                            {k}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateCurrent({
                            caseStudy: {
                              ...current.caseStudy,
                              architectureNodes:
                                current.caseStudy.architectureNodes.filter(
                                  (_, i) => i !== nIdx
                                ),
                            },
                          })
                        }
                        aria-label="Remove stage"
                        className="rounded p-2 text-red-400 hover:bg-red-500/10"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className={labelCls}>Results (one bullet per line)</label>
              <textarea
                rows={3}
                value={current.caseStudy.results.join("\n")}
                onChange={(e) =>
                  updateCurrent({
                    caseStudy: {
                      ...current.caseStudy,
                      results: e.target.value
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    },
                  })
                }
                className={inputCls}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
