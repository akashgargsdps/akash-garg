import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { cache } from "react";
import { getStore } from "@netlify/blobs";
import { profile as defaultProfile, type ProfileData } from "@/data/profile";
import { projects as defaultProjects, type ProjectItem } from "@/data/projects";

export interface PortfolioCmsData {
  profile: ProfileData;
  projects: ProjectItem[];
  updatedAt: string;
}

export type CmsStorageMode = "netlify-blobs" | "local-fs";

const LOCAL_DATA_DIR = path.join(process.cwd(), ".cms-data");
const LOCAL_CONTENT_FILE = path.join(LOCAL_DATA_DIR, "portfolio.json");
const LOCAL_MEDIA_DIR = path.join(LOCAL_DATA_DIR, "media");
const CONTENT_KEY = "portfolio-content-v1";
const READ_TIMEOUT_MS = 2800;

let loggedEnvDiagnostic = false;

function getStoreNames() {
  const isProd = process.env.CONTEXT === "production";
  return {
    contentStore: isProd ? "portfolio-cms-prod" : "portfolio-cms-preview",
    mediaStore: isProd ? "portfolio-media-prod" : "portfolio-media-preview",
  };
}

function hasBlobsRuntimeContext(): boolean {
  const globalCtx = (globalThis as Record<string, unknown>).netlifyBlobsContext;
  return Boolean(globalCtx || process.env.NETLIFY_BLOBS_CONTEXT);
}

function shouldUseNetlifyBlobs(): boolean {
  if (hasBlobsRuntimeContext()) return true;
  return Boolean(process.env.NETLIFY === "true" || process.env.SITE_ID);
}

export function getStorageMode(): CmsStorageMode {
  return shouldUseNetlifyBlobs() ? "netlify-blobs" : "local-fs";
}

function createTimedFetch(timeoutMs = 2400): typeof globalThis.fetch {
  return (input, init) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    if (init?.signal) {
      init.signal.addEventListener("abort", () => controller.abort(), {
        once: true,
      });
    }
    return globalThis
      .fetch(input, { ...init, signal: controller.signal })
      .finally(() => clearTimeout(timer));
  };
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`${label} timed out after ${ms}ms`));
    }, ms);
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

export function getDefaultPortfolioData(): PortfolioCmsData {
  return {
    profile: structuredClone(defaultProfile),
    projects: structuredClone(defaultProjects),
    updatedAt: new Date("2026-12-06T00:00:00Z").toISOString(),
  };
}

function mergeWithDefaults(partial: Partial<PortfolioCmsData>): PortfolioCmsData {
  const base = getDefaultPortfolioData();
  const incomingProfile = partial.profile ?? ({} as Partial<ProfileData>);

  const mergedProfile: ProfileData = {
    ...base.profile,
    ...incomingProfile,
    photoPlaceholder: {
      ...base.profile.photoPlaceholder,
      ...(incomingProfile.photoPlaceholder ?? {}),
    },
    resume: {
      ...base.profile.resume,
      ...(incomingProfile.resume ?? {}),
    },
    contact: {
      ...base.profile.contact,
      ...(incomingProfile.contact ?? {}),
      showPhone: false,
    },
    aiShowcase: {
      ...base.profile.aiShowcase,
      ...(incomingProfile.aiShowcase ?? {}),
      certificationBadge: {
        ...base.profile.aiShowcase.certificationBadge,
        ...(incomingProfile.aiShowcase?.certificationBadge ?? {}),
      },
    },
    education: {
      ...base.profile.education,
      ...(incomingProfile.education ?? {}),
    },
    signatureWork: {
      ...base.profile.signatureWork,
      ...(incomingProfile.signatureWork ?? {}),
    },
    sectionHeaders: {
      about: {
        ...base.profile.sectionHeaders!.about,
        ...(incomingProfile.sectionHeaders?.about ?? {}),
      },
      experience: {
        ...base.profile.sectionHeaders!.experience,
        ...(incomingProfile.sectionHeaders?.experience ?? {}),
      },
      projects: {
        ...base.profile.sectionHeaders!.projects,
        ...(incomingProfile.sectionHeaders?.projects ?? {}),
      },
      skills: {
        ...base.profile.sectionHeaders!.skills,
        ...(incomingProfile.sectionHeaders?.skills ?? {}),
      },
      credentials: {
        ...base.profile.sectionHeaders!.credentials,
        ...(incomingProfile.sectionHeaders?.credentials ?? {}),
      },
      contact: {
        ...base.profile.sectionHeaders!.contact,
        ...(incomingProfile.sectionHeaders?.contact ?? {}),
      },
    },
    contactSection: {
      ...base.profile.contactSection!,
      ...(incomingProfile.contactSection ?? {}),
    },
    educations:
      Array.isArray(incomingProfile.educations) &&
      incomingProfile.educations.length > 0
        ? incomingProfile.educations
        : [
            {
              id: "primary-edu",
              ...(incomingProfile.education ?? base.profile.education),
            },
          ],
  };

  return {
    profile: mergedProfile,
    projects: Array.isArray(partial.projects)
      ? partial.projects
      : base.projects,
    updatedAt: partial.updatedAt || base.updatedAt,
  };
}

async function fetchPortfolioDataUncached(
  strong = false
): Promise<PortfolioCmsData> {
  if (shouldUseNetlifyBlobs()) {
    if (!loggedEnvDiagnostic) {
      loggedEnvDiagnostic = true;
      console.info("[CMS] Blobs env check:", {
        hasGlobalCtx: Boolean(
          (globalThis as Record<string, unknown>).netlifyBlobsContext
        ),
        hasEnvCtx: Boolean(process.env.NETLIFY_BLOBS_CONTEXT),
        hasSiteId: Boolean(process.env.SITE_ID),
        context: process.env.CONTEXT || "unknown",
      });
    }

    if (!hasBlobsRuntimeContext()) {
      console.warn(
        "[CMS] NETLIFY_BLOBS_CONTEXT not present; serving baseline defaults."
      );
      return getDefaultPortfolioData();
    }

    try {
      const { contentStore } = getStoreNames();
      const store = getStore({
        name: contentStore,
        consistency: strong ? "strong" : "eventual",
        fetch: createTimedFetch(2200),
      });
      const stored = (await withTimeout(
        store.get(CONTENT_KEY, { type: "json" }),
        READ_TIMEOUT_MS,
        "Blobs store.get"
      )) as Partial<PortfolioCmsData> | null;

      if (stored) {
        return mergeWithDefaults(stored);
      }
      return getDefaultPortfolioData();
    } catch (err) {
      console.warn("[CMS] Falling back to defaults after Blobs read error:", err);
      return getDefaultPortfolioData();
    }
  }

  try {
    const raw = await fs.readFile(LOCAL_CONTENT_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<PortfolioCmsData>;
    return mergeWithDefaults(parsed);
  } catch {
    return getDefaultPortfolioData();
  }
}

const getCachedRequestPortfolioData = cache(async (): Promise<PortfolioCmsData> => {
  return fetchPortfolioDataUncached(true);
});

export async function getPortfolioData(options?: {
  strong?: boolean;
}): Promise<PortfolioCmsData> {
  if (options?.strong) {
    return fetchPortfolioDataUncached(true);
  }
  return getCachedRequestPortfolioData();
}

export async function savePortfolioData(
  nextData: Omit<PortfolioCmsData, "updatedAt">
): Promise<PortfolioCmsData> {
  const payload = mergeWithDefaults({
    ...nextData,
    updatedAt: new Date().toISOString(),
  });

  if (shouldUseNetlifyBlobs()) {
    const { contentStore } = getStoreNames();
    const store = getStore({
      name: contentStore,
      consistency: "strong",
      fetch: createTimedFetch(5000),
    });
    await withTimeout(
      store.setJSON(CONTENT_KEY, payload),
      6000,
      "Blobs store.setJSON"
    );
  } else {
    await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
    await fs.writeFile(
      LOCAL_CONTENT_FILE,
      JSON.stringify(payload, null, 2),
      "utf8"
    );
  }

  return payload;
}

export async function resetPortfolioData(): Promise<PortfolioCmsData> {
  const defaults = getDefaultPortfolioData();

  if (shouldUseNetlifyBlobs()) {
    const { contentStore } = getStoreNames();
    const store = getStore({
      name: contentStore,
      consistency: "strong",
      fetch: createTimedFetch(5000),
    });
    await withTimeout(store.delete(CONTENT_KEY), 6000, "Blobs store.delete");
  } else {
    try {
      await fs.unlink(LOCAL_CONTENT_FILE);
    } catch {
      // File may not exist
    }
  }

  return defaults;
}

export interface StoredMediaResult {
  key: string;
  url: string;
  contentType: string;
}

export async function saveMediaFile(params: {
  buffer: Buffer;
  contentType: string;
  extension: string;
  prefix: string;
}): Promise<StoredMediaResult> {
  const id = crypto.randomBytes(8).toString("hex");
  const safePrefix = params.prefix.replace(/[^a-zA-Z0-9_-]/g, "");
  const safeExt = params.extension.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
  const key = `${safePrefix}-${id}.${safeExt}`;

  if (shouldUseNetlifyBlobs()) {
    const { mediaStore } = getStoreNames();
    const store = getStore({
      name: mediaStore,
      consistency: "strong",
      fetch: createTimedFetch(8000),
    });
    const bytes = new Uint8Array(params.buffer);
    await withTimeout(
      store.set(key, bytes.buffer, {
        metadata: { contentType: params.contentType },
      }),
      9000,
      "Blobs media store.set"
    );
  } else {
    await fs.mkdir(LOCAL_MEDIA_DIR, { recursive: true });
    await fs.writeFile(path.join(LOCAL_MEDIA_DIR, key), params.buffer);
    await fs.writeFile(
      path.join(LOCAL_MEDIA_DIR, `${key}.meta.json`),
      JSON.stringify({ contentType: params.contentType }),
      "utf8"
    );
  }

  return {
    key,
    url: `/api/media/${key}`,
    contentType: params.contentType,
  };
}

export async function getMediaFile(
  key: string
): Promise<{ data: ArrayBuffer; contentType: string } | null> {
  if (!/^[a-zA-Z0-9._-]+$/.test(key) || key.endsWith(".meta.json")) {
    return null;
  }

  if (shouldUseNetlifyBlobs()) {
    try {
      const { mediaStore } = getStoreNames();
      const store = getStore({
        name: mediaStore,
        consistency: "eventual",
        fetch: createTimedFetch(3500),
      });
      const entry = await withTimeout(
        store.getWithMetadata(key, { type: "arrayBuffer" }),
        4000,
        "Blobs media getWithMetadata"
      );
      if (entry === null) return null;
      const contentType =
        typeof entry.metadata?.contentType === "string"
          ? entry.metadata.contentType
          : "application/octet-stream";
      return { data: entry.data, contentType };
    } catch (err) {
      console.warn("[CMS] Media Blobs read error:", err);
      return null;
    }
  }

  try {
    const fileBuf = await fs.readFile(path.join(LOCAL_MEDIA_DIR, key));
    let contentType = "application/octet-stream";
    try {
      const metaRaw = await fs.readFile(
        path.join(LOCAL_MEDIA_DIR, `${key}.meta.json`),
        "utf8"
      );
      const meta = JSON.parse(metaRaw) as { contentType?: string };
      if (meta.contentType) contentType = meta.contentType;
    } catch {
      // Fallback
    }
    return {
      data: fileBuf.buffer.slice(
        fileBuf.byteOffset,
        fileBuf.byteOffset + fileBuf.byteLength
      ),
      contentType,
    };
  } catch {
    return null;
  }
}
