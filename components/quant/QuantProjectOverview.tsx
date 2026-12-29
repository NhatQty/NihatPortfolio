import Link from "next/link";
import { ArrowUpRight, ChartCandlestick, Check } from "lucide-react";

import ModuleCard from "@/components/quant/ModuleCard";
import SectionHeading from "@/components/quant/SectionHeading";
import {
  INDEPENDENCE_NOTE,
  MACRO_MODULES,
  SOURCE_FILES,
  TRADING_ENGINE_MODULE,
} from "@/data/quant-content";
import { getDatasetInfo } from "@/data/quant";
import Reveal from "@/components/animations/Reveal";

/*
 * Halaman overview proyek "Quantitative Research Toolkit".
 *
 * struktur:
 *   Hero
 *   Category A — 4 kartu modul makro
 *   Category B — kartu Quant Trading Engine (ditekankan)
 *   Catatan independensi + source code
 */

const PROJECT_BASE = "/projects/quantitative-research-toolkit";

export default function QuantProjectOverview() {
  const dataset = getDatasetInfo();

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <article className="mx-auto max-w-6xl px-6 pb-28 pt-36 md:px-10">
        {/* BACK */}

        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[#A3A3A3] transition-colors hover:text-[#F5F5F5]"
        >
          <span aria-hidden="true">&#8592;</span>
          Back to Projects
        </Link>

        {/* HERO */}

        <header className="mt-14 border-b border-[rgba(255,255,255,0.08)] pb-12">
          <div className="mb-6 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
            <span className="text-2xl font-black leading-none text-white/15">
              01
            </span>

            <span className="h-px w-8 bg-white/20" />

            <span>Quantitative Finance</span>
          </div>

          <h1 className="text-4xl font-black uppercase tracking-tight text-[#F5F5F5] md:text-6xl">
            Quantitative Research Toolkit
          </h1>

          <p className="mt-5 max-w-2xl text-lg text-[#A3A3A3]">
            Python-based research toolkit for macroeconomic event
            analysis and systematic trading strategy development.
          </p>

          <ul className="mt-7 flex flex-wrap gap-2">
            {["Python", "Pandas", "NumPy", "Quantitative Analysis"].map(
              (tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[rgba(255,255,255,0.08)] bg-[#202328] px-3.5 py-1.5 text-[11px] uppercase tracking-wider text-[#A3A3A3]"
                >
                  {tech}
                </li>
              )
            )}
          </ul>

          {/* Dataset stats — dari file output */}

          <ul className="mt-6 flex flex-wrap gap-2.5">
            <li className="rounded-lg border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.06)] px-3.5 py-2 text-[11px] uppercase tracking-wider text-[#A3A3A3]">
              Sample{" "}
              <span className="ml-1 font-semibold text-[#10B981]">
                {dataset.bars} hourly candles
              </span>
            </li>

            <li className="rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#17191C] px-3.5 py-2 text-[11px] uppercase tracking-wider text-[#A3A3A3]">
              Period{" "}
              <span className="ml-1 font-semibold text-[#F5F5F5]">
                {dataset.startDate} → {dataset.endDate}
              </span>
            </li>

            <li className="rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#17191C] px-3.5 py-2 text-[11px] uppercase tracking-wider text-[#A3A3A3]">
              Trades{" "}
              <span className="ml-1 font-semibold text-[#F5F5F5]">
                {dataset.trades}
              </span>
            </li>

            <li className="rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#17191C] px-3.5 py-2 text-[11px] uppercase tracking-wider text-[#A3A3A3]">
              Event datasets{" "}
              <span className="ml-1 font-semibold text-[#A3A3A3]">
                none attached
              </span>
            </li>
          </ul>
        </header>

        {/* ============================================
            CATEGORY A — MACROECONOMIC ANALYST ENGINES
            ============================================ */}

        <section className="mt-16">
          <Reveal>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
              <SectionHeading
                label="Category A"
                title="Macroeconomic Analyst Engines"
                description="Four independent event-study modules. Each one structures a release as surprise, score and historical Z-score."
              />
            </div>
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {MACRO_MODULES.map((module) => (
                <ModuleCard
                  key={module.slug}
                  module={module}
                  href={`${PROJECT_BASE}/${module.slug}`}
                />
              ))}
            </div>
          </Reveal>
        </section>

        {/* ============================================
            CATEGORY B — MARKET & TRADING ANALYSIS
            ============================================ */}

        <section className="mt-14">
          <Reveal>
            <SectionHeading
              label="Category B"
              title="Market & Trading Analysis"
              description="Technical market analysis on supplied OHLCV candle data — separate from the macroeconomic event work."
            />
          </Reveal>

          <Reveal>
            <Link
              href={`${PROJECT_BASE}/${TRADING_ENGINE_MODULE.slug}`}
              className="group block rounded-xl border border-[rgba(167,139,250,0.28)] bg-[#202328] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(167,139,250,0.55)] md:p-8"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_auto]">
                {/* ISI UTAMA */}

                <div className="min-w-0">
                  <div className="flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-[rgba(167,139,250,0.3)] bg-[rgba(167,139,250,0.08)]">
                      <ChartCandlestick
                        aria-hidden="true"
                        className="h-6 w-6 text-[#A78BFA]"
                      />
                    </span>

                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A78BFA]">
                        Featured module
                      </p>
                      <span className="text-[10px] font-semibold tracking-[0.2em] text-[#A3A3A3]">
                        {TRADING_ENGINE_MODULE.file}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#F5F5F5]">
                    {TRADING_ENGINE_MODULE.title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#A3A3A3]">
                    {TRADING_ENGINE_MODULE.description}
                  </p>

                  {/* Klarifikasi independensi — wajib jelas */}

                  <p className="mt-4 flex items-start gap-2.5 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#17191C] px-4 py-3 text-[12px] leading-relaxed text-[#A3A3A3]">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#10B981]"
                    />
                    <span>
                      <span className="font-semibold text-[#F5F5F5]">
                        Independent technical market analysis
                      </span>{" "}
                      — not an NFP, CPI, PPI, or FOMC prediction module. It
                      processes supplied OHLCV candle data; the included sample
                      uses H1 candles.
                    </span>
                  </p>

                  {/* TAG */}

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {TRADING_ENGINE_MODULE.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-[rgba(255,255,255,0.08)] bg-[#17191C] px-3 py-1 text-[11px] tracking-wide text-[#A3A3A3] transition-colors duration-300 group-hover:border-[rgba(167,139,250,0.35)] group-hover:text-[#F5F5F5]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* RAIL STATS */}

                <div className="flex flex-row flex-wrap gap-3 lg:w-56 lg:flex-col">
                  {[
                    { value: "5", label: "technical methods" },
                    { value: "3 / 5", label: "vote threshold" },
                    { value: "H1", label: "sample candles" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="flex-1 rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#17191C] px-4 py-3"
                    >
                      <p className="text-lg font-bold text-[#A78BFA]">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-wider text-[#A3A3A3]">
                        {stat.label}
                      </p>
                    </div>
                  ))}

                  <span className="inline-flex items-center gap-2 self-start text-[11px] font-medium uppercase tracking-[0.22em] text-[#A3A3A3] transition-colors duration-300 group-hover:text-[#10B981] lg:mt-1">
                    Explore Module
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        </section>

        {/* INDEPENDENCE NOTE */}

        <Reveal>
          <p className="mt-10 border-l-2 border-[#10B981] bg-[#17191C] py-4 pl-4 pr-4 text-[13px] leading-relaxed text-[#A3A3A3]">
            {INDEPENDENCE_NOTE}
          </p>
        </Reveal>

        {/* SOURCE CODE */}

        <section className="mt-16">
          <Reveal>
            <SectionHeading
              label="Source Code"
              title="Python sources & output files"
              description="Every module page renders the files the engines write — replacing them regenerates each figure shown."
            />
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {SOURCE_FILES.map((group) => (
                <div
                  key={group.group}
                  className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-5"
                >
                  <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#A3A3A3]">
                    {group.group}
                  </p>

                  <ul className="mt-3 space-y-2">
                    {group.files.map((file) => (
                      <li
                        key={file}
                        className="flex items-center gap-2.5 text-[12px] text-[#A3A3A3]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 shrink-0 rounded-full bg-[#A78BFA]"
                        />
                        <code className="break-all text-[#F5F5F5]/80">
                          {file}
                        </code>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          {/* GitHub placeholder — tidak ada URL yang dikarang */}

          <Reveal>
            <div className="mt-5 rounded-xl border border-dashed border-[rgba(255,255,255,0.14)] bg-[#17191C] p-5 md:p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#F5F5F5]">
                    GitHub repository — not configured
                  </p>
                  <p className="mt-1 max-w-xl text-[12px] leading-relaxed text-[#A3A3A3]">
                    No public repository URL has been set for this project, so
                    no link is shown rather than inventing one. Add a{" "}
                    <code className="rounded bg-[#202328] px-1 py-0.5 text-[#A3A3A3]">
                      githubUrl
                    </code>{" "}
                    to the project entry once the repository exists.
                  </p>
                </div>

                <span
                  aria-disabled="true"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[rgba(255,255,255,0.12)] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A3A3A3]"
                >
                  View on GitHub{" "}
                  <span aria-hidden="true">&#8594;</span>
                </span>
              </div>
            </div>
          </Reveal>
        </section>

        {/* FOOTER NAV */}

        <div className="mt-20 border-t border-[rgba(255,255,255,0.08)] pt-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[#A3A3A3] transition-colors hover:text-[#F5F5F5]"
          >
            <span aria-hidden="true">&#8592;</span>
            Back to Projects
          </Link>
        </div>
      </article>
    </main>
  );
}
