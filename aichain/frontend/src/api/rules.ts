import type { RulesResponse } from "../types/ai";

export async function fetchRules(): Promise<RulesResponse> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch("http://localhost:8000/rules", { signal: controller.signal });
    if (!res.ok) throw new Error(`rules failed: ${res.status}`);
    return res.json();
  } finally {
    clearTimeout(timer);
  }
}
