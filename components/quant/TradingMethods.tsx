import { TRADING_METHODS } from "@/data/quant-content";

/*
 * Lima metode voting Quantitative Trading Engine.
 * Formula diambil dari quant_engine.py — definisi aturan,
 * bukan angka performa.
 */
export default function TradingMethods() {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {TRADING_METHODS.map((method) => (
        <article
          key={method.index}
          className="flex flex-col rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-5"
        >
          <header className="flex items-start gap-3">
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#A78BFA]">
              {method.index}
            </span>

            <div className="min-w-0 flex-1">
              <h3 className="text-[15px] font-semibold text-[#F5F5F5]">
                {method.name}
              </h3>

              <span className="mt-1 inline-block rounded-full border border-[rgba(255,255,255,0.08)] bg-[#202328] px-2 py-0.5 text-[9px] uppercase tracking-wider text-[#A3A3A3]">
                {method.family}
              </span>
            </div>
          </header>

          <code className="mt-4 block overflow-x-auto rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#202328] px-3 py-2 text-[11px] leading-relaxed text-[#A78BFA]">
            {method.formula}
          </code>

          <p className="mt-3 text-[12.5px] leading-relaxed text-[#A3A3A3]">
            {method.detail}
          </p>
        </article>
      ))}

      {/* Kartu aturan threshold — state aktif (emerald) */}

      <article className="flex flex-col justify-center rounded-xl border border-[rgba(16,185,129,0.35)] bg-[rgba(16,185,129,0.06)] p-5">
        <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#10B981]">
          Agreement rule
        </p>

        <p className="mt-2 text-lg font-bold text-[#F5F5F5]">
          3 of 5 votes
        </p>

        <p className="mt-2 text-[12.5px] leading-relaxed text-[#A3A3A3]">
          Each method votes independently on every completed candle. A side
          must reach the threshold before the bar receives a directional
          signal — otherwise it stays neutral and no order is considered.
        </p>
      </article>
    </div>
  );
}
