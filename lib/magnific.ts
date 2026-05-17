/**
 * Thin wrapper around the Magnific (Freepik) API.
 *
 * Magnific docs (docs.magnific.com) currently redirect to docs.freepik.com.
 * Base URL: https://api.freepik.com/v1
 * Auth header: x-freepik-api-key: <api-key>
 */
export const MAGNIFIC_BASE = "https://api.freepik.com/v1";

export class MagnificError extends Error {
  status: number;
  body: unknown;
  constructor(status: number, body: unknown, message?: string) {
    super(message ?? `Magnific API error ${status}`);
    this.status = status;
    this.body = body;
  }
}

function requireKey(apiKey?: string | null) {
  if (!apiKey || !apiKey.trim()) {
    throw new MagnificError(401, { error: "missing_api_key" }, "Magnific API key tidak ada");
  }
  return apiKey.trim();
}

async function magnificFetch(
  apiKey: string,
  path: string,
  init: RequestInit = {}
): Promise<unknown> {
  const url = `${MAGNIFIC_BASE}${path}`;
  const headers: Record<string, string> = {
    "x-freepik-api-key": apiKey,
    Accept: "application/json",
    ...(init.body ? { "Content-Type": "application/json" } : {}),
    ...((init.headers as Record<string, string>) ?? {})
  };
  const res = await fetch(url, { ...init, headers, cache: "no-store" });
  const text = await res.text();
  let body: unknown = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch {
    body = { raw: text };
  }
  if (!res.ok) {
    throw new MagnificError(res.status, body);
  }
  return body;
}

/* ---------------------------------------------------------------- */
/* Image-to-Video (Kling family + Seedance)                         */
/* ---------------------------------------------------------------- */

export type CreateVideoBody = {
  /** Reference image, either an https URL or base64 data (no prefix) */
  image?: string;
  prompt: string;
  duration?: number;
  aspect_ratio?: "16:9" | "9:16" | "1:1";
  webhook_url?: string;
};

export async function createImageToVideo(
  apiKey: string,
  endpoint: string,
  body: CreateVideoBody
) {
  const key = requireKey(apiKey);
  return magnificFetch(key, `/ai/image-to-video/${endpoint}`, {
    method: "POST",
    body: JSON.stringify(body)
  });
}

export async function getImageToVideoTask(
  apiKey: string,
  endpoint: string,
  taskId: string
) {
  const key = requireKey(apiKey);
  return magnificFetch(key, `/ai/image-to-video/${endpoint}/${taskId}`, {
    method: "GET"
  });
}

/* ---------------------------------------------------------------- */
/* Motion control                                                   */
/* ---------------------------------------------------------------- */

export async function createMotionControl(
  apiKey: string,
  endpoint: string,
  body: CreateVideoBody
) {
  const key = requireKey(apiKey);
  return magnificFetch(key, `/ai/video/${endpoint}`, {
    method: "POST",
    body: JSON.stringify(body)
  });
}

export async function getVideoTask(
  apiKey: string,
  endpoint: string,
  taskId: string
) {
  const key = requireKey(apiKey);
  return magnificFetch(key, `/ai/video/${endpoint}/${taskId}`, { method: "GET" });
}

/* ---------------------------------------------------------------- */
/* Music gen                                                        */
/* ---------------------------------------------------------------- */

export type CreateMusicBody = {
  prompt: string;
  duration?: number;
  webhook_url?: string;
};

export async function createMusic(apiKey: string, body: CreateMusicBody) {
  const key = requireKey(apiKey);
  return magnificFetch(key, `/ai/music/generate`, {
    method: "POST",
    body: JSON.stringify(body)
  });
}

export async function getMusicTask(apiKey: string, taskId: string) {
  const key = requireKey(apiKey);
  return magnificFetch(key, `/ai/music/generate/${taskId}`, { method: "GET" });
}
