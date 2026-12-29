/*
 * Pembacaan file output Quantitative Trading Engine.
 *
 * Sumber data: quant_output/{summary.txt, equity_curve.csv,
 * trades.csv, signals.csv} yang disalin ke data/quant/ saat
 * proses build. Semua angka di halaman detail berasal dari
 * file-file ini — tidak ada angka performa yang di-hardcode.
 */

import fs from "node:fs";
import path from "node:path";

import type {
  EquityPoint,
  SignalRow,
  SignalStats,
  TradeRow,
} from "./quant-types";
import { VOTE_THRESHOLD } from "./quant-types";

const REQUIRED_FILES = [
  "summary.txt",
  "equity_curve.csv",
  "trades.csv",
  "signals.csv",
] as const;

/*
 * Folder data/quant di-scope statis supaya Turbopack tidak
 * men-trace seluruh project (warning NFT saat build).
 */
function resolveDataDir(): string {
  const local = path.join(process.cwd(), "data", "quant");
  const nested = path.join(
    process.cwd(),
    "frontend",
    "data",
    "quant"
  );

  const required = (dir: string) =>
    REQUIRED_FILES.every((file) =>
      fs.existsSync(path.join(/* turbopackIgnore: true */ dir, file))
    );

  if (required(local)) return local;
  if (required(nested)) return nested;

  return local;
}

const DATA_DIR = resolveDataDir();

function readText(file: string): string {
  try {
    return fs.readFileSync(
      path.join(/* turbopackIgnore: true */ DATA_DIR, file),
      "utf8"
    );
  } catch {
    return "";
  }
}

/* =========================================================
   CSV
   ======================================================== */

function splitCsvLine(line: string): string[] {
  const cells: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];

    if (inQuotes) {
      if (char === '"') {
        if (line[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
    } else if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      cells.push(field);
      field = "";
    } else {
      field += char;
    }
  }

  cells.push(field);
  return cells;
}

function parseCsv(text: string): Record<string, string>[] {
  const lines = text
    .split(/\r?\n/)
    .filter((line) => line.trim().length > 0);

  if (lines.length === 0) return [];

  const headers = splitCsvLine(lines[0]).map((header) => header.trim());

  return lines.slice(1).map((line) => {
    const cells = splitCsvLine(line);
    const row: Record<string, string> = {};

    headers.forEach((header, index) => {
      row[header] = (cells[index] ?? "").trim();
    });

    return row;
  });
}

function toNumber(value: string | undefined): number {
  if (value == null || value === "") return Number.NaN;
  return Number(value.replace(/,/g, ""));
}

/** Potong detik: "2026-01-05 01:00:00" -> "2026-01-05 01:00". */
function shortTime(value: string | undefined): string {
  if (!value) return "—";
  return value.length >= 16 ? value.slice(0, 16) : value;
}

/** "2026-01-05 01:00:00" -> "Jan 5". */
function shortLabel(value: string | undefined): string {
  if (!value) return "";
  const date = new Date(value.replace(" ", "T"));

  if (Number.isNaN(date.getTime())) return value.slice(0, 10);

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

/* =========================================================
   summary.txt
   ======================================================== */

let metricsCache: Record<string, number> | null = null;

/**
 * Parse baris "Label : value" dari summary.txt.
 * Baris trade list / entry detail tidak cocok dengan pola
 * value numerik sehingga otomatis terlewat.
 */
export function getMetrics(): Record<string, number> {
  if (metricsCache) return metricsCache;

  const parsed: Record<string, number> = {};

  for (const line of readText("summary.txt").split(/\r?\n/)) {
    const match = line.match(
      /^\s*([^:]+?)\s*:\s*(-?[\d,]+(?:\.\d+)?)\s*%?\s*$/
    );

    if (match) {
      parsed[match[1].trim()] = Number(match[2].replace(/,/g, ""));
    }
  }

  metricsCache = parsed;
  return metricsCache;
}

/* =========================================================
   trades.csv
   ======================================================== */

let tradesCache: TradeRow[] | null = null;

export function getTrades(): TradeRow[] {
  if (tradesCache) return tradesCache;

  tradesCache = parseCsv(readText("trades.csv")).map((row, index) => ({
    index: index + 1,
    entryTime: shortTime(row.entry_time),
    exitTime: shortTime(row.exit_time),
    side: row.side === "SHORT" ? "SHORT" : "LONG",
    entryPrice: toNumber(row.entry_price),
    exitPrice: toNumber(row.exit_price),
    netPnl: toNumber(row.net_pnl),
    exitReason: row.exit_reason || "—",
    signalTime: shortTime(row.signal_time),
    buyVotes: toNumber(row.buy_votes),
    sellVotes: toNumber(row.sell_votes),
  }));

  return tradesCache;
}

/* =========================================================
   equity_curve.csv
   ======================================================== */

let equityCache: EquityPoint[] | null = null;

export function getEquityCurve(): EquityPoint[] {
  if (equityCache) return equityCache;

  equityCache = parseCsv(readText("equity_curve.csv"))
    .map((row) => ({
      timestamp: shortTime(row.timestamp),
      label: shortLabel(row.timestamp),
      equity: toNumber(row.equity),
    }))
    .filter((point) => Number.isFinite(point.equity));

  return equityCache;
}

/* =========================================================
   signals.csv
   ======================================================== */

let signalsCache: SignalRow[] | null = null;

export function getSignals(): SignalRow[] {
  if (signalsCache) return signalsCache;

  signalsCache = parseCsv(readText("signals.csv")).map((row) => ({
    timestamp: shortTime(row.timestamp),
    close: toNumber(row.close),
    buyVotes: toNumber(row.buy_votes) || 0,
    sellVotes: toNumber(row.sell_votes) || 0,
    sigVwap: toNumber(row.sig_vwap) || 0,
    sigZscore: toNumber(row.sig_zscore) || 0,
    sigStdChannel: toNumber(row.sig_std_channel) || 0,
    sigAtrChannel: toNumber(row.sig_atr_channel) || 0,
    sigSmaAtrFormula: toNumber(row.sig_sma_atr_formula) || 0,
    signal: toNumber(row.signal) || 0,
  }));

  return signalsCache;
}

export function getSignalStats(): SignalStats {
  const rows = getSignals();

  const stats: SignalStats = {
    total: rows.length,
    buyThreshold: 0,
    sellThreshold: 0,
    finalBuy: 0,
    finalSell: 0,
    neutral: 0,
  };

  for (const row of rows) {
    if (row.buyVotes >= VOTE_THRESHOLD) stats.buyThreshold++;
    if (row.sellVotes >= VOTE_THRESHOLD) stats.sellThreshold++;
    if (row.signal > 0) stats.finalBuy++;
    else if (row.signal < 0) stats.finalSell++;
    else stats.neutral++;
  }

  return stats;
}

/* =========================================================
   Ringkasan untuk hero / catatan
   ======================================================== */

export function getDatasetInfo() {
  const equity = getEquityCurve();
  const metrics = getMetrics();

  const first = equity[0];
  const last = equity[equity.length - 1];

  return {
    bars: equity.length,
    initial: metrics["Initial Capital"] ?? Number.NaN,
    final: metrics["Final Equity"] ?? Number.NaN,
    startDate: first?.timestamp.slice(0, 10) ?? "—",
    endDate: last?.timestamp.slice(0, 10) ?? "—",
    trades: getTrades().length,
  };
}
