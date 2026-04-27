import { theme } from "./theme";
import { useGethWebSocket } from "./hooks/useGethWebSocket";
import { useBlocks } from "./hooks/useBlocks";
import { useAiService } from "./hooks/useAiService";
import { MetricsBar } from "./components/MetricsBar";
import { TxFeed } from "./components/TxFeed";
import { BlockList } from "./components/BlockList";
import { AiSummary } from "./components/AiSummary";
import { SpamChart } from "./components/SpamChart";
import { ConsensusRules } from "./components/ConsensusRules";

export default function App() {
  const { status, latestBlockHash, error } = useGethWebSocket();
  const { blocks, txLabels, isClassifying } = useBlocks(latestBlockHash);
  const { summary, rules, lastUpdated } = useAiService();

  return (
    <div style={{
      background: theme.bg, color: theme.textPrimary,
      minHeight: "100vh", display: "flex", flexDirection: "column",
      fontFamily: theme.fontUI,
    }}>
      <div style={{
        padding: "8px 24px", background: "#0a0a0a",
        borderBottom: `1px solid ${theme.border}`,
        display: "flex", alignItems: "center", gap: 16,
      }}>
        <span style={{ color: theme.accent, fontFamily: theme.fontMono, fontWeight: 700 }}>
          AI CHAIN EXPLORER
        </span>
        <span style={{
          fontSize: 11, color: status === "open" ? theme.accent : "#ff4444",
          fontFamily: theme.fontMono,
        }}>
          &#9679; {status.toUpperCase()}{isClassifying ? " \u00b7 CLASSIFYING\u2026" : ""}
        </span>
        {error && <span style={{ color: "#ff4444", fontSize: 11 }}>{error}</span>}
      </div>

      <MetricsBar blocks={blocks} txLabels={txLabels} summary={summary} />

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 280px",
        gridTemplateRows: "1fr 220px",
        flex: 1, overflow: "hidden",
        gap: 1, background: theme.border,
      }}>
        <div style={{ background: theme.surface, overflow: "hidden" }}>
          <TxFeed blocks={blocks} txLabels={txLabels} />
        </div>
        <div style={{ background: theme.surface, overflow: "hidden" }}>
          <BlockList blocks={blocks} />
        </div>
        <div style={{ background: theme.surface }}>
          <AiSummary summary={summary} lastUpdated={lastUpdated} />
        </div>
        <div style={{
          background: theme.surface, display: "grid",
          gridTemplateColumns: "1fr 1fr",
        }}>
          <SpamChart summary={summary} />
          <ConsensusRules rules={rules} />
        </div>
      </div>
    </div>
  );
}
