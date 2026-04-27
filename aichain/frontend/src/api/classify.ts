import type { RawTx } from "../types/geth";
import type { ClassifyResponse } from "../types/ai";

const BASE = "http://localhost:8000";

async function fetchWithTimeout(url: string, opts: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    return await fetch(url, { ...opts, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function classifyTx(tx: RawTx): Promise<ClassifyResponse> {
  const res = await fetchWithTimeout(`${BASE}/classify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tx }),
  });
  if (!res.ok) throw new Error(`classify failed: ${res.status}`);
  return res.json();
}

export async function classifyHash(hash: string): Promise<ClassifyResponse> {
  const res = await fetchWithTimeout(`${BASE}/classify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tx_hash: hash }),
  });
  if (!res.ok) throw new Error(`classify failed: ${res.status}`);
  return res.json();
}
