import type { SummaryResponse } from "../types/ai";

export async function fetchSummary(): Promise<SummaryResponse> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch("http://localhost:8000/summary", { signal: controller.signal });
    if (!res.ok) throw new Error(`summary failed: ${res.status}`);
    return res.json();
  } finally {
    clearTimeout(timer);
  }
}
