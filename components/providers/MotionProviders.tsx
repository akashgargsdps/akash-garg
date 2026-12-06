"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { CustomCursor, ScrollProgressBar } from "@/components/ui/BlueprintChrome";

export function MotionProviders({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    let ch: BroadcastChannel | null = null;
    try {
      ch = new BroadcastChannel("ag-portfolio-cms");
      ch.onmessage = (event) => {
        if (event.data?.type === "cms-updated") {
          router.refresh();
        }
      };
    } catch {
      // BroadcastChannel unsupported
    }

    return () => {
      ch?.close();
    };
  }, [router]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      return;
    }

    let destroyed = false;
    let rafId = 0;
    let lenisInstance: { raf: (t: number) => void; destroy: () => void } | null =
      null;

    const initLenis = async () => {
      if (destroyed || lenisInstance) return;
      const { default: Lenis } = await import("lenis");
      if (destroyed) return;

      const lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenisInstance = lenis;

      const raf = (time: number) => {
        if (destroyed) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    };

    const onFirstScrollInput = () => {
      void initLenis();
    };

    window.addEventListener("wheel", onFirstScrollInput, {
      once: true,
      passive: true,
    });
    window.addEventListener("touchstart", onFirstScrollInput, {
      once: true,
      passive: true,
    });

    return () => {
      destroyed = true;
      window.removeEventListener("wheel", onFirstScrollInput);
      window.removeEventListener("touchstart", onFirstScrollInput);
      cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
    };
  }, []);

  return (
    <>
      <ScrollProgressBar />
      <CustomCursor />
      {children}
    </>
  );
}
