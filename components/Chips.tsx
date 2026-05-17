"use client";

import { clsx } from "@/lib/clsx";

export function Chips<T extends string | number>({
  options,
  value,
  onChange,
  format
}: {
  options: T[];
  value: T;
  onChange: (v: T) => void;
  format?: (v: T) => string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = opt === value;
        return (
          <button
            key={String(opt)}
            type="button"
            onClick={() => onChange(opt)}
            className={clsx(
              "min-w-[64px] rounded-xl border px-4 py-2 text-sm font-semibold transition",
              active
                ? "border-amber-400/70 bg-amber-400 text-black"
                : "border-neutral-800 bg-black/40 text-neutral-300 hover:border-neutral-600"
            )}
          >
            {format ? format(opt) : String(opt)}
          </button>
        );
      })}
    </div>
  );
}
