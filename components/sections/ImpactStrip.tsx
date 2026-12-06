"use client";

import React, { useEffect, useRef } from "react";
import { profile as defaultProfile, type ProfileData } from "@/data/profile";

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimatedRef.current) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || hasAnimatedRef.current) return;
        hasAnimatedRef.current = true;
        observer.disconnect();

        const duration = 900;
        const start = performance.now();

        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${Math.round(eased * value)}${suffix}`;
          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          }
        };

        rafId = requestAnimationFrame(step);
      },
      { rootMargin: "-20px" }
    );

    const timer = globalThis.setTimeout(() => {
      observer.observe(el);
    }, 350);

    return () => {
      globalThis.clearTimeout(timer);
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [suffix, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function ImpactStrip({ profile = defaultProfile }: { profile?: ProfileData }) {
  return (
    <section
      aria-label="Key Career Impact Metrics"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {profile.impactMetrics.map((metric, idx) => (
            <div
              key={metric.id}
              className="group relative rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 p-4 transition-colors hover:border-[var(--accent)]"
            >
              <div className="font-mono text-[10px] tracking-widest text-[var(--ink-muted)] uppercase">
                METRIC 0{idx + 1}
              </div>
              <div className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-4xl">
                <span className="text-[var(--accent)]">
                  <AnimatedCounter value={metric.value} suffix={metric.suffix} />
                </span>
              </div>
              <div className="mt-1 font-mono text-xs font-semibold text-[var(--ink-primary)]">
                {metric.label}
              </div>
              <p className="mt-1 text-xs leading-snug text-[var(--ink-muted)]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
