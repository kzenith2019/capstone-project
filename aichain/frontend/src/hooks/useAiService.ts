import { useState, useEffect } from "react";
import type { SummaryResponse, RulesResponse } from "../types/ai";
import { fetchSummary } from "../api/summary";
import { fetchRules } from "../api/rules";

export function useAiService() {
  const [summary, setSummary] = useState<SummaryResponse | null>(null);
  const [rules, setRules] = useState<RulesResponse | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  useEffect(() => {
    fetchRules().then(setRules).catch(() => {});
  }, []);

  useEffect(() => {
    const poll = async () => {
      try {
        const s = await fetchSummary();
        setSummary(s);
        setLastUpdated(new Date());
      } catch { /* AI service not ready */ }
    };
    poll();
    const id = setInterval(poll, 15000);
    return () => clearInterval(id);
  }, []);

  return { summary, rules, lastUpdated };
}
