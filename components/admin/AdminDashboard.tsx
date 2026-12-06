"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Lock,
  LogOut,
  RotateCcw,
  Save,
} from "lucide-react";
import type { ProfileData } from "@/data/profile";
import type { ProjectItem } from "@/data/projects";
import type { CmsStorageMode } from "@/lib/cms-store";
import {
  HeroMediaEditor,
  inputCls,
  labelCls,
  ProjectsEditor,
} from "@/components/admin/AdminEditors";
import {
  AboutMetricsEditor,
  ContactSimEditor,
  CredentialsEditor,
  ExperienceEditor,
  SkillsAiEditor,
} from "@/components/admin/AdminSecondaryEditors";

type TabId =
  | "hero"
  | "about"
  | "experience"
  | "projects"
  | "skills"
  | "credentials"
  | "contact";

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
  const [activeTab, setActiveTab] = useState<TabId>("hero");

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
    { id: "hero", label: "Hero & Media" },
    { id: "about", label: "About & Metrics" },
    { id: "experience", label: `Experience (${profile.experience.length})` },
    { id: "projects", label: `Projects (${projects.length})` },
    { id: "skills", label: `Skills & AI (${profile.skillGroups.length})` },
    {
      id: "credentials",
      label: `Awards & Certs (${profile.awards.length + profile.certifications.length})`,
    },
    { id: "contact", label: "Contact & Sim" },
  ];

  const projectsHeader = profile.sectionHeaders?.projects ?? {
    eyebrow: "05 // PROJECTS & CASE STUDIES",
    title: "Selected Systems & Generalized Case Studies",
    description:
      "Enterprise case studies omit confidential system names and secrets. Personal/AI slots are clearly marked for your upcoming repositories.",
  };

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
        {activeTab === "hero" && (
          <HeroMediaEditor
            profile={profile}
            onChange={updateProfile}
            onUpload={handleUpload}
            uploadingKey={uploadingKey}
          />
        )}

        {activeTab === "about" && (
          <AboutMetricsEditor profile={profile} onChange={updateProfile} />
        )}

        {activeTab === "experience" && (
          <ExperienceEditor profile={profile} onChange={updateProfile} />
        )}

        {activeTab === "projects" && (
          <ProjectsEditor
            projects={projects}
            header={projectsHeader}
            onHeaderChange={(nextHeader) =>
              updateProfile({
                ...profile,
                sectionHeaders: {
                  about: profile.sectionHeaders?.about ?? {
                    eyebrow: "01 // ABOUT",
                    title: "Backend Craft Meets Enterprise Integration & Agentic AI",
                    description: "",
                  },
                  experience: profile.sectionHeaders?.experience ?? {
                    eyebrow: "02 // EXPERIENCE",
                    title: "Enterprise Delivery Timeline",
                    description: "",
                  },
                  projects: nextHeader,
                  skills: profile.sectionHeaders?.skills ?? {
                    eyebrow: "06 // TECHNICAL MATRIX",
                    title: "Skills & Architecture Stack",
                    description: "",
                  },
                  credentials: profile.sectionHeaders?.credentials ?? {
                    eyebrow: "08 // AWARDS, CERTIFICATIONS & EDUCATION",
                    title: "Recognition & Academic Foundation",
                    description: "",
                  },
                  contact: profile.sectionHeaders?.contact ?? {
                    eyebrow: "09 // CONTACT",
                    title: "Initiate a Conversation",
                    description: "",
                  },
                },
              })
            }
            onChange={updateProjects}
            onUpload={handleUpload}
            uploadingKey={uploadingKey}
          />
        )}

        {activeTab === "skills" && (
          <SkillsAiEditor profile={profile} onChange={updateProfile} />
        )}

        {activeTab === "credentials" && (
          <CredentialsEditor profile={profile} onChange={updateProfile} />
        )}

        {activeTab === "contact" && (
          <ContactSimEditor profile={profile} onChange={updateProfile} />
        )}
      </div>
    </div>
  );
}
