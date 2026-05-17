"use client";

import { clsx } from "@/lib/clsx";

export type TabId = "motion-control" | "video-gen" | "music-gen";

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: "motion-control", label: "MOTION CONTROL", icon: "✦" },
  { id: "video-gen", label: "VIDEO GEN", icon: "▶" },
  { id: "music-gen", label: "MUSIC GEN", icon: "♪" }
];

export function TabBar({
  value,
  onChange
}: {
  value: TabId;
  onChange: (v: TabId) => void;
}) {
  return (
    <div className="flex gap-2 rounded-2xl border border-neutral-800 bg-neutral-950/80 p-2">
      {TABS.map((t) => {
        const active = value === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
            className={clsx(
              "flex-1 rounded-xl px-4 py-3 text-[12px] font-bold tracking-[0.18em] transition",
              active
                ? "bg-amber-400 text-black shadow-[0_0_24px_-6px_rgba(250,204,21,0.5)]"
                : "text-neutral-400 hover:text-neutral-200"
            )}
          >
            <span className="mr-2">{t.icon}</span>
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
