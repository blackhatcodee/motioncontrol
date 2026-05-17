"use client";

import { ModelDef } from "@/lib/models";
import { clsx } from "@/lib/clsx";

const TONE: Record<ModelDef["badgeTone"], string> = {
  amber: "bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30",
  indigo: "bg-indigo-500/15 text-indigo-300 ring-1 ring-indigo-500/30",
  emerald: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30",
  rose: "bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/30"
};

export function ModelGrid({
  models,
  value,
  onChange
}: {
  models: ModelDef[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/80 p-5">
      <h2 className="field-label mb-4">Pilih Model</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {models.map((m) => {
          const active = value === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onChange(m.id)}
              className={clsx(
                "relative rounded-xl border p-4 text-left transition",
                active
                  ? "border-amber-400/70 bg-amber-400/[0.04] shadow-[0_0_24px_-8px_rgba(250,204,21,0.6)]"
                  : "border-neutral-800 bg-black/40 hover:border-neutral-700"
              )}
            >
              <span
                className={clsx(
                  "inline-block rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wider",
                  TONE[m.badgeTone]
                )}
              >
                {m.badge}
              </span>

              {active && (
                <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-amber-400 text-black">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
              )}
              <div className="mt-3">
                <div className="text-[15px] font-semibold text-neutral-100">{m.title}</div>
                <div className="text-[12px] text-neutral-500">{m.subtitle}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
