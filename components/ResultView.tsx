"use client";

export type ResultState = {
  status: "idle" | "submitting" | "polling" | "completed" | "failed";
  taskId?: string;
  url?: string;
  mediaKind?: "video" | "audio" | "image";
  message?: string;
  raw?: unknown;
};

export function ResultView({ state }: { state: ResultState }) {
  if (state.status === "idle") return null;

  const isLoading = state.status === "submitting" || state.status === "polling";

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/80 p-5">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h2 className="field-label">Hasil</h2>
        <span className="muted-note">
          {state.status === "submitting" && "Mengirim ke Magnific..."}
          {state.status === "polling" && (
            <>Memantau task{state.taskId ? ` ${state.taskId.slice(0, 8)}…` : ""}</>
          )}
          {state.status === "completed" && "Selesai"}
          {state.status === "failed" && "Gagal"}
        </span>
      </div>

      {isLoading && (
        <div className="grid min-h-[180px] place-items-center rounded-xl border border-neutral-800 bg-black/40">
          <div className="flex items-center gap-3 text-neutral-400">
            <span className="inline-block h-3 w-3 animate-pulse rounded-full bg-amber-400" />
            <span className="text-sm">Memproses...</span>
          </div>
        </div>
      )}

      {state.status === "failed" && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/5 p-4 text-sm text-rose-200">
          {state.message ?? "Terjadi kesalahan."}
          {state.raw ? (
            <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap text-xs text-rose-100/70">
              {JSON.stringify(state.raw, null, 2)}
            </pre>
          ) : null}
        </div>
      )}

      {state.status === "completed" && state.url && (
        <div className="flex flex-col gap-3">
          {state.mediaKind === "video" && (
            <video
              src={state.url}
              controls
              className="w-full rounded-xl border border-neutral-800 bg-black"
            />
          )}
          {state.mediaKind === "audio" && (
            <audio src={state.url} controls className="w-full" />
          )}
          {state.mediaKind === "image" && (
            <img
              src={state.url}
              alt="result"
              className="w-full rounded-xl border border-neutral-800"
            />
          )}
          <a
            href={state.url}
            target="_blank"
            rel="noreferrer"
            className="self-start rounded-lg border border-neutral-700 px-3 py-1.5 text-xs text-neutral-200 hover:border-amber-400/60 hover:text-amber-300"
          >
            Buka / Unduh
          </a>
        </div>
      )}
    </div>
  );
}
