"use client";

import { useState } from "react";

import type { SignalRow, SignalStats } from "@/data/quant-types";
import { VOTE_THRESHOLD, TOTAL_METHODS } from "@/data/quant-types";

/*
 * Signal inspector — menampilkan setiap bar yang mencapai
 * threshold vote, plus rincian vote per metode.
 *
 * Warna: BUY emerald (interaksi/aktif), SELL ungu (indikator
 * kuantitatif), NEUTRAL abu. Filter aktif memakai emerald.
 *
 * Data dikirim dari server (sudah difilter ke bar relevan),
 * jadi bundle client tetap kecil.
 */

type SignalInspectorProps = {
  rows: SignalRow[];
  stats: SignalStats;
};

type Filter = "all" | "buy" | "sell";

const METHOD_COLUMNS: { key: keyof SignalRow; label: string }[] = [
  { key: "sigVwap", label: "VWAP" },
  { key: "sigZscore", label: "Z-Score" },
  { key: "sigStdChannel", label: "Std Ch." },
  { key: "sigAtrChannel", label: "ATR Ch." },
  { key: "sigSmaAtrFormula", label: "SMA+ATR" },
];

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All threshold bars" },
  { value: "buy", label: "Buy signals" },
  { value: "sell", label: "Sell signals" },
];

function voteCell(value: number) {
  if (value > 0) {
    return <span className="font-medium text-[#10B981]">BUY</span>;
  }

  if (value < 0) {
    return <span className="font-medium text-[#A78BFA]">SELL</span>;
  }

  return <span className="text-[#A3A3A3]/60">—</span>;
}

export default function SignalInspector({
  rows,
  stats,
}: SignalInspectorProps) {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = rows.filter((row) => {
    if (filter === "buy") return row.signal > 0;
    if (filter === "sell") return row.signal < 0;
    return true;
  });

  const summary = [
    { label: "Bars analyzed", value: stats.total, tone: "plain" },
    {
      label: `Buy votes ≥ ${VOTE_THRESHOLD}`,
      value: stats.buyThreshold,
      tone: "accent",
    },
    {
      label: `Sell votes ≥ ${VOTE_THRESHOLD}`,
      value: stats.sellThreshold,
      tone: "data",
    },
    { label: "Final BUY signals", value: stats.finalBuy, tone: "accent" },
    { label: "Final SELL signals", value: stats.finalSell, tone: "data" },
    { label: "Neutral bars", value: stats.neutral, tone: "plain" },
  ];

  return (
    <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-4 md:p-6">
      {/* HEADER */}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
            Signal Analysis
          </p>
          <p className="mt-1.5 text-[12px] text-[#A3A3A3]">
            Every bar where at least one side reached {VOTE_THRESHOLD} of{" "}
            {TOTAL_METHODS} votes
          </p>
        </div>

        {/* FILTER — state aktif emerald */}

        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((option) => {
            const active = filter === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setFilter(option.value)}
                aria-pressed={active}
                className={[
                  "rounded-full border px-3 py-1 text-[10px] uppercase tracking-wider transition-colors",
                  active
                    ? "border-[rgba(16,185,129,0.5)] bg-[rgba(16,185,129,0.12)] text-[#10B981]"
                    : "border-[rgba(255,255,255,0.08)] bg-[#202328] text-[#A3A3A3] hover:border-[rgba(255,255,255,0.2)] hover:text-[#F5F5F5]",
                ].join(" ")}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* SUMMARY CARDS */}

      <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
        {summary.map((item) => (
          <li
            key={item.label}
            className={[
              "rounded-lg border p-3",
              item.tone === "accent"
                ? "border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.06)]"
                : item.tone === "data"
                  ? "border-[rgba(167,139,250,0.3)] bg-[rgba(167,139,250,0.06)]"
                  : "border-[rgba(255,255,255,0.08)] bg-[#202328]",
            ].join(" ")}
          >
            <p
              className={[
                "text-lg font-bold tabular-nums",
                item.tone === "accent"
                  ? "text-[#10B981]"
                  : item.tone === "data"
                    ? "text-[#A78BFA]"
                    : "text-[#F5F5F5]",
              ].join(" ")}
            >
              {item.value}
            </p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-[#A3A3A3]">
              {item.label}
            </p>
          </li>
        ))}
      </ul>

      {/* TABLE */}

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[rgba(255,255,255,0.08)]">
              <th className="py-2.5 pr-3 text-[10px] font-medium uppercase tracking-wider text-[#A3A3A3]">
                Timestamp
              </th>
              <th className="py-2.5 pr-3 text-right text-[10px] font-medium uppercase tracking-wider text-[#A3A3A3]">
                Close
              </th>

              {METHOD_COLUMNS.map((column) => (
                <th
                  key={column.key}
                  className="py-2.5 pr-3 text-center text-[10px] font-medium uppercase tracking-wider text-[#A3A3A3]"
                >
                  {column.label}
                </th>
              ))}

              <th className="py-2.5 pr-3 text-center text-[10px] font-medium uppercase tracking-wider text-[#A3A3A3]">
                Votes
              </th>
              <th className="py-2.5 text-right text-[10px] font-medium uppercase tracking-wider text-[#A3A3A3]">
                Signal
              </th>
            </tr>
          </thead>

          <tbody>
            {visible.map((row) => (
              <tr
                key={row.timestamp}
                className="border-b border-[rgba(255,255,255,0.05)] transition-colors hover:bg-[rgba(255,255,255,0.02)]"
              >
                <td className="py-2.5 pr-3 text-[12px] tabular-nums text-[#A3A3A3]">
                  {row.timestamp}
                </td>

                <td className="py-2.5 pr-3 text-right text-[12px] tabular-nums text-[#A3A3A3]">
                  {Number.isFinite(row.close)
                    ? row.close.toFixed(2)
                    : "—"}
                </td>

                {METHOD_COLUMNS.map((column) => (
                  <td
                    key={column.key}
                    className="py-2.5 pr-3 text-center text-[11px]"
                  >
                    {voteCell(Number(row[column.key]))}
                  </td>
                ))}

                <td className="py-2.5 pr-3 text-center text-[11px] tabular-nums">
                  <span className="text-[#10B981]">{row.buyVotes}</span>
                  <span className="mx-1 text-[#A3A3A3]/50">/</span>
                  <span className="text-[#A78BFA]">{row.sellVotes}</span>
                </td>

                <td className="py-2.5 text-right">
                  <span
                    className={[
                      "rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                      row.signal > 0
                        ? "border border-[rgba(16,185,129,0.4)] bg-[rgba(16,185,129,0.12)] text-[#10B981]"
                        : row.signal < 0
                          ? "border border-[rgba(167,139,250,0.4)] bg-[rgba(167,139,250,0.12)] text-[#A78BFA]"
                          : "border border-[rgba(255,255,255,0.08)] bg-[#202328] text-[#A3A3A3]",
                    ].join(" ")}
                  >
                    {row.signal > 0
                      ? "Buy"
                      : row.signal < 0
                        ? "Sell"
                        : "Neutral"}
                  </span>
                </td>
              </tr>
            ))}

            {visible.length === 0 && (
              <tr>
                <td
                  colSpan={METHOD_COLUMNS.length + 4}
                  className="py-10 text-center text-[13px] text-[#A3A3A3]"
                >
                  No bars match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* NOTES */}

      <ul className="mt-4 space-y-1.5 border-t border-[rgba(255,255,255,0.08)] pt-4">
        <li className="flex items-start gap-2.5 text-[11.5px] leading-relaxed text-[#A3A3A3]">
          <span
            aria-hidden="true"
            className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#10B981]"
          />
          Threshold bars and final signals can differ: the engine holds only
          one position, so a bar that reaches the threshold while already
          positioned produces no new signal.
        </li>
        <li className="flex items-start gap-2.5 text-[11.5px] leading-relaxed text-[#A3A3A3]">
          <span
            aria-hidden="true"
            className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#A78BFA]"
          />
          Counts are read directly from signals.csv — no filtering or
          smoothing is applied here.
        </li>
      </ul>
    </div>
  );
}
