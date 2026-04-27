import { theme } from "../theme";
import type { SummaryResponse } from "../types/ai";

interface Props { summary: SummaryResponse | null; lastUpdated: Date | null; }

export function AiSummary({ summary, lastUpdated }: Props) {
  return (
    <div style={{ padding: 16, fontFamily: theme.fontUI, height: "100%", overflow: "auto" }}>
      <div style={{ color: theme.textMuted, fontSize: 11, letterSpacing: 2, marginBottom: 12 }}>
        AI NETWORK SUMMARY
      </div>
      {summary ? (
        <>
          <p style={{ color: theme.textPrimary, lineHeight: 1.6, margin: "0 0 12px" }}>
            {summary.narrative}
          </p>
          <div style={{ color: theme.textMuted, fontSize: 11 }}>
            Blocks {summary.block_range.from}&ndash;{summary.block_range.to} &middot;{" "}
            {summary.total_txs} txs &middot; avg {summary.avg_gas_price_gwei} gwei
          </div>
          {lastUpdated && (
            <div style={{ color: theme.textMuted, fontSize: 10, marginTop: 4 }}>
              Updated {lastUpdated.toLocaleTimeString()}
            </div>
          )}
        </>
      ) : (
        <div style={{ color: theme.textMuted }}>Loading AI summary&hellip;</div>
      )}
    </div>
  );
}
