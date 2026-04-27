import { memo } from "react";
import { theme } from "../theme";
import type { Block } from "../types/geth";
import type { ClassifyResponse, SummaryResponse } from "../types/ai";

interface Props {
  blocks: Block[];
  txLabels: Map<string, ClassifyResponse>;
  summary: SummaryResponse | null;
}

export const MetricsBar = memo(function MetricsBar({ blocks, txLabels, summary }: Props) {
  const latestBlock = blocks[0];
  const blockNum = latestBlock ? parseInt(latestBlock.number, 16) : 0;

  const recent = blocks.slice(0, 10);
  const totalTxs = recent.reduce((s, b) => s + (b.transactions?.length ?? 0), 0);
  const timespan = recent.length > 1
    ? parseInt(recent[0].timestamp, 16) - parseInt(recent[recent.length - 1].timestamp, 16)
    : 10;
  const tps = timespan > 0 ? (totalTxs / timespan).toFixed(2) : "0";

  // Spam rate from label breakdown
  const breakdown = summary?.label_breakdown;
  const totalLabeled = breakdown ? Object.values(breakdown).reduce((a, b) => a + b, 0) : 0;
  const spamCount = breakdown?.spam ?? 0;
  const spamRate = totalLabeled > 0 ? `${Math.round((spamCount / totalLabeled) * 100)}%` : "—";

  // Network health: based on spam rate (< 20% = healthy, 20-50% = degraded, > 50% = critical)
  const spamPct = totalLabeled > 0 ? (spamCount / totalLabeled) * 100 : 0;
  const health = spamPct < 20 ? "HEALTHY" : spamPct < 50 ? "DEGRADED" : "CRITICAL";
  const healthColor = spamPct < 20 ? theme.accent : spamPct < 50 ? "#ffaa00" : "#ff4444";

  // Avg fee from summary
  const avgFee = summary ? `${summary.avg_gas_price_gwei} gwei` : "—";

  return (
    <div style={{
      display: "flex", gap: 32, padding: "12px 24px",
      background: theme.surface, borderBottom: `1px solid ${theme.border}`,
      fontFamily: theme.fontMono, fontSize: 13, flexWrap: "wrap",
    }}>
      <Metric label="BLOCK" value={`#${blockNum}`} />
      <Metric label="MEMPOOL" value="0" />
      <Metric label="SPAM RATE" value={spamRate} />
      <Metric label="NETWORK" value={health} color={healthColor} />
      <Metric label="AVG FEE" value={avgFee} />
      <Metric label="TPS" value={tps} />
    </div>
  );
});

function Metric({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div>
      <div style={{ color: theme.textMuted, fontSize: 10, letterSpacing: 2 }}>{label}</div>
      <div style={{ color: color ?? theme.accent, fontSize: 16, fontWeight: 700 }}>{value}</div>
    </div>
  );
}
