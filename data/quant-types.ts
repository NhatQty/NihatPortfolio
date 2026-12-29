/*
 * Tipe & konstanta bersama untuk halaman detail
 * "Quantitative Research Toolkit".
 *
 * File ini sengaja tidak menyentuh node:fs supaya aman
 * di-import dari komponen client (chart / tabel interaktif).
 * Pembacaan file CSV/TXT ada di data/quant.ts (server only).
 */

export type MetricKind = "money" | "pct" | "int" | "ratio";

export type MetricSpec = {
  key: string;
  label: string;
  kind: MetricKind;
  /** Tampilkan tanda +/- untuk nilai yang memang signed. */
  signed?: boolean;
};

/*
 * Daftar metrik yang ditampilkan di dashboard.
 * Key harus persis seperti label di quant_output/summary.txt.
 *
 * CAGR sengaja TIDAK dicantumkan: periode backtest hanya
 * 10 hari sehingga annualisasi tidak bermakna.
 */
export const METRIC_SPECS: MetricSpec[] = [
  { key: "Initial Capital", label: "Initial Capital", kind: "money" },
  { key: "Final Equity", label: "Final Equity", kind: "money" },
  { key: "Net Profit", label: "Net Profit", kind: "money", signed: true },
  { key: "Total Return (%)", label: "Total Return", kind: "pct", signed: true },
  { key: "Number of Trades", label: "Trades", kind: "int" },
  { key: "Winning Trades", label: "Winning Trades", kind: "int" },
  { key: "Win Rate (%)", label: "Win Rate", kind: "pct" },
  { key: "Profit Factor", label: "Profit Factor", kind: "ratio" },
  { key: "Max Drawdown (%)", label: "Max Drawdown", kind: "pct" },
  {
    key: "Sharpe Ratio (bar-based annualization)",
    label: "Sharpe Ratio",
    kind: "ratio",
  },
];

/** Ambil dari quant_engine.py -> VOTE_THRESHOLD. */
export const VOTE_THRESHOLD = 3;

/** Jumlah metode voting di Quantitative Trading Engine. */
export const TOTAL_METHODS = 5;

export type TradeRow = {
  index: number;
  entryTime: string;
  exitTime: string;
  side: "LONG" | "SHORT";
  entryPrice: number;
  exitPrice: number;
  netPnl: number;
  exitReason: string;
  signalTime: string;
  buyVotes: number;
  sellVotes: number;
};

export type EquityPoint = {
  /** "2026-01-05 13:00" */
  timestamp: string;
  /** "Jan 5" — untuk label sumbu X. */
  label: string;
  equity: number;
};

export type SignalRow = {
  timestamp: string;
  close: number;
  buyVotes: number;
  sellVotes: number;
  /** Vote per metode: 1 = BUY, -1 = SELL, 0 = NEUTRAL. */
  sigVwap: number;
  sigZscore: number;
  sigStdChannel: number;
  sigAtrChannel: number;
  sigSmaAtrFormula: number;
  /** 1 = BUY, -1 = SELL, 0 = tidak ada sinyal. */
  signal: number;
};

export type SignalStats = {
  total: number;
  /** Bar dengan buy_votes >= VOTE_THRESHOLD. */
  buyThreshold: number;
  /** Bar dengan sell_votes >= VOTE_THRESHOLD. */
  sellThreshold: number;
  finalBuy: number;
  finalSell: number;
  neutral: number;
};

export function formatMetric(
  value: number | null | undefined,
  spec: MetricSpec
): string {
  if (value == null || !Number.isFinite(value)) return "N/A";

  const abs = Math.abs(value);

  if (spec.kind === "money") {
    const body = abs.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    if (spec.signed) return `${value >= 0 ? "+" : "-"}${body}`;
    return value < 0 ? `-${body}` : body;
  }

  if (spec.kind === "pct") {
    const body = abs.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    const sign = value < 0 ? "-" : spec.signed ? "+" : "";
    return `${sign}${body}%`;
  }

  if (spec.kind === "int") {
    return Math.round(value).toLocaleString("en-US");
  }

  return value.toFixed(4);
}

export function formatMoney(value: number): string {
  if (!Number.isFinite(value)) return "N/A";
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatSignedMoney(value: number): string {
  if (!Number.isFinite(value)) return "N/A";
  const body = Math.abs(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${value >= 0 ? "+" : "-"}${body}`;
}
