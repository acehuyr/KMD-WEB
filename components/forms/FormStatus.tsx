import type { Ref } from "react";
import { cx } from "@/lib/cx";

/** The outcome of sending a form, announced to screen readers and focusable. */
export function FormStatus({ ref, tone, title, children }: {
  ref?: Ref<HTMLDivElement>;
  tone: "pending" | "success" | "error" | "none";
  title?: string;
  children?: string;
}) {
  return (
    <div ref={ref} tabIndex={-1} role="status" aria-live="polite" aria-atomic="true" className="outline-none">
      {tone !== "none" && (
        <div className={cx("form-status", tone === "error" && "is-error", tone === "pending" && "is-pending")}>
          <p className="subheading">{title}</p>
          <p>{children}</p>
        </div>
      )}
    </div>
  );
}
