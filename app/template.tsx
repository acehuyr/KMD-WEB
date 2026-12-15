import type { ReactNode } from "react";
import { RevealObserver } from "@/components/motion/RevealObserver";

// Re-mounted on every navigation, so each page fades in and its reveals reset.
export default function Template({ children }: { children: ReactNode }) {
  return (
    <div className="page-in">
      {children}
      <RevealObserver />
    </div>
  );
}
