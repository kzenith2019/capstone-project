import { memo } from "react";
import { theme } from "../theme";
import type { Block, RawTx } from "../types/geth";
import type { ClassifyResponse } from "../types/ai";
import { truncate } from "../utils/format";

interface Props {
  blocks: Block[];
  txLabels: Map<string, ClassifyResponse>;
}

export const TxFeed = memo(function TxFeed({ blocks, txLabels }: Props) {
  const txs: RawTx[] = blocks.flatMap(b => b.transactions ?? []).slice(0, 100);

  return (
    <div style={{ overflow: "auto", height: "100%", fontFamily: theme.fontMono, fontSize: 12 }}>
      <div style={{ padding: "8px 12px", color: theme.textMuted, fontSize: 11, letterSpacing: 2 }}>
        LIVE TRANSACTIONS
      </div>
      {txs.map(tx => {
        const label = txLabels.get(tx.hash);
        const color = label ? theme.labelColors[label.label] : theme.textMuted;
        const value = (parseInt(tx.value, 16) / 1e18).toFixed(4);
        return (
          <div key={tx.hash} style={{
            display: "grid", gridTemplateColumns: "1fr 80px 80px 80px",
            padding: "6px 12px", borderBottom: `1px solid ${theme.border}`,
            color: theme.textPrimary,
          }}>
            <span title={tx.hash}>{truncate(tx.hash, 14)}</span>
            <span>{value} ETH</span>
            {label ? (
              <span style={{
                color, fontWeight: 700, fontSize: 10,
                border: `1px solid ${color}`, padding: "1px 4px", borderRadius: 3,
                textAlign: "center",
              }}>
                {label.label.toUpperCase()}
              </span>
            ) : <span style={{ color: theme.textMuted }}>\u2026</span>}
            <span style={{ color: theme.textMuted }}>
              {label ? `${(label.confidence * 100).toFixed(0)}%` : ""}
            </span>
          </div>
        );
      })}
      {txs.length === 0 && (
        <div style={{ padding: 24, color: theme.textMuted, textAlign: "center" }}>
          Waiting for transactions\u2026
        </div>
      )}
    </div>
  );
});
