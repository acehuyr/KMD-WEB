import { cx } from "@/lib/cx";

/**
 * Explicit stand-in where no KMD photograph exists yet. It reads as a gap
 * on purpose, rather than filling the slot with stock imagery.
 */
export function PhotoPlaceholder({ label, className }: { label: string; className?: string }) {
  return (
    <div role="img" aria-label={`Placeholder: ${label}`} className={cx("flex items-center justify-center bg-rule", className)}>
      <p className="note px-6 text-center">Photography needed: {label}</p>
    </div>
  );
}
