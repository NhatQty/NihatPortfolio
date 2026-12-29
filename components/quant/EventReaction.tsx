import { Check, Info } from "lucide-react";

import {
  REACTION_CALCULATED,
  REACTION_METHOD,
  REACTION_WINDOWS,
} from "@/data/quant-content";

/*
 * Penjelasan event_reaction() — rutinitas bersama keempat
 * modul makro.
 *
 * Dipisah tegas antara YANG SUDAH DIHITUNG oleh kode
 * (implemented) dan TEMUAN EMPIRIS (findings) yang memang
 * belum tersedia — supaya metodologi tidak terbaca sebagai
 * hasil riset. Angka jendela (5/15/30/60/120 menit) memakai
 * ungu sebagai indikator kuantitatif.
 */
export default function EventReaction() {
  return (
    <div>
      <p className="max-w-3xl text-[15px] leading-relaxed text-[#A3A3A3]">
        Every macro engine shares one post-release study routine,{" "}
        <code className="rounded bg-[#202328] px-1.5 py-0.5 text-[13px] text-[#A78BFA]">
          event_reaction()
        </code>
        . It measures how price behaved after a release across five fixed
        windows, plus how volatile the market was before and after the event.
      </p>

      {/* Jendela pengukuran */}

      <div className="mt-6">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
          Measurement windows
        </p>

        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {REACTION_WINDOWS.map((window) => (
            <li
              key={window.minutes}
              className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-4"
            >
              <p className="text-xl font-bold text-[#A78BFA]">
                {window.minutes}
                <span className="ml-0.5 text-xs font-medium text-[#A3A3A3]">
                  min
                </span>
              </p>

              <code className="mt-1.5 block text-[10px] leading-tight text-[#A3A3A3]">
                {window.column}
              </code>
            </li>
          ))}
        </ul>
      </div>

      {/* Dua kolom: implemented vs findings */}

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Implemented */}

        <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-5 md:p-6">
          <div className="flex items-center gap-2.5 border-b border-[rgba(255,255,255,0.08)] pb-3">
            <Check
              aria-hidden="true"
              className="h-4 w-4 text-[#10B981]"
            />
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
              Implemented in code
            </p>
          </div>

          <ul className="mt-4 space-y-4">
            {REACTION_CALCULATED.map((item) => (
              <li key={item.label}>
                <p className="text-[13.5px] font-medium text-[#F5F5F5]">
                  {item.label}
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#A3A3A3]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-t border-[rgba(255,255,255,0.08)] pt-4 text-[11.5px] leading-relaxed text-[#A3A3A3]">
            These are definitions the code executes. They describe the
            measurement, not any observed market outcome.
          </p>
        </div>

        {/* Findings — empty state */}

        <div className="rounded-xl border border-dashed border-[rgba(255,255,255,0.14)] bg-[#17191C] p-5 md:p-6">
          <div className="flex items-center gap-2.5 border-b border-[rgba(255,255,255,0.08)] pb-3">
            <Info
              aria-hidden="true"
              className="h-4 w-4 text-[#A3A3A3]"
            />
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
              Empirical findings
            </p>
          </div>

          <div className="mt-4 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#202328] px-4 py-8 text-center">
            <p className="text-sm font-medium text-[#A3A3A3]">
              Not available
            </p>
            <p className="mx-auto mt-2 max-w-sm text-[12px] leading-relaxed text-[#A3A3A3]">
              No release history file is bundled with this project, so there
              are no cumulative returns or volatility figures to report.
            </p>
          </div>

          <ul className="mt-4 space-y-2">
            {[
              "No CAR_0_{m}m_pct values are displayed",
              "No pre / post volatility comparison is displayed",
              "No win rate or directional accuracy is claimed",
            ].map((line) => (
              <li
                key={line}
                className="flex items-start gap-2.5 text-[12px] leading-relaxed text-[#A3A3A3]"
              >
                <span
                  aria-hidden="true"
                  className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#A3A3A3]/60"
                />
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Metodologi umum */}

      <div className="mt-5 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-5 md:p-6">
        <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
          How the routine works
        </p>

        <ul className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
          {REACTION_METHOD.map((line) => (
            <li
              key={line}
              className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#A3A3A3]"
            >
              <span
                aria-hidden="true"
                className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#A78BFA]"
              />
              {line}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
