import React from "react";
import { Award, BadgeCheck, GraduationCap, Trophy } from "lucide-react";
import { profile as defaultProfile, type ProfileData } from "@/data/profile";
import { SectionHeader } from "@/components/ui/BlueprintChrome";

export function CredentialsSection({ profile = defaultProfile }: { profile?: ProfileData }) {
  const educations =
    profile.educations && profile.educations.length > 0
      ? profile.educations
      : [{ id: "primary-edu", ...profile.education }];

  return (
    <section
      id="credentials"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={
            profile.sectionHeaders?.credentials.eyebrow ??
            "08 // AWARDS, CERTIFICATIONS & EDUCATION"
          }
          title={
            profile.sectionHeaders?.credentials.title ??
            "Recognition & Academic Foundation"
          }
          description={
            profile.sectionHeaders?.credentials.description ??
            "Consistent delivery honors across Tata Consultancy Services alongside Anthropic and full-stack certifications."
          }
        />

        {/* Awards Row */}
        <div>
          <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
            <Trophy className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            Awards & Recognition
          </h3>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {profile.awards.map((award) => (
              <div
                key={award.id}
                className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
              >
                <Award
                  className="h-5 w-5 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <div className="mt-3 font-display text-sm font-bold text-[var(--ink-primary)]">
                  {award.title}
                </div>
                {award.years ? (
                  <div className="mt-1 font-mono text-xs font-medium text-[var(--telemetry)]">
                    {award.years}
                  </div>
                ) : null}
                <div className="mt-1.5 font-mono text-[11px] text-[var(--ink-muted)]">
                  {award.issuer}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Education Split */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
              <BadgeCheck
                className="h-4 w-4 text-[var(--accent)]"
                aria-hidden="true"
              />
              Certifications
            </h3>
            <div className="grid gap-3.5 sm:grid-cols-3">
              {profile.certifications.map((cert) => (
                <div
                  key={cert.id}
                  className={`flex flex-col justify-between rounded-xl border p-4 shadow-[var(--shadow-card)] ${
                    cert.featured
                      ? "border-[var(--accent)]/60 bg-[var(--accent-soft)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                  }`}
                >
                  <div>
                    <div className="font-mono text-[10px] tracking-wider text-[var(--ink-muted)] uppercase">
                      {cert.issuer}
                    </div>
                    <div className="mt-1.5 font-display text-sm font-bold text-[var(--ink-primary)]">
                      {cert.title}
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[var(--telemetry)]">
                      {cert.date || "Completed"}
                    </span>
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--accent)] underline-offset-4 hover:underline"
                      >
                        Verify
                      </a>
                    ) : (
                      <span className="text-[var(--ink-muted)]">[ADD LINK]</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-5">
            <h3 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
              <GraduationCap
                className="h-4 w-4 text-[var(--accent)]"
                aria-hidden="true"
              />
              Education
            </h3>
            <div className="space-y-3">
              {educations.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]"
                >
                  <div>
                    <span className="inline-block rounded bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--accent)]">
                      Class of {edu.year}
                    </span>
                    <h4 className="mt-3 font-display text-lg font-bold text-[var(--ink-primary)]">
                      {edu.degree}
                    </h4>
                    <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
                      {edu.institution}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-[var(--border-hairline)] pt-3 font-mono text-[11px] text-[var(--ink-muted)]">
                    UNDERGRADUATE ENGINEERING DEGREE
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
