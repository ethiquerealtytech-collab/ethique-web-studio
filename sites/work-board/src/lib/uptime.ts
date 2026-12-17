import type { Uptime } from "./tv";

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

/**
 * One HTTP check per URL. HEAD first, GET if the host refuses HEAD.
 * 401 and 403 mean the page answered but sits behind a login, so it is
 * "protected", not down. Only a network error, a timeout or a 5xx is "down".
 */
export async function checkOne(url: string, fetchImpl: FetchLike, timeoutMs = 6000): Promise<Uptime> {
  const started = Date.now();
  const attempt = async (method: "HEAD" | "GET") => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetchImpl(url, { method, redirect: "follow", signal: controller.signal, cache: "no-store" });
    } finally {
      clearTimeout(timer);
    }
  };
  try {
    let res = await attempt("HEAD");
    if (res.status === 405 || res.status === 501) res = await attempt("GET");
    const ms = Date.now() - started;
    return { state: classify(res.status), httpStatus: res.status, ms };
  } catch {
    return { state: "down", httpStatus: null, ms: null };
  }
}

export function classify(status: number): Uptime["state"] {
  if (status === 401 || status === 403) return "protected";
  if (status >= 500) return "down";
  if (status >= 200 && status < 400) return "up";
  if (status === 404) return "down";
  return "unknown";
}

/** Checks every URL at the same time, so the slowest one sets the wait. */
export async function checkAll(urls: string[], fetchImpl: FetchLike): Promise<Map<string, Uptime>> {
  const unique = [...new Set(urls)];
  const results = await Promise.all(unique.map((u) => checkOne(u, fetchImpl)));
  return new Map(unique.map((u, i) => [u, results[i]]));
}
