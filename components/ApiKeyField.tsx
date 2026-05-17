"use client";

import { useState } from "react";

export function ApiKeyField({
  value,
  onChange
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/80 p-5">
      <div className="mb-3 flex items-baseline gap-3">
        <h2 className="field-label">Magnific API Key</h2>
        <span className="muted-note">
          {value ? "tersimpan di sesi ini" : "tidak disimpan"}
        </span>
      </div>
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          spellCheck={false}
          autoComplete="off"
          placeholder="sk-mag-..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-neutral-800 bg-black/60 px-4 py-3 pr-12 text-[14px] text-neutral-200 placeholder:text-neutral-600 outline-none focus:border-amber-400/60"
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-2 text-neutral-500 hover:text-neutral-200"
          aria-label={show ? "Sembunyikan API key" : "Tampilkan API key"}
        >
          {show ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 1 1 8 0v3" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
