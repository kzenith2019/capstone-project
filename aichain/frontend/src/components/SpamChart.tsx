import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { theme } from "../theme";
import type { SummaryResponse } from "../types/ai";

interface Props { summary: SummaryResponse | null; }

export function SpamChart({ summary }: Props) {
  const data = summary
    ? Object.entries(summary.label_breakdown).map(([label, count]) => ({ label, count }))
    : [];

  return (
    <div style={{ padding: 16, height: "100%" }}>
      <div style={{ color: theme.textMuted, fontSize: 11, letterSpacing: 2, marginBottom: 12 }}>
        TX CLASSIFICATION
      </div>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={120}>
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 0, right: 8, left: 0, bottom: 0 }}
          >
            <XAxis type="number" tick={{ fill: theme.textMuted, fontSize: 10 }} />
            <YAxis type="category" dataKey="label" tick={{ fill: theme.textMuted, fontSize: 10 }} width={56} />
            <Tooltip
              contentStyle={{ background: theme.surface, border: `1px solid ${theme.border}` }}
              labelStyle={{ color: theme.textPrimary }}
            />
            <Bar dataKey="count" radius={[0, 2, 2, 0]}>
              {data.map(entry => (
                <Cell key={entry.label} fill={theme.labelColors[entry.label] ?? theme.accent} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <div style={{ color: theme.textMuted, fontFamily: theme.fontMono, fontSize: 12 }}>
          Awaiting classification data…
        </div>
      )}
    </div>
  );
}
