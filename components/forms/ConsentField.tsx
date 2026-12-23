import type { ReactNode } from "react";

/**
 * The consent tick box both forms end with. Never ticked in advance; the
 * server actions refuse a submission without it (lib/consent.ts).
 */
export function ConsentField({ children }: { children: ReactNode }) {
  return (
    <div className="consent">
      <input id="consent" name="consent" type="checkbox" value="yes" required />
      <label htmlFor="consent">
        {children} Read the{" "}
        {/* New tab, so opening the policy never loses a half-written form. */}
        <a href="/privacy" target="_blank" className="text-link">privacy policy<span className="sr-only"> (opens in a new tab)</span></a>.
      </label>
    </div>
  );
}
