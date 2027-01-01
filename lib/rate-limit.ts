const rateMap = new Map<string, { count: number; resetTime: number }>();

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const SWEEP_INTERVAL_MS = 10 * WINDOW_MS;

let lastSweep = 0;

function sweepExpired(now: number) {
  if (now - lastSweep < SWEEP_INTERVAL_MS) return;
  lastSweep = now;
  for (const [ip, entry] of rateMap) {
    if (now > entry.resetTime) rateMap.delete(ip);
  }
}

export function rateLimit(ip: string): { ok: boolean } {
  const now = Date.now();
  sweepExpired(now);
  const entry = rateMap.get(ip);

  if (!entry || now > entry.resetTime) {
    rateMap.set(ip, { count: 1, resetTime: now + WINDOW_MS });
    return { ok: true };
  }

  entry.count++;
  if (entry.count > MAX_REQUESTS) return { ok: false };
  return { ok: true };
}
