import { headers } from "next/headers";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_SENDS = 5;
const sends = new Map<string, number[]>();

/**
 * Whether one visitor has sent a form too often: five times in ten minutes,
 * across both forms. Stops a script flooding the mailbox.
 *
 * Counts are held in memory for ten minutes and never stored, so each
 * server instance keeps its own. For a hard limit, add a rate-limit rule in
 * Vercel → Firewall.
 */
export async function sentTooOften(): Promise<boolean> {
  const forwarded = (await headers()).get("x-forwarded-for"); // set by Vercel, not by the visitor
  const visitor = forwarded?.split(",")[0].trim() || "unknown";
  const now = Date.now();

  for (const [key, times] of sends) {
    if (now - times[times.length - 1] > WINDOW_MS) sends.delete(key);
  }
  const recent = (sends.get(visitor) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_SENDS) return true;
  sends.set(visitor, [...recent, now]);
  return false;
}
