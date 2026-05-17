"use client";

import { useCallback, useRef, useState } from "react";
import { clsx } from "@/lib/clsx";

const MAX_BYTES = 15 * 1024 * 1024; // 15MB
const ACCEPT = ["image/jpeg", "image/png", "image/webp"];

export type ImageValue = {
  /** raw base64 (no prefix), used for API */
  base64: string;
  /** data URL for preview */
  dataUrl: string;
  name: string;
  size: number;
} | null;

export function ImageDrop({
  value,
  onChange
}: {
  value: ImageValue;
  onChange: (v: ImageValue) => void;
}) {
  const [error, setError] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
      setError(null);
      if (!ACCEPT.includes(file.type)) {
        setError("Format harus JPG, PNG, atau WebP");
        return;
      }
      if (file.size > MAX_BYTES) {
        setError("Ukuran maksimum 15MB");
        return;
      }
      const buf = await file.arrayBuffer();
      const bytes = new Uint8Array(buf);
      let binary = "";
      const chunk = 0x8000;
      for (let i = 0; i < bytes.length; i += chunk) {
        binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
      }
      const b64 = btoa(binary);
      onChange({
        base64: b64,
        dataUrl: `data:${file.type};base64,${b64}`,
        name: file.name,
        size: file.size
      });
    },
    [onChange]
  );

  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/80 p-5">
      <div className="mb-3 flex items-baseline gap-3">
        <h2 className="field-label">Reference Image</h2>
        <span className="muted-note">JPG PNG WebP · max 15MB</span>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDrag(true);
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDrag(false);
          const f = e.dataTransfer.files?.[0];
          if (f) void handleFile(f);
        }}
        onClick={() => inputRef.current?.click()}
        className={clsx(
          "group relative grid min-h-[180px] cursor-pointer place-items-center rounded-xl border border-dashed bg-black/30 px-4 py-8 transition",
          drag ? "border-amber-400/70 bg-amber-400/[0.04]" : "border-neutral-700 hover:border-neutral-500"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT.join(",")}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
          }}
        />

        {value ? (
          <div className="flex flex-col items-center gap-3">
            <img
              src={value.dataUrl}
              alt={value.name}
              className="max-h-40 rounded-lg border border-neutral-800 object-contain"
            />
            <div className="flex items-center gap-3 text-xs text-neutral-400">
              <span className="truncate max-w-[220px]">{value.name}</span>
              <span>·</span>
              <span>{(value.size / 1024).toFixed(0)} KB</span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(null);
                }}
                className="ml-2 rounded-md border border-neutral-700 px-2 py-1 text-[11px] text-neutral-300 hover:border-rose-500/60 hover:text-rose-400"
              >
                Hapus
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-neutral-500">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 16V4" />
              <path d="m6 10 6-6 6 6" />
              <path d="M4 20h16" />
            </svg>
            <span className="text-sm text-neutral-400">Klik atau drag gambar referensi</span>
          </div>
        )}
      </div>

      {error && <p className="mt-2 text-xs text-rose-400">{error}</p>}
    </div>
  );
}
