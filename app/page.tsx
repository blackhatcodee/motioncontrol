"use client";

import { useEffect, useMemo, useState } from "react";
import { ApiKeyField } from "@/components/ApiKeyField";
import { TabBar, TabId } from "@/components/TabBar";
import { ModelGrid } from "@/components/ModelGrid";
import { ImageDrop, ImageValue } from "@/components/ImageDrop";
import { PromptField } from "@/components/PromptField";
import { Chips } from "@/components/Chips";
import { ResultView, ResultState } from "@/components/ResultView";
import {
  AspectRatio,
  DurationOption,
  MOTION_MODELS,
  MUSIC_MODELS,
  VIDEO_MODELS,
  findModel
} from "@/lib/models";
import { guessMediaKind, normalizeTaskResponse } from "@/lib/extractResult";

const POLL_INTERVAL_MS = 4_000;
const POLL_MAX_TRIES = 90; // ~6 minutes

export default function HomePage() {
  const [apiKey, setApiKey] = useState("");
  const [tab, setTab] = useState<TabId>("video-gen");

  const models = useMemo(() => {
    if (tab === "motion-control") return MOTION_MODELS;
    if (tab === "music-gen") return MUSIC_MODELS;
    return VIDEO_MODELS;
  }, [tab]);

  const [modelId, setModelId] = useState(models[0]?.id ?? "");
  useEffect(() => {
    setModelId(models[0]?.id ?? "");
  }, [models]);

  const model = findModel(modelId);

  const [image, setImage] = useState<ImageValue>(null);
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState<DurationOption>(5);
  const [aspect, setAspect] = useState<AspectRatio>("16:9");

  const [result, setResult] = useState<ResultState>({ status: "idle" });

  // Reset input when tab changes
  useEffect(() => {
    setResult({ status: "idle" });
  }, [tab, modelId]);

  // Keep duration valid for current model
  useEffect(() => {
    if (!model?.durations) return;
    if (!model.durations.includes(duration)) setDuration(model.durations[0]);
  }, [model, duration]);

  useEffect(() => {
    if (!model?.aspectRatios) return;
    if (!model.aspectRatios.includes(aspect)) setAspect(model.aspectRatios[0]);
  }, [model, aspect]);

  const canSubmit =
    !!apiKey.trim() &&
    !!model &&
    !!prompt.trim() &&
    (!model.requiresImage || !!image) &&
    result.status !== "submitting" &&
    result.status !== "polling";

  async function pollTask(taskId: string, modelIdLocal: string) {
    for (let i = 0; i < POLL_MAX_TRIES; i++) {
      await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
      const params = new URLSearchParams({ modelId: modelIdLocal, taskId });
      const res = await fetch(`/api/task?${params.toString()}`, {
        headers: { "x-magnific-key": apiKey }
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setResult({
          status: "failed",
          message: json?.body?.message || json?.error || `HTTP ${res.status}`,
          raw: json
        });
        return;
      }
      const norm = normalizeTaskResponse(json.data);
      const status = (norm.status ?? "").toUpperCase();
      if (status === "COMPLETED" && norm.url) {
        setResult({
          status: "completed",
          taskId,
          url: norm.url,
          mediaKind: guessMediaKind(norm.url),
          raw: json.data
        });
        return;
      }
      if (status === "FAILED" || status === "ERROR") {
        setResult({
          status: "failed",
          taskId,
          message: "Task ditolak / gagal di Magnific.",
          raw: json.data
        });
        return;
      }
      // keep polling state
      setResult((prev) => ({ ...prev, status: "polling", taskId }));
    }
    setResult((prev) => ({
      ...prev,
      status: "failed",
      message: "Timeout menunggu task selesai."
    }));
  }

  async function handleGenerate() {
    if (!canSubmit || !model) return;
    setResult({ status: "submitting" });
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey,
          modelId: model.id,
          prompt,
          duration: model.durations ? duration : undefined,
          aspectRatio: model.aspectRatios ? aspect : undefined,
          image: model.requiresImage && image ? image.dataUrl : undefined
        })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setResult({
          status: "failed",
          message: json?.body?.message || json?.error || `HTTP ${res.status}`,
          raw: json
        });
        return;
      }
      const norm = normalizeTaskResponse(json.data);
      if (norm.url && (norm.status === "COMPLETED" || !norm.taskId)) {
        setResult({
          status: "completed",
          taskId: norm.taskId,
          url: norm.url,
          mediaKind: guessMediaKind(norm.url),
          raw: json.data
        });
        return;
      }
      if (norm.taskId) {
        setResult({ status: "polling", taskId: norm.taskId });
        void pollTask(norm.taskId, model.id);
        return;
      }
      setResult({
        status: "failed",
        message: "Respon tidak mengandung task_id atau hasil.",
        raw: json.data
      });
    } catch (err) {
      setResult({ status: "failed", message: (err as Error).message });
    }
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 md:py-16">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-neutral-100">
            MotionControl
          </h1>
          <p className="text-xs text-neutral-500">
            Magnific Studio — video, motion control, & music
          </p>
        </div>
        <span className="rounded-full border border-neutral-800 px-3 py-1 text-[10px] font-semibold tracking-widest text-neutral-400">
          v1.0
        </span>
      </header>

      <div className="flex flex-col gap-5">
        <ApiKeyField value={apiKey} onChange={setApiKey} />

        <TabBar value={tab} onChange={setTab} />

        <ModelGrid models={models} value={modelId} onChange={setModelId} />

        {model?.requiresImage && <ImageDrop value={image} onChange={setImage} />}

        <PromptField value={prompt} onChange={setPrompt} required />

        {(model?.durations || model?.aspectRatios) && (
          <div className="rounded-2xl border border-neutral-800 bg-neutral-950/80 p-5">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {model?.durations && (
                <div>
                  <h2 className="field-label mb-3">Durasi</h2>
                  <Chips
                    options={model.durations}
                    value={duration}
                    onChange={setDuration}
                    format={(v) => `${v}s`}
                  />
                </div>
              )}
              {model?.aspectRatios && (
                <div>
                  <h2 className="field-label mb-3">Aspect Ratio</h2>
                  <Chips
                    options={model.aspectRatios}
                    value={aspect}
                    onChange={setAspect}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleGenerate}
          disabled={!canSubmit}
          className={
            "w-full rounded-2xl py-4 text-sm font-bold tracking-[0.18em] transition " +
            (canSubmit
              ? "bg-amber-400 text-black hover:bg-amber-300 shadow-[0_0_36px_-8px_rgba(250,204,21,0.55)]"
              : "bg-neutral-800 text-neutral-500 cursor-not-allowed")
          }
        >
          {result.status === "submitting"
            ? "MENGIRIM..."
            : result.status === "polling"
            ? "MEMPROSES..."
            : tab === "music-gen"
            ? "GENERATE MUSIC"
            : tab === "motion-control"
            ? "GENERATE MOTION"
            : "GENERATE VIDEO"}
        </button>

        <ResultView state={result} />

        <p className="text-center text-[11px] text-neutral-600">
          API key dipakai langsung untuk request ke Magnific (Freepik). Tidak disimpan ke
          server. Kosongkan tab untuk membuangnya.
        </p>
      </div>
    </main>
  );
}
