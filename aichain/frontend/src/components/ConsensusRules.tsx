import { theme } from "../theme";
import type { RulesResponse } from "../types/ai";

interface Props { rules: RulesResponse | null; }

export function ConsensusRules({ rules }: Props) {
  return (
    <div style={{ padding: 16, height: "100%", overflow: "auto" }}>
      <div style={{ color: theme.textMuted, fontSize: 11, letterSpacing: 2, marginBottom: 12 }}>
        CONSENSUS RULES
      </div>
      {rules?.rules.map(rule => (
        <div key={rule.id} style={{
          padding: "8px 0", borderBottom: `1px solid ${theme.border}`,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ color: theme.textPrimary, fontFamily: theme.fontMono, fontSize: 12 }}>
              {rule.name}
            </span>
            <span style={{
              fontSize: 10, padding: "2px 6px", borderRadius: 3,
              background: rule.active ? "#003322" : "#220000",
              color: rule.active ? theme.accent : "#ff4444",
            }}>
              {rule.active ? "ACTIVE" : "OFF"}
            </span>
          </div>
          <div style={{ color: theme.textMuted, fontSize: 11, marginTop: 2 }}>
            {rule.description}
          </div>
          <div style={{ color: theme.accent, fontFamily: theme.fontMono, fontSize: 11, marginTop: 2 }}>
            threshold: {rule.threshold}
          </div>
        </div>
      ))}
      {!rules && (
        <div style={{ color: theme.textMuted, fontFamily: theme.fontMono, fontSize: 12 }}>
          Loading rules…
        </div>
      )}
      {rules && rules.rules.length === 0 && (
        <div style={{ color: theme.textMuted, fontFamily: theme.fontMono, fontSize: 12 }}>
          No active rules.
        </div>
      )}
    </div>
  );
}
