import Link from "next/link";
import { ArrowLeft, ArrowRight, ChartCandlestick, Check } from "lucide-react";

import BacktestDashboard from "@/components/quant/BacktestDashboard";
import PipelineDiagram from "@/components/quant/PipelineDiagram";
import SectionHeading from "@/components/quant/SectionHeading";
import TradingMethods from "@/components/quant/TradingMethods";
import VoteDemo from "@/components/quant/VoteDemo";
import Reveal from "@/components/animations/Reveal";

import {
  LIMITATIONS,
  MODULES,
  NOT_A_PROMISE,
  RISK_RULES,
  TRADING_ENGINE_MODULE,
} from "@/data/quant-content";

/*
 * Halaman detail Quant Trading Engine (Category B).
 *
 * Bagian teknis terpenting: overview, lima metode, simulator
 * voting 3-dari-5, manajemen risiko, dashboard backtest
 * (data CSV asli), dan keterbatasan sampel.
 */

const PROJECT_BASE = "/projects/quantitative-research-toolkit";

export default function TradingEnginePage() {
  const index = MODULES.findIndex(
    (item) => item.slug === TRADING_ENGINE_MODULE.slug
  );
  const prev = index > 0 ? MODULES[index - 1] : null;
  const next =
    index >= 0 && index < MODULES.length - 1
      ? MODULES[index + 1]
      : null;

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <article className="mx-auto max-w-6xl px-6 pb-28 pt-32 md:px-10">
        {/* BREADCRUMB */}

        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#A3A3A3]"
        >
          <Link
            href="/projects"
            className="transition-colors hover:text-[#F5F5F5]"
          >
            Projects
          </Link>
          <span aria-hidden="true" className="text-white/25">
            /
          </span>
          <Link
            href={PROJECT_BASE}
            className="transition-colors hover:text-[#F5F5F5]"
          >
            Toolkit
          </Link>
          <span aria-hidden="true" className="text-white/25">
            /
          </span>
          <span className="text-[#F5F5F5]">
            {TRADING_ENGINE_MODULE.title}
          </span>
        </nav>

        {/* HEADER */}

        <header className="mt-8 border-b border-[rgba(255,255,255,0.08)] pb-10">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[rgba(167,139,250,0.3)] bg-[rgba(167,139,250,0.08)]">
              <ChartCandlestick
                aria-hidden="true"
                className="h-6 w-6 text-[#A78BFA]"
              />
            </span>

            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
                Category B · Market &amp; Trading Analysis
              </p>

              <h1 className="mt-2 text-3xl font-black uppercase tracking-tight text-[#F5F5F5] md:text-5xl">
                {TRADING_ENGINE_MODULE.title}
              </h1>

              <code className="mt-3 inline-block text-[12px] text-[#A78BFA]">
                {TRADING_ENGINE_MODULE.file}
              </code>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#A3A3A3]">
            {TRADING_ENGINE_MODULE.description}
          </p>

          {/* Klarifikasi independensi */}

          <p className="mt-5 flex max-w-2xl items-start gap-2.5 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#17191C] px-4 py-3 text-[13px] leading-relaxed text-[#A3A3A3]">
            <Check
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
            />
            <span>
              <span className="font-semibold text-[#F5F5F5]">
                Independent technical market analysis
              </span>{" "}
              — not an NFP, CPI, PPI, or FOMC prediction module. It processes
              supplied OHLCV candle data; the included sample uses H1 candles.
            </span>
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {TRADING_ENGINE_MODULE.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[rgba(255,255,255,0.08)] bg-[#202328] px-3 py-1 text-[11px] tracking-wide text-[#A3A3A3]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </header>

        {/* OVERVIEW */}

        <section className="mt-16">
          <Reveal>
            <SectionHeading
              label="Overview"
              title="Purpose of the engine"
            />
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-6">
                <p className="text-[15px] leading-relaxed text-[#A3A3A3]">
                  The engine is a rule-based market analysis and backtesting
                  tool: it reads a CSV of OHLCV candles, scores every completed
                  bar with five independent technical methods, and only acts
                  when a majority agrees. There is no prediction model and no
                  curve fitting — the same written rules run from the first
                  candle to the last.
                </p>
              </div>

              <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-6">
                <p className="text-[15px] leading-relaxed text-[#A3A3A3]">
                  Execution is simulated bar-by-bar: signals are computed from
                  a completed candle, orders fill at the next candle&apos;s
                  open, and stop loss, take profit, position size, fees and
                  slippage are all applied before a trade&apos;s net result is
                  recorded. The output — equity curve, trade list and signal
                  history — is what this page renders below.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* TECHNICAL METHODS */}

        <section className="mt-16">
          <Reveal>
            <SectionHeading
              label="Technical Methods"
              title="Five independent methods"
              description="Each method votes on every completed candle, independently of the others."
            />
          </Reveal>

          <Reveal>
            <TradingMethods />
          </Reveal>
        </section>

        {/* VOTING SYSTEM */}

        <section className="mt-16">
          <Reveal>
            <SectionHeading
              label="Voting System"
              title="The 3-of-5 majority rule"
              description="A directional signal exists only when at least three of the five methods agree on the same side. Try the simulator — change any vote and watch the final signal react."
            />
          </Reveal>

          <Reveal>
            <VoteDemo />
          </Reveal>

          <Reveal>
            <div className="mt-6">
              <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
                Signal pipeline
              </p>

              <PipelineDiagram />
            </div>
          </Reveal>
        </section>

        {/* RISK MANAGEMENT */}

        <section className="mt-16">
          <Reveal>
            <SectionHeading
              label="Risk Management"
              title="How each trade is contained"
              description="Rules taken directly from quant_engine.py — constraints of the simulation, not claimed results."
            />
          </Reveal>

          <Reveal>
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {RISK_RULES.map((rule) => (
                <li
                  key={rule.label}
                  className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-5"
                >
                  <p className="text-[13.5px] font-semibold text-[#F5F5F5]">
                    {rule.label}
                  </p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#A3A3A3]">
                    {rule.detail}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* BACKTESTING DASHBOARD */}

        <section className="mt-16">
          <Reveal>
            <SectionHeading
              label="Backtesting Dashboard"
              title="Measured output of this sample"
              description="Every figure is parsed from the engine's own output files at build time — hover the equity curve, read each trade, inspect the votes behind each signal."
            />
          </Reveal>

          <Reveal>
            <BacktestDashboard />
          </Reveal>
        </section>

        {/* LIMITATIONS */}

        <section className="mt-16">
          <Reveal>
            <SectionHeading
              label="Limitations"
              title="What this backtest does not prove"
            />
          </Reveal>

          <Reveal>
            <div className="rounded-xl border border-dashed border-[rgba(255,255,255,0.14)] bg-[#17191C] p-5 md:p-6">
              <ul className="space-y-3">
                {LIMITATIONS.map((line) => (
                  <li
                    key={line}
                    className="flex items-start gap-3 text-[13.5px] leading-relaxed text-[#A3A3A3]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-[#A78BFA]"
                    />
                    {line}
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-[rgba(255,255,255,0.08)] pt-4 text-[13.5px] leading-relaxed text-[#F5F5F5]">
                {NOT_A_PROMISE}
              </p>
            </div>
          </Reveal>
        </section>

        {/* PREV / NEXT + BACK */}

        <nav className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(255,255,255,0.08)] pt-8">
          {prev ? (
            <Link
              href={`${PROJECT_BASE}/${prev.slug}`}
              className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A3A3A3] transition-colors hover:text-[#10B981]"
            >
              <ArrowLeft
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
              />
              {prev.title}
            </Link>
          ) : (
            <span />
          )}

          <Link
            href={PROJECT_BASE}
            className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A3A3A3] transition-colors hover:text-[#F5F5F5]"
          >
            All Modules
          </Link>

          {next ? (
            <Link
              href={`${PROJECT_BASE}/${next.slug}`}
              className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A3A3A3] transition-colors hover:text-[#10B981]"
            >
              {next.title}
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </main>
  );
}
