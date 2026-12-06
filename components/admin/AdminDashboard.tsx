"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Lock,
  LogOut,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from "lucide-react";
import type { ProfileData } from "@/data/profile";
import type { ProjectItem } from "@/data/projects";
import type { CmsStorageMode } from "@/lib/cms-store";
import {
  inputCls,
  labelCls,
  OverviewEditor,
  ProjectsEditor,
} from "@/components/admin/AdminEditors";

type TabId = "overview" | "projects" | "experience" | "skills" | "credentials";

interface AdminDashboardProps {
  initialSession: {
    authenticated: boolean;
    configured: boolean;
    email?: string;
    expectedEmailHint?: string;
  };
  initialData?: {
    profile: ProfileData;
    projects: ProjectItem[];
    updatedAt: string;
    storageMode: CmsStorageMode;
  };
}

export function AdminDashboard({
  initialSession,
  initialData,
}: AdminDashboardProps) {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(
    initialSession.authenticated
  );
  const [configured] = useState(initialSession.configured);
  const [loginEmail, setLoginEmail] = useState(
    initialSession.expectedEmailHint || "akashgargsdps@gmail.com"
  );
  const [loginPassword, setLoginPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [profile, setProfile] = useState<ProfileData | null>(
    initialData?.profile ?? null
  );
  const [projects, setProjects] = useState<ProjectItem[] | null>(
    initialData?.projects ?? null
  );
  const [storageMode, setStorageMode] = useState<CmsStorageMode>(
    initialData?.storageMode ?? "local-fs"
  );
  const [updatedAt, setUpdatedAt] = useState<string>(
    initialData?.updatedAt ?? ""
  );
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(
    null
  );
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const showToast = (type: "ok" | "err", msg: string) => {
    setToast({ type, msg });
    setTimeout(() => setToast(null), 4000);
  };

  const loadContent = async () => {
    const res = await fetch("/api/admin/content");
    if (!res.ok) return;
    const data = (await res.json()) as {
      profile: ProfileData;
      projects: ProjectItem[];
      updatedAt: string;
      storageMode: CmsStorageMode;
    };
    setProfile(data.profile);
    setProjects(data.projects);
    setUpdatedAt(data.updatedAt);
    setStorageMode(data.storageMode);
    setDirty(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setAuthError(data.error || "Sign in failed.");
        return;
      }
      setAuthenticated(true);
      setLoginPassword("");
      await loadContent();
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setProfile(null);
    setProjects(null);
  };

  const handleUpload = async (
    file: File,
    kind: "image" | "resume",
    prefix: string
  ): Promise<string | null> => {
    setUploadingKey(prefix);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("kind", kind);
      form.append("prefix", prefix);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: form,
      });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        showToast("err", json.error || "Upload failed.");
        return null;
      }
      setDirty(true);
      showToast("ok", "Uploaded! Click Save & Publish to apply live.");
      return json.url;
    } catch {
      showToast("err", "Upload request failed.");
      return null;
    } finally {
      setUploadingKey(null);
    }
  };

  const notifyLiveTabs = () => {
    router.refresh();
    try {
      window.localStorage.setItem("ag-cms-updated", String(Date.now()));
    } catch {
      // localStorage unavailable
    }
    try {
      const ch = new BroadcastChannel("ag-portfolio-cms");
      ch.postMessage({ type: "cms-updated", ts: Date.now() });
      ch.close();
    } catch {
      // BroadcastChannel unavailable
    }
  };

  const handleSave = async () => {
    if (!profile || !projects) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, projects }),
      });
      const data = (await res.json()) as {
        updatedAt?: string;
        error?: string;
      };
      if (!res.ok) {
        showToast("err", data.error || "Save failed.");
        return;
      }
      setUpdatedAt(data.updatedAt || new Date().toISOString());
      setDirty(false);
      notifyLiveTabs();
      showToast("ok", "Saved and published. Live pages refreshed.");
    } catch {
      showToast("err", "Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (
      !window.confirm(
        "Reset all content back to the original baseline profile and projects?"
      )
    ) {
      return;
    }
    const res = await fetch("/api/admin/content/reset", { method: "POST" });
    if (res.ok) {
      await loadContent();
      notifyLiveTabs();
      showToast("ok", "Restored baseline portfolio defaults.");
    } else {
      showToast("err", "Failed to reset defaults.");
    }
  };

  const handleExport = () => {
    if (!profile || !projects) return;
    const blob = new Blob(
      [JSON.stringify({ profile, projects, updatedAt }, null, 2)],
      { type: "application/json" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "akash-garg-portfolio-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div className="blueprint-grid flex min-h-[75vh] items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-7 shadow-[var(--shadow-card)]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1 font-mono text-xs text-[var(--accent)]">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            PORTFOLIO ADMIN CMS
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-[var(--ink-primary)]">
            Admin Sign In
          </h1>
          <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
            Manage profile details, photos, resume PDF, projects, skills, awards,
            and certifications.
          </p>

          {!configured ? (
            <div className="mt-5 rounded-xl border border-[var(--warning)]/50 bg-[var(--warning-soft)] p-4 font-mono text-xs leading-relaxed text-[var(--warning)]">
              <div className="font-bold">Setup Required: ADMIN_PASSWORD</div>
              <p className="mt-1">
                Set <code>ADMIN_PASSWORD</code> (and optionally{" "}
                <code>ADMIN_EMAIL</code> &amp; <code>ADMIN_SESSION_SECRET</code>)
                in your local <code>.env</code> or Netlify Environment Variables
                (marked as Secret), then redeploy/restart.
              </p>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-email" className={labelCls}>
                  Admin Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <label htmlFor="admin-password" className={labelCls}>
                  Admin Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter ADMIN_PASSWORD"
                  className={inputCls}
                />
              </div>

              {authError && (
                <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 font-mono text-xs text-red-400">
                  {authError}
                </div>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full rounded-lg bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold text-slate-950 shadow-[var(--shadow-glow)] hover:brightness-110 disabled:opacity-60"
              >
                {loggingIn ? "Signing In..." : "Sign In to Admin Console"}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  if (!profile || !projects) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 font-mono text-sm text-[var(--ink-muted)]">
        Loading portfolio workspace...
      </div>
    );
  }

  const updateProfile = (next: ProfileData) => {
    setProfile(next);
    setDirty(true);
  };

  const updateProjects = (next: ProjectItem[]) => {
    setProjects(next);
    setDirty(true);
  };

  const tabs: { id: TabId; label: string }[] = [
    { id: "overview", label: "Overview & Media" },
    { id: "projects", label: `Projects (${projects.length})` },
    { id: "experience", label: `Experience (${profile.experience.length})` },
    { id: "skills", label: `Skills & AI (${profile.skillGroups.length})` },
    { id: "credentials", label: "Awards, Certs & Sim" },
  ];

  return (
    <div className="blueprint-grid min-h-screen pb-20 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Sticky Admin Header Bar */}
        <div className="sticky top-16 z-30 mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 p-4 shadow-[var(--shadow-card)] lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded bg-[var(--telemetry-soft)] px-2 py-0.5 font-semibold text-[var(--telemetry)]">
                STORAGE: {storageMode.toUpperCase()}
              </span>
              {dirty ? (
                <span className="rounded bg-[var(--warning-soft)] px-2 py-0.5 font-semibold text-[var(--warning)]">
                  UNSAVED CHANGES
                </span>
              ) : (
                <span className="text-[var(--ink-muted)]">
                  SYNCED {updatedAt ? `· ${new Date(updatedAt).toLocaleString()}` : ""}
                </span>
              )}
            </div>
            <h1 className="mt-1 font-display text-xl font-bold">
              Portfolio Content Manager
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-slate-950 shadow-[var(--shadow-glow)] hover:brightness-110 disabled:opacity-60"
            >
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
              {saving ? "Saving..." : "Save & Publish"}
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-secondary)] hover:border-[var(--accent)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export JSON
            </button>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 font-mono text-xs text-[var(--ink-secondary)] hover:border-[var(--accent)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              View Live
            </a>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-2 font-mono text-xs text-[var(--ink-muted)] hover:border-red-500/40 hover:text-red-400"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-2 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>

        {toast && (
          <div
            role="status"
            className={`mb-6 flex items-center gap-2 rounded-xl border px-4 py-3 font-mono text-xs ${
              toast.type === "ok"
                ? "border-[var(--telemetry)]/50 bg-[var(--telemetry-soft)] text-[var(--telemetry)]"
                : "border-red-500/50 bg-red-500/10 text-red-400"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{toast.msg}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? "bg-[var(--accent)] font-semibold text-slate-950"
                  : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Panels */}
        {activeTab === "overview" && (
          <OverviewEditor
            profile={profile}
            onChange={updateProfile}
            onUpload={handleUpload}
            uploadingKey={uploadingKey}
          />
        )}

        {activeTab === "projects" && (
          <ProjectsEditor
            projects={projects}
            onChange={updateProjects}
            onUpload={handleUpload}
            uploadingKey={uploadingKey}
          />
        )}

        {activeTab === "experience" && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() =>
                updateProfile({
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
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold">
                    {exp.client} — {exp.projectTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      updateProfile({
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
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className={labelCls}>Client</label>
                    <input
                      type="text"
                      value={exp.client}
                      onChange={(e) => {
                        const next = [...profile.experience];
                        next[idx] = { ...exp, client: e.target.value };
                        updateProfile({ ...profile, experience: next });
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
                        updateProfile({ ...profile, experience: next });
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
                        updateProfile({ ...profile, experience: next });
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
                        updateProfile({ ...profile, experience: next });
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
                        updateProfile({ ...profile, experience: next });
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
                      updateProfile({ ...profile, experience: next });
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
                      updateProfile({ ...profile, experience: next });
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
                      updateProfile({ ...profile, experience: next });
                    }}
                    className={inputCls}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "skills" && (
          <div className="space-y-6">
            {/* AI Badge */}
            <div className="rounded-xl border border-[var(--accent)]/40 bg-[var(--bg-surface)] p-5 space-y-4">
              <h3 className="font-display text-base font-bold">
                AI &amp; Agentic Showcase + Featured Certification Badge
              </h3>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className={labelCls}>Badge Title</label>
                  <input
                    type="text"
                    value={profile.aiShowcase.certificationBadge.title}
                    onChange={(e) =>
                      updateProfile({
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
                      updateProfile({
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
                      updateProfile({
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
            </div>

            {/* Skill Groups */}
            {profile.skillGroups.map((group, gIdx) => (
              <div
                key={group.id}
                className="space-y-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
              >
                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className={labelCls}>Category</label>
                    <input
                      type="text"
                      value={group.category}
                      onChange={(e) => {
                        const next = [...profile.skillGroups];
                        next[gIdx] = { ...group, category: e.target.value };
                        updateProfile({ ...profile, skillGroups: next });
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
                        updateProfile({ ...profile, skillGroups: next });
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
                          updateProfile({ ...profile, skillGroups: next });
                        }}
                      />
                      Highlight Group
                    </label>
                  </div>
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
                            context: rest.join("|").trim() || "Applied in production engineering.",
                          };
                        });
                      const next = [...profile.skillGroups];
                      next[gIdx] = { ...group, items: nextItems };
                      updateProfile({ ...profile, skillGroups: next });
                    }}
                    className={inputCls}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "credentials" && (
          <div className="space-y-6">
            {/* Certifications */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold">Certifications</h3>
                <button
                  type="button"
                  onClick={() =>
                    updateProfile({
                      ...profile,
                      certifications: [
                        ...profile.certifications,
                        {
                          id: `cert-${Date.now()}`,
                          title: "New Certification",
                          issuer: "Issuer",
                          date: "2026",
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
                    <div className="sm:col-span-4">
                      <label className={labelCls}>Title</label>
                      <input
                        type="text"
                        value={cert.title}
                        onChange={(e) => {
                          const next = [...profile.certifications];
                          next[cIdx] = { ...cert, title: e.target.value };
                          updateProfile({ ...profile, certifications: next });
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
                          updateProfile({ ...profile, certifications: next });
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
                          updateProfile({ ...profile, certifications: next });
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
                          updateProfile({ ...profile, certifications: next });
                        }}
                        placeholder="https://..."
                        className={inputCls}
                      />
                    </div>
                    <div className="flex items-center justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateProfile({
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
                    updateProfile({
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
                    <div className="sm:col-span-5">
                      <label className={labelCls}>Title</label>
                      <input
                        type="text"
                        value={award.title}
                        onChange={(e) => {
                          const next = [...profile.awards];
                          next[aIdx] = { ...award, title: e.target.value };
                          updateProfile({ ...profile, awards: next });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div className="sm:col-span-3">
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
                          updateProfile({ ...profile, awards: next });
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
                          updateProfile({ ...profile, awards: next });
                        }}
                        className={inputCls}
                      />
                    </div>
                    <div className="flex items-center justify-end sm:col-span-1">
                      <button
                        type="button"
                        onClick={() =>
                          updateProfile({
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

            {/* Education & Signature Work */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
                <h3 className="font-display text-base font-bold">Education</h3>
                <div>
                  <label className={labelCls}>Degree</label>
                  <input
                    type="text"
                    value={profile.education.degree}
                    onChange={(e) =>
                      updateProfile({
                        ...profile,
                        education: { ...profile.education, degree: e.target.value },
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Institution</label>
                  <input
                    type="text"
                    value={profile.education.institution}
                    onChange={(e) =>
                      updateProfile({
                        ...profile,
                        education: {
                          ...profile.education,
                          institution: e.target.value,
                        },
                      })
                    }
                    className={inputCls}
                  />
                </div>
                <div>
                  <label className={labelCls}>Graduation Year</label>
                  <input
                    type="text"
                    value={profile.education.year}
                    onChange={(e) =>
                      updateProfile({
                        ...profile,
                        education: { ...profile.education, year: e.target.value },
                      })
                    }
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
                <h3 className="font-display text-base font-bold">
                  Signature Architecture Simulator
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className={labelCls}>Before (ms)</label>
                    <input
                      type="number"
                      value={profile.signatureWork.beforeMs}
                      onChange={(e) =>
                        updateProfile({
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
                        updateProfile({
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
                        updateProfile({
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
                </div>
                <div>
                  <label className={labelCls}>Daily Volume</label>
                  <input
                    type="text"
                    value={profile.signatureWork.dailyVolume}
                    onChange={(e) =>
                      updateProfile({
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
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
