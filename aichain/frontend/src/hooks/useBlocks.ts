import { useState, useEffect, useRef } from "react";
import type { Block, RawTx } from "../types/geth";
import type { ClassifyResponse } from "../types/ai";
import { classifyTx } from "../api/classify";

const RPC = "http://localhost:8545";
const MAX_BLOCKS = 50;

async function rpcCall(method: string, params: unknown[]): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(RPC, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
      signal: controller.signal,
    });
    const data = await res.json();
    return data.result ?? null;
  } finally {
    clearTimeout(timer);
  }
}

export function useBlocks(latestBlockHash: string | null) {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [txLabels, setTxLabels] = useState<Map<string, ClassifyResponse>>(new Map());
  const [isClassifying, setIsClassifying] = useState(false);
  const seenHashes = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!latestBlockHash || seenHashes.current.has(latestBlockHash)) return;
    seenHashes.current.add(latestBlockHash);

    let cancelled = false;
    (async () => {
      try {
        // Fetch by hash so we get the exact block the WS notified us about
        const raw = await rpcCall("eth_getBlockByHash", [latestBlockHash, true]);
        if (!raw || cancelled) return;
        const block = raw as Block;

        setBlocks(prev => {
          const next = [block, ...prev].slice(0, MAX_BLOCKS);
          return next;
        });

        if (block.transactions?.length > 0) {
          setIsClassifying(true);
          const newLabels = new Map<string, ClassifyResponse>();
          for (const tx of block.transactions as RawTx[]) {
            if (cancelled) break;
            try {
              const result = await classifyTx(tx);
              newLabels.set(tx.hash, result);
            } catch { /* skip unclassifiable tx */ }
          }
          if (!cancelled) {
            setTxLabels(prev => {
              // Prune labels to only hashes in tracked blocks (computed outside to avoid stale closure)
              const newMap = new Map([...prev, ...newLabels]);
              return newMap;
            });
            setIsClassifying(false);
          }
        }
      } catch { /* geth not ready or aborted */ }
    })();

    return () => { cancelled = true; };
  }, [latestBlockHash]);

  // Prune txLabels whenever blocks change to prevent unbounded growth
  useEffect(() => {
    if (blocks.length === 0) return;
    const validHashes = new Set(
      blocks.flatMap(b => (b.transactions ?? []).map(tx => (tx as RawTx).hash))
    );
    setTxLabels(prev => {
      const pruned = new Map<string, ClassifyResponse>();
      for (const [hash, label] of prev) {
        if (validHashes.has(hash)) pruned.set(hash, label);
      }
      return pruned.size === prev.size ? prev : pruned;
    });
  }, [blocks]);

  return { blocks, txLabels, isClassifying };
}
