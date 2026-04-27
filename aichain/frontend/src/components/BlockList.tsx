import { theme } from "../theme";
import type { Block } from "../types/geth";
import { truncate } from "../utils/format";

interface Props { blocks: Block[]; }

export function BlockList({ blocks }: Props) {
  return (
    <div style={{ overflow: "auto", height: "100%", fontFamily: theme.fontMono, fontSize: 12 }}>
      <div style={{ padding: "8px 12px", color: theme.textMuted, fontSize: 11, letterSpacing: 2 }}>
        RECENT BLOCKS
      </div>
      {blocks.slice(0, 10).map(b => {
        const num = parseInt(b.number, 16);
        const gas = parseInt(b.gasUsed, 16);
        const limit = parseInt(b.gasLimit, 16);
        const pct = limit > 0 ? (gas / limit) : 0;
        const ts = new Date(parseInt(b.timestamp, 16) * 1000).toLocaleTimeString();
        return (
          <div key={b.hash} style={{
            padding: "8px 12px", borderBottom: `1px solid ${theme.border}`,
            color: theme.textPrimary,
          }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: theme.accent }}>#{num}</span>
              <span style={{ color: theme.textMuted }}>{ts}</span>
            </div>
            <div style={{ color: theme.textMuted, fontSize: 10, marginTop: 2 }}>
              {b.transactions?.length ?? 0} txs · gas {(pct * 100).toFixed(0)}%
            </div>
            <div style={{ color: theme.textMuted, fontSize: 10, marginTop: 1 }} title={b.miner}>
              miner: {truncate(b.miner ?? "—", 12)}
            </div>
            <div style={{
              height: 3, background: theme.border, borderRadius: 2, marginTop: 4,
            }}>
              <div style={{
                width: `${pct * 100}%`, height: "100%",
                background: theme.accentSecondary, borderRadius: 2,
              }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
