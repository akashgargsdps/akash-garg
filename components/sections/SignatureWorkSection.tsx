"use client";

import React, { useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { ArrowRight, GitFork, Layers, Play, ShieldAlert, Zap } from "lucide-react";
import { profile as defaultProfile, type ProfileData } from "@/data/profile";
import { SectionHeader } from "@/components/ui/BlueprintChrome";
import { AsyncMotionBoundary } from "@/components/providers/AsyncMotionBoundary";

type RouteMode = "after" | "before";

const vendors = [
  { id: "v1", name: "Vendor A", seqDelay: 0, beforeWidth: 32, afterWidth: 46 },
  { id: "v2", name: "Vendor B", seqDelay: 0.3, beforeWidth: 34, afterWidth: 52 },
  { id: "v3", name: "Vendor C", seqDelay: 0.6, beforeWidth: 34, afterWidth: 44 },
];

export function SignatureWorkSection({ profile = defaultProfile }: { profile?: ProfileData }) {
  const prefersReduced = useReducedMotion();
  const [mode, setMode] = useState<RouteMode>("after");
  const [traceRun, setTraceRun] = useState(1);

  const isParallel = mode === "after";
  const currentMs = isParallel
    ? profile.signatureWork.afterMs
    : profile.signatureWork.beforeMs;

  const triggerTrace = (nextMode?: RouteMode) => {
    if (nextMode) setMode(nextMode);
    setTraceRun((n) => n + 1);
  };

  return (
    <AsyncMotionBoundary>
    <section
      id="signature-work"
      className="blueprint-grid-fine border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={profile.signatureWork.eyebrow}
          title={profile.signatureWork.title}
          description={profile.signatureWork.subtitle}
        />

        <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] sm:p-8">
          {/* Control Toolbar */}
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 lg:flex-row lg:items-center">
            <div
              role="group"
              aria-label="Route execution mode comparison"
              className="inline-flex flex-wrap gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-1.5"
            >
              <button
                type="button"
                onClick={() => triggerTrace("before")}
                aria-pressed={mode === "before"}
                className={`rounded-lg px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
                  mode === "before"
                    ? "bg-[var(--warning-soft)] text-[var(--warning)] ring-1 ring-[var(--warning)]/40"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                Before: Sequential ({profile.signatureWork.beforeMs} ms)
              </button>
              <button
                type="button"
                onClick={() => triggerTrace("after")}
                aria-pressed={mode === "after"}
                className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                  mode === "after"
                    ? "bg-[var(--telemetry-soft)] text-[var(--telemetry)] ring-1 ring-[var(--telemetry)]/50"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                }`}
              >
                After: Parallel Multicast ({profile.signatureWork.afterMs} ms · -
                {profile.signatureWork.reductionPercent}%)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 font-mono text-xs text-[var(--ink-secondary)]">
                Throughput:{" "}
                <span className="font-semibold text-[var(--accent)]">
                  {profile.signatureWork.dailyVolume}
                </span>
              </div>
              <button
                type="button"
                onClick={() => triggerTrace()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-slate-950"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Replay Trace
              </button>
            </div>
          </div>

          {/* Interactive Architecture Flow */}
          <div className="mt-8 grid items-center gap-4 lg:grid-cols-11">
            {/* Step 1: Client Request */}
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 lg:col-span-2">
              <div className="font-mono text-[10px] text-[var(--ink-muted)] uppercase">
                01 // INGRESS
              </div>
              <div className="mt-1 font-display text-sm font-bold text-[var(--ink-primary)]">
                Client Request
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                REST / ActiveMQ / WMQ
              </p>
            </div>

            <div className="hidden justify-center lg:col-span-1 lg:flex">
              <ArrowRight className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
            </div>

            {/* Step 2: Apache Camel Route */}
            <div className="rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-4 lg:col-span-2">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[var(--accent)] uppercase">
                <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                02 // CAMEL ROUTE
              </div>
              <div className="mt-1 font-display text-sm font-bold text-[var(--ink-primary)]">
                {isParallel ? "Parallel Multicast" : "Sequential Hop"}
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--ink-secondary)]">
                XML / JSON / CV2 Transform
              </p>
            </div>

            {/* Step 3: Three External Vendors */}
            <div className="space-y-2.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 lg:col-span-3">
              <div className="flex items-center justify-between font-mono text-[10px] text-[var(--ink-muted)] uppercase">
                <span>03 // 3 EXTERNAL VENDORS</span>
                <span
                  className={
                    isParallel
                      ? "font-semibold text-[var(--telemetry)]"
                      : "text-[var(--warning)]"
                  }
                >
                  {isParallel ? "CONCURRENT" : "SERIALIZED"}
                </span>
              </div>

              {vendors.map((vendor, idx) => {
                const vendorName =
                  profile.signatureWork.vendorLabels?.[idx] || vendor.name;
                return (
                <div key={`${vendor.id}-${traceRun}-${mode}`} className="space-y-1">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[var(--ink-secondary)]">
                    <span>{vendorName}</span>
                    <span className="text-[10px] text-[var(--ink-muted)]">
                      {isParallel ? "parallel dispatch" : `wait step ${idx + 1}`}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <m.div
                      initial={prefersReduced ? false : { width: 0, x: 0 }}
                      animate={{
                        width: isParallel ? `${vendor.afterWidth}%` : `${vendor.beforeWidth}%`,
                        x: isParallel ? "0%" : `${idx * 30}%`,
                      }}
                      transition={{
                        duration: prefersReduced ? 0 : 0.45,
                        delay: prefersReduced ? 0 : isParallel ? 0.05 : vendor.seqDelay,
                        ease: "easeOut",
                      }}
                      className={`h-full rounded-full ${
                        isParallel ? "bg-[var(--telemetry)]" : "bg-[var(--warning)]"
                      }`}
                    />
                  </div>
                </div>
                );
              })}
            </div>

            <div className="hidden justify-center lg:col-span-1 lg:flex">
              <ArrowRight className="h-5 w-5 text-[var(--telemetry)]" aria-hidden="true" />
            </div>

            {/* Step 4: Aggregator & Response */}
            <div className="rounded-xl border border-[var(--telemetry)]/40 bg-[var(--telemetry-soft)] p-4 lg:col-span-2">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[var(--telemetry)] uppercase">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                04 // AGGREGATOR
              </div>
              <div className="mt-1 font-display text-sm font-bold text-[var(--ink-primary)]">
                Unified Response
              </div>
              <p className="mt-1 font-mono text-[11px] text-[var(--ink-secondary)]">
                Split / Aggregate · {currentMs} ms
              </p>
            </div>
          </div>

          {/* Animated Before / After Latency Comparison */}
          <div className="mt-8 grid gap-4 border-t border-[var(--border-hairline)] pt-6 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-[var(--ink-muted)]">
                  Baseline Sequential Route
                </span>
                <span className="font-semibold text-[var(--warning)]">
                  {profile.signatureWork.beforeMs} ms
                </span>
              </div>
              <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <m.div
                  key={`before-${traceRun}`}
                  initial={prefersReduced ? false : { width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: prefersReduced ? 0 : 0.7, ease: "easeOut" }}
                  className="h-full rounded-full bg-[var(--warning)]/80"
                />
              </div>
            </div>

            <div className="rounded-xl border border-[var(--telemetry)]/35 bg-[var(--bg-canvas)] p-4">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="flex items-center gap-1.5 text-[var(--ink-primary)]">
                  <Zap className="h-3.5 w-3.5 text-[var(--telemetry)]" aria-hidden="true" />
                  Parallel Multicast + Aggregation
                </span>
                <span className="font-bold text-[var(--telemetry)]">
                  {profile.signatureWork.afterMs} ms (-
                  {profile.signatureWork.reductionPercent}%)
                </span>
              </div>
              <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                <m.div
                  key={`after-${traceRun}`}
                  initial={prefersReduced ? false : { width: 0 }}
                  animate={{
                    width: `${Math.round(
                      (profile.signatureWork.afterMs /
                        profile.signatureWork.beforeMs) *
                        100
                    )}%`,
                  }}
                  transition={{ duration: prefersReduced ? 0 : 0.55, ease: "easeOut" }}
                  className="h-full rounded-full bg-[var(--telemetry)]"
                />
              </div>
            </div>
          </div>

          <p className="mt-5 flex items-center gap-2 font-mono text-[11px] text-[var(--ink-muted)]">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
            {profile.signatureWork.confidentialityNote}
          </p>
        </div>
      </div>
    </section>
    </AsyncMotionBoundary>
  );
}
