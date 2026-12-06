import React from "react";
import Image from "next/image";
import { Building2, MapPin, ShieldCheck } from "lucide-react";
import { profile as defaultProfile, type ProfileData } from "@/data/profile";
import { SectionHeader } from "@/components/ui/BlueprintChrome";

export function AboutSection({ profile = defaultProfile }: { profile?: ProfileData }) {
  const photoSrc = profile.photoPlaceholder.src;
  const isDynamicMedia =
    photoSrc.startsWith("/api/media/") || photoSrc.startsWith("http");
  const header = profile.sectionHeaders?.about ?? {
    eyebrow: "01 // ABOUT",
    title: "Backend Craft Meets Enterprise Integration & Agentic AI",
    description:
      "Seven-plus years building fault-tolerant middleware, leading engineering teams, and scaling developer workflows.",
  };
  const highlights = profile.aboutHighlights ?? [
    { label: "Domains", value: "Logistics, Connected Car, Healthcare" },
    { label: "Leadership", value: "Led 7–8 Devs · Mentored 4–5 Juniors" },
    { label: "AI Credential", value: "Claude Certified Associate", accent: true },
  ];

  return (
    <section
      id="about"
      className="border-b border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={header.eyebrow}
          title={header.title}
          description={header.description}
        />

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait Placeholder Frame */}
          <div className="lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-card)]">
              <div className="relative aspect-square overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                <Image
                  src={photoSrc}
                  alt={profile.photoPlaceholder.alt}
                  width={640}
                  height={640}
                  unoptimized={isDynamicMedia}
                  className="h-full w-full object-cover"
                />
                {profile.photoPlaceholder.label ? (
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-3 py-2 font-mono text-xs">
                    <span className="font-semibold text-[var(--accent)]">
                      {profile.photoPlaceholder.label}
                    </span>
                    <span className="text-[var(--ink-muted)]">
                      /public/images/avatar
                    </span>
                  </div>
                ) : null}
              </div>

              <div className="mt-3 space-y-2 px-1 pb-1 font-mono text-xs text-[var(--ink-secondary)]">
                <div className="flex items-center gap-2">
                  <Building2
                    className="h-3.5 w-3.5 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>
                    {profile.employer} · {profile.employerRole}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin
                    className="h-3.5 w-3.5 text-[var(--accent)]"
                    aria-hidden="true"
                  />
                  <span>{profile.employerTenure}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Narrative */}
          <div className="space-y-5 lg:col-span-8">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-[var(--ink-secondary)] sm:text-[1.0625rem]">
                {profile.aboutStory.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 grid gap-3 border-t border-[var(--border-hairline)] pt-6 sm:grid-cols-3">
                {highlights.map((card, idx) => (
                  <div
                    key={`${card.label}-${idx}`}
                    className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
                  >
                    <div className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                      {card.label}
                    </div>
                    <div
                      className={`mt-1 flex items-center gap-1.5 font-display text-sm font-semibold ${
                        card.accent
                          ? "text-[var(--telemetry)]"
                          : "text-[var(--ink-primary)]"
                      }`}
                    >
                      {card.accent ? (
                        <ShieldCheck
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                      ) : null}
                      {card.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
