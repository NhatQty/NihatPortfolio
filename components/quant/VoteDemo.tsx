"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";

import { TRADING_METHODS } from "@/data/quant-content";
import { TOTAL_METHODS, VOTE_THRESHOLD } from "@/data/quant-types";

/*
 * Visualisasi interaktif mekanisme voting 3-dari-5.
 *
 * Klik setiap baris metode untuk mengubah vote:
 *   BUY → SELL → NEUTRAL → BUY …
 *
 * Sinyal akhir hanya muncul ketika salah satu sisi mencapai
 * VOTE_THRESHOLD; selain itu bar tetap NEUTRAL.
 *
 * Warna: BUY emerald (interaksi/aktif), SELL ungu (indikator
 * kuantitatif), NEUTRAL abu (informasi sekunder).
 */

type Vote = 1 | 0 | -1;

/* Default meniru vote trade pertama pada sampel asli:
   VWAP SELL, Z-Score BUY, Std BUY, ATR BUY, SMA NEUTRAL. */
const DEFAULT_VOTES: Vote[] = [1, 1, 1, 0, -1];

const VOTE_LABEL: Record<Vote, string> = {
  1: "BUY",
  0: "NEUTRAL",
  "-1": "SELL",
};

const VOTE_CLASS: Record<Vote, string> = {
  1: "border-[rgba(16,185,129,0.4)] bg-[rgba(16,185,129,0.12)] text-[#10B981]",
  0: "border-[rgba(255,255,255,0.08)] bg-[#202328] text-[#A3A3A3]",
  "-1": "border-[rgba(167,139,250,0.4)] bg-[rgba(167,139,250,0.12)] text-[#A78BFA]",
};

function nextVote(current: Vote): Vote {
  if (current === 1) return -1;
  if (current === -1) return 0;
  return 1;
}

export default function VoteDemo() {
  const [votes, setVotes] = useState<Vote[]>(DEFAULT_VOTES);

  const buyVotes = votes.filter((vote) => vote === 1).length;
  const sellVotes = votes.filter((vote) => vote === -1).length;

  const buyReached = buyVotes >= VOTE_THRESHOLD;
  const sellReached = sellVotes >= VOTE_THRESHOLD;

  const signal: "BUY" | "SELL" | "NEUTRAL" = buyReached
    ? "BUY"
    : sellReached
      ? "SELL"
      : "NEUTRAL";

  const signalClass =
    signal === "BUY"
      ? "border-[rgba(16,185,129,0.45)] bg-[rgba(16,185,129,0.12)] text-[#10B981]"
      : signal === "SELL"
        ? "border-[rgba(167,139,250,0.45)] bg-[rgba(167,139,250,0.12)] text-[#A78BFA]"
        : "border-[rgba(255,255,255,0.1)] bg-[#202328] text-[#A3A3A3]";

  return (
    <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-5 md:p-6">
      {/* HEADER */}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
            Voting simulator
          </p>
          <p className="mt-1.5 text-[12px] text-[#A3A3A3]">
            Click a method to cycle its vote — BUY → SELL → NEUTRAL
          </p>
        </div>

        <button
          type="button"
          onClick={() => setVotes(DEFAULT_VOTES)}
          className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.08)] bg-[#202328] px-3.5 py-1.5 text-[10px] uppercase tracking-wider text-[#A3A3A3] transition-colors hover:border-[rgba(16,185,129,0.4)] hover:text-[#10B981]"
        >
          <RotateCcw aria-hidden="true" className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* COUNTER + BAR */}

      <div className="mt-5 grid grid-cols-2 gap-3">
        {(
          [
            { label: "BUY votes", count: buyVotes, color: "#10B981" },
            { label: "SELL votes", count: sellVotes, color: "#A78BFA" },
          ] as const
        ).map((side) => (
          <div
            key={side.label}
            className="rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#202328] p-3.5"
          >
            <div className="flex items-baseline justify-between">
              <p className="text-[10px] uppercase tracking-wider text-[#A3A3A3]">
                {side.label}
              </p>

              <p
                className="text-lg font-bold tabular-nums"
                style={{ color: side.color }}
              >
                {side.count}
                <span className="text-[11px] font-medium text-[#A3A3A3]">
                  /{TOTAL_METHODS}
                </span>
              </p>
            </div>

            {/* Track dengan penanda threshold */}

            <div className="relative mt-2.5 h-1.5 overflow-hidden rounded-full bg-[rgba(255,255,255,0.06)]">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ backgroundColor: side.color }}
                animate={{
                  width: `${(side.count / TOTAL_METHODS) * 100}%`,
                }}
                transition={{
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              {/* Penanda 3/5 */}

              <span
                className="absolute inset-y-0 w-px bg-[#F5F5F5]/30"
                style={{
                  left: `${(VOTE_THRESHOLD / TOTAL_METHODS) * 100}%`,
                }}
              />
            </div>

            <p className="mt-2 text-[10px] tracking-wide text-[#A3A3A3]">
              threshold {VOTE_THRESHOLD} of {TOTAL_METHODS}
            </p>
          </div>
        ))}
      </div>

      {/* FINAL SIGNAL */}

      <div
        className={[
          "mt-3 flex items-center justify-between rounded-lg border px-4 py-3 transition-colors duration-300",
          signalClass,
        ].join(" ")}
      >
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] opacity-80">
            Final signal
          </p>

          <motion.p
            key={signal}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="text-xl font-black tracking-tight"
          >
            {signal === "NEUTRAL"
              ? "NEUTRAL — NO SIGNAL"
              : `${signal} SIGNAL`}
          </motion.p>
        </div>

        <p className="max-w-[15rem] text-right text-[11px] leading-snug opacity-80">
          {signal === "NEUTRAL"
            ? `Neither side reached ${VOTE_THRESHOLD} votes — the bar stays neutral and no order is considered.`
            : `Reached ${VOTE_THRESHOLD} of ${TOTAL_METHODS} votes — the order would fill at the next candle's open.`}
        </p>
      </div>

      {/* DAFTAR METODE */}

      <ul className="mt-4 space-y-2">
        {TRADING_METHODS.map((method, index) => {
          const vote = votes[index];
          const isThresholdSide =
            (vote === 1 && buyReached) || (vote === -1 && sellReached);

          return (
            <li key={method.index}>
              <button
                type="button"
                onClick={() =>
                  setVotes((current) =>
                    current.map((value, position) =>
                      position === index ? nextVote(value) : value
                    )
                  )
                }
                aria-label={`${method.name}: ${VOTE_LABEL[vote]}. Click to change.`}
                className={[
                  "flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left transition-all duration-200",
                  isThresholdSide
                    ? "border-[rgba(255,255,255,0.14)] bg-[#202328]"
                    : "border-[rgba(255,255,255,0.08)] bg-[#202328]/60",
                  "hover:border-[rgba(16,185,129,0.35)]",
                ].join(" ")}
              >
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#A3A3A3]">
                  {method.index}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-medium text-[#F5F5F5]">
                    {method.name}
                  </span>
                  <span className="block truncate text-[11px] text-[#A3A3A3]">
                    {method.formula}
                  </span>
                </span>

                <motion.span
                  key={vote}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2 }}
                  className={[
                    "shrink-0 rounded-md border px-2.5 py-1 text-[10px] font-semibold tracking-wider",
                    VOTE_CLASS[vote],
                  ].join(" ")}
                >
                  {VOTE_LABEL[vote]}
                </motion.span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* LEGEND */}

      <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-[rgba(255,255,255,0.08)] pt-4 text-[10px] uppercase tracking-wider text-[#A3A3A3]">
        <li className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#10B981]" />
          Buy vote
        </li>
        <li className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#A78BFA]" />
          Sell vote
        </li>
        <li className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#A3A3A3]" />
          Neutral
        </li>
        <li className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#F5F5F5]/40" />
          Threshold marker (3/5)
        </li>
      </ul>
    </div>
  );
}
