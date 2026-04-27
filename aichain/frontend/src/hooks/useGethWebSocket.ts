import { useEffect, useRef, useState, useCallback } from "react";

type WsStatus = "connecting" | "open" | "closed" | "error";

export function useGethWebSocket() {
  const [status, setStatus] = useState<WsStatus>("connecting");
  const [latestBlockHash, setLatestBlockHash] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const retryDelay = useRef(1000);
  const retryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);

  const connect = useCallback(() => {
    if (!mounted.current) return;
    setStatus("connecting");
    const ws = new WebSocket("ws://localhost:8546");
    wsRef.current = ws;

    ws.onopen = () => {
      if (!mounted.current) return;
      retryDelay.current = 1000;
      setStatus("open");
      setError(null);
      ws.send(JSON.stringify({
        jsonrpc: "2.0", id: 1,
        method: "eth_subscribe", params: ["newHeads"],
      }));
    };

    ws.onmessage = (e) => {
      if (!mounted.current) return;
      try {
        const msg = JSON.parse(e.data);
        const result = msg?.params?.result;
        if (result?.hash) setLatestBlockHash(result.hash);
      } catch { /* ignore malformed messages */ }
    };

    ws.onerror = () => {
      if (!mounted.current) return;
      setError("WebSocket error");
      setStatus("error");
    };

    ws.onclose = () => {
      if (!mounted.current) return;
      setStatus("closed");
      retryTimer.current = setTimeout(() => {
        retryDelay.current = Math.min(retryDelay.current * 2, 30000);
        connect();
      }, retryDelay.current);
    };
  }, []);

  useEffect(() => {
    mounted.current = true;
    connect();
    return () => {
      mounted.current = false;
      wsRef.current?.close();
      if (retryTimer.current) clearTimeout(retryTimer.current);
    };
  }, [connect]);

  return { status, latestBlockHash, error };
}
