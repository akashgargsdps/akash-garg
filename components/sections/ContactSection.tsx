"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { profile as defaultProfile, type ProfileData } from "@/data/profile";
import { MagneticWrap, SectionHeader } from "@/components/ui/BlueprintChrome";

export function ContactSection({ profile = defaultProfile }: { profile?: ProfileData }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (profile.contact.formspreeEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(profile.contact.formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        });
        if (res.ok) {
          setStatus("sent");
          setName("");
          setEmail("");
          setMessage("");
          return;
        }
        setStatus("error");
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nReply Email: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={
            profile.sectionHeaders?.contact.eyebrow ?? "08 // CONTACT"
          }
          title={
            profile.sectionHeaders?.contact.title ?? "Initiate a Conversation"
          }
          description={
            profile.sectionHeaders?.contact.description ??
            "Reach out for senior Java backend engineering, enterprise integration architecture, or agentic AI collaboration."
          }
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]">
              <div className="font-mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
                Direct Channels
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {profile.contactSection?.directChannelsBody ??
                  "Prefer direct outreach? Send an email or connect on LinkedIn or GitHub."}
              </p>

              <div className="mt-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <Mail
                      className="h-4 w-4 shrink-0 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="truncate font-mono text-xs text-[var(--ink-primary)] hover:text-[var(--accent)] sm:text-sm"
                    >
                      {profile.contact.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-[var(--telemetry)]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <MagneticWrap>
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold text-slate-950 shadow-[var(--shadow-glow)] transition-transform hover:brightness-110"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Email Me
                    </a>
                  </MagneticWrap>

                  <MagneticWrap>
                    <a
                      href={profile.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <LinkedInIcon className="h-4 w-4" />
                      LinkedIn
                    </a>
                  </MagneticWrap>

                  {profile.contact.githubUrl ? (
                    <MagneticWrap>
                      <a
                        href={profile.contact.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        GitHub
                      </a>
                    </MagneticWrap>
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form (Mailto / Optional Formspree) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs font-medium text-[var(--ink-secondary)]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context on your backend architecture, role, or integration challenge..."
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 font-mono text-xs font-semibold text-slate-950 shadow-[var(--shadow-glow)] transition-transform hover:brightness-110 disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>

                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {status === "sent"
                    ? "Draft ready in your email client."
                    : status === "error"
                    ? "Submission failed — use direct email button."
                    : "Send a message directly via your email client."}
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
