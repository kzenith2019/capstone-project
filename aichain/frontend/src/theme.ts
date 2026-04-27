export const theme = {
  bg: "#0d0d0d",
  surface: "#141414",
  border: "#1e1e1e",
  accent: "#00ff88",
  accentSecondary: "#0088ff",
  textPrimary: "#e0e0e0",
  textMuted: "#555",
  fontMono: "'JetBrains Mono', 'Fira Code', 'Consolas', monospace",
  fontUI: "'Inter', 'Segoe UI', sans-serif",
  labelColors: {
    normal:   "#00ff88",
    spam:     "#ff4444",
    whale:    "#ffaa00",
    contract: "#8844ff",
  } as Record<string, string>,
} as const;
