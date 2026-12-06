import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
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

function getStoreNames() {
  const isProd = process.env.CONTEXT === "production";
  return {
    contentStore: isProd ? "portfolio-cms-prod" : "portfolio-cms-preview",
    mediaStore: isProd ? "portfolio-media-prod" : "portfolio-media-preview",
  };
}

function shouldUseNetlifyBlobs(): boolean {
  return Boolean(
    process.env.NETLIFY === "true" ||
      process.env.NETLIFY_BLOBS_CONTEXT ||
      process.env.SITE_ID
  );
}

export function getStorageMode(): CmsStorageMode {
  return shouldUseNetlifyBlobs() ? "netlify-blobs" : "local-fs";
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
  };

  return {
    profile: mergedProfile,
    projects: Array.isArray(partial.projects)
      ? partial.projects
      : base.projects,
    updatedAt: partial.updatedAt || base.updatedAt,
  };
}

export async function getPortfolioData(): Promise<PortfolioCmsData> {
  if (shouldUseNetlifyBlobs()) {
    try {
      const { contentStore } = getStoreNames();
      const store = getStore({ name: contentStore, consistency: "strong" });
      const stored = (await store.get(CONTENT_KEY, {
        type: "json",
      })) as Partial<PortfolioCmsData> | null;
      if (stored) {
        return mergeWithDefaults(stored);
      }
      return getDefaultPortfolioData();
    } catch {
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

export async function savePortfolioData(
  nextData: Omit<PortfolioCmsData, "updatedAt">
): Promise<PortfolioCmsData> {
  const payload = mergeWithDefaults({
    ...nextData,
    updatedAt: new Date().toISOString(),
  });

  if (shouldUseNetlifyBlobs()) {
    const { contentStore } = getStoreNames();
    const store = getStore({ name: contentStore, consistency: "strong" });
    await store.setJSON(CONTENT_KEY, payload);
    return payload;
  }

  await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
  await fs.writeFile(
    LOCAL_CONTENT_FILE,
    JSON.stringify(payload, null, 2),
    "utf8"
  );
  return payload;
}

export async function resetPortfolioData(): Promise<PortfolioCmsData> {
  const defaults = getDefaultPortfolioData();

  if (shouldUseNetlifyBlobs()) {
    const { contentStore } = getStoreNames();
    const store = getStore({ name: contentStore, consistency: "strong" });
    await store.delete(CONTENT_KEY);
    return defaults;
  }

  try {
    await fs.unlink(LOCAL_CONTENT_FILE);
  } catch {
    // File may not exist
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
    const store = getStore({ name: mediaStore, consistency: "strong" });
    const bytes = new Uint8Array(params.buffer);
    await store.set(key, bytes.buffer, {
      metadata: { contentType: params.contentType },
    });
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
      const store = getStore({ name: mediaStore, consistency: "strong" });
      const entry = await store.getWithMetadata(key, { type: "arrayBuffer" });
      if (entry === null) return null;
      const contentType =
        typeof entry.metadata?.contentType === "string"
          ? entry.metadata.contentType
          : "application/octet-stream";
      return { data: entry.data, contentType };
    } catch {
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
