import { ReactNode } from "react";
import { clsx } from "@/lib/clsx";

export function Panel({
  className,
  children
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-neutral-800 bg-neutral-950/80 p-5 shadow-[0_1px_0_rgba(255,255,255,0.04)_inset]",
        className
      )}
    >
      {children}
    </div>
  );
}
