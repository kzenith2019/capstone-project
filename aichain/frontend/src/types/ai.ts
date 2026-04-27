export type TxLabel = "normal" | "spam" | "whale" | "contract";

export interface FeatureImportance {
  name: string;
  importance: number;
}

export interface ClassifyResponse {
  label: TxLabel;
  confidence: number;
  explanation: string;
  details: {
    top_features: FeatureImportance[];
    rule_triggered: string | null;
  };
}

export interface SummaryResponse {
  block_range: { from: number; to: number };
  total_txs: number;
  label_breakdown: Record<TxLabel, number>;
  avg_gas_price_gwei: number;
  narrative: string;
}

export interface Rule {
  id: string;
  name: string;
  description: string;
  active: boolean;
  threshold: number;
}

export interface RulesResponse {
  rules: Rule[];
}
