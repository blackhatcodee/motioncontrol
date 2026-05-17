/**
 * Magnific (Freepik) task responses come in slightly different shapes per model,
 * but the convention is `{ data: { task_id, status, generated: [...] } }`.
 * This helper normalizes that.
 */
export type NormalizedTask = {
  taskId?: string;
  status?: string;
  url?: string;
  raw: unknown;
};

export function normalizeTaskResponse(resp: unknown): NormalizedTask {
  const out: NormalizedTask = { raw: resp };
  if (!resp || typeof resp !== "object") return out;
  const root = resp as Record<string, unknown>;
  const data = (root.data ?? root) as Record<string, unknown>;
  if (typeof data.task_id === "string") out.taskId = data.task_id;
  if (typeof data.status === "string") out.status = data.status.toUpperCase();
  const generated = data.generated;
  if (Array.isArray(generated) && generated.length > 0) {
    const first = generated[0];
    if (typeof first === "string") out.url = first;
    else if (first && typeof first === "object" && typeof (first as any).url === "string") {
      out.url = (first as any).url;
    }
  }
  if (!out.url && typeof data.url === "string") out.url = data.url;
  return out;
}

export function guessMediaKind(url: string): "video" | "audio" | "image" {
  const lower = url.toLowerCase();
  if (/\.(mp4|mov|webm|m4v)(\?|$)/.test(lower)) return "video";
  if (/\.(mp3|wav|ogg|m4a|flac)(\?|$)/.test(lower)) return "audio";
  return "image";
}
