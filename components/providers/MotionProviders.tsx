"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { CustomCursor, ScrollProgressBar } from "@/components/ui/BlueprintChrome";

export function MotionProviders({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const mountedAtRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();

    const triggerRefreshIfUpdated = () => {
      try {
        const ts = Number(window.localStorage.getItem("ag-cms-updated") || "0");
        if (ts > mountedAtRef.current) {
          mountedAtRef.current = ts;
          router.refresh();
        }
      } catch {
        // localStorage unavailable
      }
    };

    let ch: BroadcastChannel | null = null;
    try {
      ch = new BroadcastChannel("ag-portfolio-cms");
      ch.onmessage = (event) => {
        if (event.data?.type === "cms-updated") {
          mountedAtRef.current = Date.now();
          router.refresh();
        }
      };
    } catch {
      // BroadcastChannel unsupported
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === "ag-cms-updated") {
        triggerRefreshIfUpdated();
      }
    };

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        triggerRefreshIfUpdated();
      }
    };

    window.addEventListener("storage", onStorage);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      ch?.close();
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [router]);

  return (
    <>
      <ScrollProgressBar />
      <CustomCursor />
      {children}
    </>
  );
}
