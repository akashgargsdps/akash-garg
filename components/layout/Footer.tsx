"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { profile as defaultProfile, type ProfileData } from "@/data/profile";

const footerLinks = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Experience" },
  { href: "/#signature-work", label: "Architecture" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#ai-agentic", label: "AI & MCP" },
  { href: "/#credentials", label: "Credentials" },
  { href: "/#contact", label: "Contact" },
];

export function Footer({ profile = defaultProfile }: { profile?: ProfileData }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[var(--ink-primary)]">
              <span className="flex h-7 w-7 items-center justify-center rounded border border-[var(--border-strong)] text-xs text-[var(--accent)]">
                {profile.initials}
              </span>
              <span>{profile.name}</span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
              {profile.title}.{" "}
              {profile.contactSection?.footerNote ??
                "Enterprise case studies are generalized and non-confidential."}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${profile.contact.email}`}
                aria-label={`Email ${profile.name}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Email
              </a>
              <a
                href={profile.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <LinkedInIcon className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              {profile.contact.githubUrl ? (
                <a
                  href={profile.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
              ) : null}
            </div>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-12">
            <div>
              <h3 className="mb-3 font-mono text-xs font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
                Quick Links
              </h3>
              <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                Back to top
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-hairline)] pt-6 font-mono text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js,
            TypeScript & Tailwind CSS.
          </p>
          <div className="flex items-center gap-4">
            <span>SYS.STATUS: OPERATIONAL // WCAG AA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
