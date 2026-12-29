import EquityCurve from "@/components/quant/EquityCurve";
import SignalInspector from "@/components/quant/SignalInspector";

import {
  getDatasetInfo,
  getEquityCurve,
  getMetrics,
  getSignalStats,
  getSignals,
  getTrades,
} from "@/data/quant";
import {
  METRIC_SPECS,
  formatMetric,
  type MetricSpec,
} from "@/data/quant-types";
import { VOTE_THRESHOLD } from "@/data/quant-types";

/*
 * Backtesting dashboard (bagian terakhir halaman trading engine).
 *
 * Server component: semua angka dibaca dari file output
 * (summary.txt, equity_curve.csv, trades.csv, signals.csv)
 * saat build — tidak ada performa yang di-hardcode.
 *
 * Palet: profit emerald, kerugian abu (informasi sekunder),
 * chart & indikator kuantitatif ungu.
 */

function exitReasonLabel(reason: string) {
  return reason.replace(/_/g, " ");
}

function pnlClass(value: number) {
  if (!Number.isFinite(value)) return "text-[#A3A3A3]";
  if (value > 0) return "text-[#10B981]";
  return "text-[#A3A3A3]";
}

export default function BacktestDashboard() {
  const metrics = getMetrics();
  const trades = getTrades();
  const equity = getEquityCurve();
  const stats = getSignalStats();

  const dataset = getDatasetInfo();

  /* Bar yang layak ditampilkan: mencapai threshold atau
     menghasilkan sinyal akhir. */
  const signalRows = getSignals().filter(
    (row) =>
      row.buyVotes >= VOTE_THRESHOLD ||
      row.sellVotes >= VOTE_THRESHOLD ||
      row.signal !== 0
  );

  const initialCapital = metrics["Initial Capital"] ?? Number.NaN;

  /* EMPTY STATE — file tidak terbaca */

  if (!Number.isFinite(initialCapital) || equity.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[rgba(255,255,255,0.14)] bg-[#17191C] p-10 text-center">
        <p className="text-sm font-medium text-[#A3A3A3]">
          Backtest output not available
        </p>
        <p className="mx-auto mt-2 max-w-md text-[12px] leading-relaxed text-[#A3A3A3]">
          The quant_output files could not be read, so no performance figures
          are shown. Re-run the engine to regenerate them.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* SAMPLE STRIP — keterbatasan sampel selalu terlihat */}

      <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] px-4 py-3 text-[11px] uppercase tracking-wider text-[#A3A3A3]">
        <span>
          Sample{" "}
          <span className="ml-1 font-semibold text-[#F5F5F5]">
            {dataset.bars} hourly candles
          </span>
        </span>

        <span className="h-3 w-px bg-[rgba(255,255,255,0.12)]" />

        <span>
          Period{" "}
          <span className="ml-1 font-semibold text-[#F5F5F5]">
            {dataset.startDate} → {dataset.endDate}
          </span>
        </span>

        <span className="h-3 w-px bg-[rgba(255,255,255,0.12)]" />

        <span>
          Trades{" "}
          <span className="ml-1 font-semibold text-[#F5F5F5]">
            {dataset.trades}
          </span>
        </span>

        <span className="h-3 w-px bg-[rgba(255,255,255,0.12)]" />

        <span className="text-[#A3A3A3]">
          Single backtest run — not a validated strategy
        </span>
      </div>

      {/* METRIC CARDS */}

      <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {METRIC_SPECS.map((spec: MetricSpec) => {
          const value = metrics[spec.key];

          return (
            <li
              key={spec.key}
              className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-3.5"
            >
              <p className="text-[10px] uppercase tracking-wider text-[#A3A3A3]">
                {spec.label}
              </p>

              <p
                className={[
                  "mt-1.5 text-lg font-bold tabular-nums",
                  spec.signed && typeof value === "number" && value > 0
                    ? "text-[#10B981]"
                    : "text-[#F5F5F5]",
                ].join(" ")}
              >
                {formatMetric(value, spec)}
              </p>
            </li>
          );
        })}
      </ul>

      <p className="mt-3 text-[11.5px] leading-relaxed text-[#A3A3A3]">
        CAGR is deliberately not shown: annualizing a sample of{" "}
        {dataset.bars} hourly candles over {dataset.startDate} to{" "}
        {dataset.endDate} would be misleading.
      </p>

      {/* EQUITY CURVE */}

      <div className="mt-6">
        <EquityCurve points={equity} initialCapital={initialCapital} />
      </div>

      {/* TRADE HISTORY */}

      <div className="mt-6 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-4 md:p-6">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
          Trade History
        </p>
        <p className="mt-1.5 text-[12px] text-[#A3A3A3]">
          Every round trip in this run — {trades.length} trades, fees and
          slippage included
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[rgba(255,255,255,0.08)]">
                {[
                  "#",
                  "Side",
                  "Signal time",
                  "Entry",
                  "Exit",
                  "Entry px",
                  "Exit px",
                  "Net PnL",
                  "Votes",
                  "Exit reason",
                ].map((heading) => (
                  <th
                    key={heading}
                    className={[
                      "py-2.5 pr-3 text-[10px] font-medium uppercase tracking-wider text-[#A3A3A3]",
                      heading === "Net PnL" ||
                      heading === "Entry px" ||
                      heading === "Exit px" ||
                      heading === "Votes"
                        ? "text-right"
                        : "",
                    ].join(" ")}
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {trades.map((trade) => (
                <tr
                  key={`${trade.entryTime}-${trade.index}`}
                  className="border-b border-[rgba(255,255,255,0.05)] transition-colors hover:bg-[rgba(255,255,255,0.02)]"
                >
                  <td className="py-2.5 pr-3 text-[12px] tabular-nums text-[#A3A3A3]">
                    {trade.index}
                  </td>

                  <td className="py-2.5 pr-3">
                    <span
                      className={[
                        "rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
                        trade.side === "LONG"
                          ? "border border-[rgba(16,185,129,0.35)] bg-[rgba(16,185,129,0.1)] text-[#10B981]"
                          : "border border-[rgba(167,139,250,0.35)] bg-[rgba(167,139,250,0.1)] text-[#A78BFA]",
                      ].join(" ")}
                    >
                      {trade.side}
                    </span>
                  </td>

                  <td className="py-2.5 pr-3 text-[12px] tabular-nums text-[#A3A3A3]">
                    {trade.signalTime}
                  </td>

                  <td className="py-2.5 pr-3 text-[12px] tabular-nums text-[#A3A3A3]">
                    {trade.entryTime}
                  </td>

                  <td className="py-2.5 pr-3 text-[12px] tabular-nums text-[#A3A3A3]">
                    {trade.exitTime}
                  </td>

                  <td className="py-2.5 pr-3 text-right text-[12px] tabular-nums text-[#A3A3A3]">
                    {Number.isFinite(trade.entryPrice)
                      ? trade.entryPrice.toFixed(2)
                      : "—"}
                  </td>

                  <td className="py-2.5 pr-3 text-right text-[12px] tabular-nums text-[#A3A3A3]">
                    {Number.isFinite(trade.exitPrice)
                      ? trade.exitPrice.toFixed(2)
                      : "—"}
                  </td>

                  <td
                    className={[
                      "py-2.5 pr-3 text-right text-[12px] font-semibold tabular-nums",
                      pnlClass(trade.netPnl),
                    ].join(" ")}
                  >
                    {Number.isFinite(trade.netPnl)
                      ? `${trade.netPnl >= 0 ? "+" : "−"}${Math.abs(
                          trade.netPnl
                        ).toFixed(2)}`
                      : "—"}
                  </td>

                  <td className="py-2.5 pr-3 text-right text-[11px] tabular-nums">
                    <span className="text-[#10B981]">{trade.buyVotes}</span>
                    <span className="mx-0.5 text-[#A3A3A3]/50">/</span>
                    <span className="text-[#A78BFA]">{trade.sellVotes}</span>
                  </td>

                  <td className="py-2.5 text-[11px] uppercase tracking-wide text-[#A3A3A3]">
                    {exitReasonLabel(trade.exitReason)}
                  </td>
                </tr>
              ))}

              {trades.length === 0 && (
                <tr>
                  <td
                    colSpan={10}
                    className="py-10 text-center text-[13px] text-[#A3A3A3]"
                  >
                    No trades were opened in this run.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-4 border-t border-[rgba(255,255,255,0.08)] pt-3 text-[11.5px] leading-relaxed text-[#A3A3A3]">
          Source: trades.csv. Exit reason END_OF_DATA means the position was
          closed at the last candle because the sample ended — not because a
          target was reached.
        </p>
      </div>

      {/* SIGNAL ANALYSIS */}

      <div className="mt-6">
        <SignalInspector rows={signalRows} stats={stats} />
      </div>
    </div>
  );
}
