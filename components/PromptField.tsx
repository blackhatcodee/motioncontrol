"use client";

export function PromptField({
  value,
  onChange,
  required
}: {
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-950/80 p-5">
      <div className="mb-3 flex items-baseline gap-3">
        <h2 className="field-label">
          Prompt {required && <span className="text-amber-400">*</span>}
        </h2>
        <span className="muted-note">
          {required ? "Wajib diisi untuk model ini" : "Opsional"}
        </span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        placeholder="Deskripsikan adegan yang ingin dibuat..."
        className="w-full resize-y rounded-xl border border-neutral-800 bg-black/60 px-4 py-3 text-[14px] text-neutral-200 placeholder:text-neutral-600 outline-none focus:border-amber-400/60"
      />
    </div>
  );
}
