"use client";

import React, { useEffect, useRef } from "react";
import { ArrowRight, Download, Mail, Terminal } from "lucide-react";
import { profile as defaultProfile, type ProfileData } from "@/data/profile";

interface GraphNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  hub: boolean;
  label?: string;
}

interface Pulse {
  from: number;
  to: number;
  t: number;
  speed: number;
}

function ServiceTopologyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let destroyed = false;
    let isDark = document.documentElement.classList.contains("dark");
    const pointer = { x: -9999, y: -9999, active: false };

    const observer = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const labels = [
      "API-GW",
      "CAMEL",
      "WMQ",
      "ACTIVEMQ",
      "AUTH-JWT",
      "POSTGRES",
      "AWS-S3",
      "MCP",
    ];

    const nodes: GraphNode[] = [];
    const pulses: Pulse[] = [];

    const initGraph = () => {
      nodes.length = 0;
      pulses.length = 0;
      const count = width < 640 ? 14 : 26;
      for (let i = 0; i < count; i++) {
        const hub = i < labels.length;
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: hub ? 4.2 : 2.2 + Math.random() * 1.4,
          hub,
          label: hub ? labels[i] : undefined,
        });
      }
      for (let i = 0; i < 6; i++) {
        pulses.push({
          from: i % count,
          to: (i * 3 + 5) % count,
          t: Math.random(),
          speed: 0.006 + Math.random() * 0.006,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0 && width > 0 && height > 0) {
        initGraph();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", handlePointerMove);
    canvas.addEventListener("pointerleave", handlePointerLeave);

    let lastTime = 0;
    const minInterval = 33; // Cap at ~30fps to preserve battery & main-thread headroom

    const drawFrame = (now: number, animate: boolean) => {
      if (destroyed) return;
      if (animate && now - lastTime < minInterval) {
        rafId = requestAnimationFrame((t) => drawFrame(t, true));
        return;
      }
      lastTime = now;

      const lineBase = isDark ? "148, 163, 184" : "51, 65, 85";
      const accentRgb = isDark ? "34, 211, 238" : "2, 132, 199";
      const emeraldRgb = isDark ? "16, 185, 129" : "5, 150, 105";

      ctx.clearRect(0, 0, width, height);

      if (animate) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 24 || n.x > width - 24) n.vx *= -1;
          if (n.y < 24 || n.y > height - 24) n.vy *= -1;
          n.x = Math.max(20, Math.min(width - 20, n.x));
          n.y = Math.max(20, Math.min(height - 20, n.y));

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const d = Math.hypot(dx, dy);
            if (d > 10 && d < 170) {
              n.x += dx * 0.005;
              n.y += dy * 0.005;
            }
          }
        }
      }

      const maxDist = width < 640 ? 130 : 175;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * (isDark ? 0.24 : 0.18);
            ctx.strokeStyle = `rgba(${lineBase}, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const dp = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (dp < 165) {
            const alpha = (1 - dp / 165) * 0.45;
            ctx.strokeStyle = `rgba(${accentRgb}, ${alpha})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      if (animate) {
        for (const p of pulses) {
          p.t += p.speed;
          if (p.t >= 1) {
            p.t = 0;
            p.from = p.to;
            let best = (p.from + 1) % nodes.length;
            let bestD = Infinity;
            for (let k = 0; k < nodes.length; k++) {
              if (k === p.from) continue;
              const d = Math.hypot(
                nodes[k].x - nodes[p.from].x,
                nodes[k].y - nodes[p.from].y
              );
              if (d < maxDist && d < bestD && Math.random() > 0.35) {
                best = k;
                bestD = d;
              }
            }
            p.to = best;
          }
          const a = nodes[p.from];
          const b = nodes[p.to];
          if (a && b && Math.hypot(a.x - b.x, a.y - b.y) < maxDist * 1.25) {
            const px = a.x + (b.x - a.x) * p.t;
            const py = a.y + (b.y - a.y) * p.t;
            ctx.fillStyle = `rgba(${emeraldRgb}, 0.9)`;
            ctx.beginPath();
            ctx.arc(px, py, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      for (const n of nodes) {
        const nearCursor =
          pointer.active && Math.hypot(n.x - pointer.x, n.y - pointer.y) < 150;
        ctx.fillStyle =
          n.hub || nearCursor
            ? `rgba(${accentRgb}, 0.9)`
            : `rgba(${lineBase}, ${isDark ? 0.5 : 0.45})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, nearCursor ? n.r * 1.35 : n.r, 0, Math.PI * 2);
        ctx.fill();

        if (n.hub && n.label) {
          ctx.strokeStyle = `rgba(${accentRgb}, 0.32)`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 5, 0, Math.PI * 2);
          ctx.stroke();

          ctx.font = "500 10px monospace";
          ctx.fillStyle = `rgba(${lineBase}, ${isDark ? 0.72 : 0.75})`;
          ctx.fillText(n.label, n.x + 11, n.y + 3);
        }
      }

      if (animate) {
        rafId = requestAnimationFrame((t) => drawFrame(t, true));
      }
    };

    const timerId = globalThis.setTimeout(() => {
      if (destroyed) return;
      resize();
      if (prefersReduced) {
        drawFrame(0, false);
      } else {
        rafId = requestAnimationFrame((t) => drawFrame(t, true));
      }
    }, 900);

    return () => {
      destroyed = true;
      globalThis.clearTimeout(timerId);
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-auto absolute inset-0 h-full w-full opacity-80"
    />
  );
}

export function HeroSection({ profile = defaultProfile }: { profile?: ProfileData }) {
  return (
    <section
      id="hero"
      className="blueprint-grid relative overflow-hidden border-b border-[var(--border-hairline)]"
    >
      {/* Interactive Microservice Topology Graph */}
      <div className="absolute inset-0">
        <ServiceTopologyCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,var(--accent-soft),transparent_55%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-[var(--bg-canvas)]/35 to-[var(--bg-canvas)]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8 lg:pb-28 lg:pt-28">
        <div className="max-w-4xl">
          <div className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-3.5 py-1.5 font-mono text-xs text-[var(--ink-secondary)] shadow-[var(--shadow-card)]">
            <span className="inline-flex h-2 w-2 rounded-full bg-[var(--telemetry)] shadow-[0_0_8px_var(--telemetry)]" />
            <span>
              {profile.employerRole} @ {profile.employer}
            </span>
            <span className="hidden text-[var(--border-strong)] sm:inline">
              |
            </span>
            <span className="text-[var(--accent)]">
              {profile.heroBadgeText ||
                "Claude Certified Associate (Anthropic, Oct 2026)"}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-6xl lg:text-7xl lg:leading-[1.03]">
            {profile.name}
          </h1>

          <p className="mt-3 font-display text-xl font-semibold tracking-tight text-[var(--accent)] sm:text-2xl lg:text-3xl">
            {profile.title}
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {profile.oneLiner}
          </p>

          {/* Tagline Stack */}
          <ul
            aria-label="Core technology stack"
            className="mt-6 flex flex-wrap gap-2"
          >
            {profile.taglineStack.map((tech) => (
              <li
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 px-2.5 py-1 font-mono text-xs text-[var(--ink-secondary)]"
              >
                <Terminal
                  className="h-3 w-3 text-[var(--accent)]"
                  aria-hidden="true"
                />
                {tech}
              </li>
            ))}
          </ul>

          {/* Primary CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 font-mono text-sm font-semibold text-slate-950 shadow-[var(--shadow-glow)] transition-transform duration-150 hover:-translate-y-0.5 hover:brightness-110 active:scale-[0.98]"
            >
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={profile.resume.href}
              download={profile.resume.filename}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 font-mono text-sm font-medium text-[var(--ink-primary)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/80 px-5 py-3 font-mono text-sm font-medium text-[var(--ink-secondary)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--ink-primary)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
