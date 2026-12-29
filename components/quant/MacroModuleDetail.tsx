import Link from "next/link";
import { ArrowLeft, ArrowRight, Layers } from "lucide-react";

import EmptyState from "@/components/quant/EmptyState";
import EventReaction from "@/components/quant/EventReaction";
import SectionHeading from "@/components/quant/SectionHeading";
import { moduleIcon } from "@/components/quant/moduleIcons";
import Reveal from "@/components/animations/Reveal";

import type { MacroModule } from "@/data/quant-content";
import { MODULES } from "@/data/quant-content";

/*
 * Template halaman detail modul makro (NFP / CPI / PPI / FOMC).
 *
 * Layout yang sama dipakai keempat modul:
 *   breadcrumb → header → formula → measurements → methodology
 *   → post-release study → empty state → navigasi prev/next
 *
 * Semua isi dijelaskan dari implementasi Python asli;
 * tidak ada hasil analisis event yang dikarang.
 */

const PROJECT_BASE = "/projects/quantitative-research-toolkit";

export default function MacroModuleDetail({
  module,
}: {
  module: MacroModule;
}) {
  const Icon = moduleIcon(module.slug);

  const index = MODULES.findIndex((item) => item.slug === module.slug);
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
          <span className="text-[#F5F5F5]">{module.name}</span>
        </nav>

        {/* HEADER */}

        <header className="mt-8 border-b border-[rgba(255,255,255,0.08)] pb-10">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#202328]">
              <Icon
                aria-hidden="true"
                className="h-6 w-6 text-[#10B981]"
              />
            </span>

            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
                Category A · Macroeconomic Analyst Engines
              </p>

              <h1 className="mt-2 text-3xl font-black uppercase tracking-tight text-[#F5F5F5] md:text-5xl">
                {module.name}
              </h1>

              <code className="mt-3 inline-block text-[12px] text-[#A78BFA]">
                {module.file}
              </code>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-[#A3A3A3]">
            {module.short}
          </p>

          {/* Konsep + tag */}

          <ul className="mt-6 flex flex-wrap gap-2">
            {module.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-[rgba(255,255,255,0.08)] bg-[#202328] px-3 py-1 text-[11px] uppercase tracking-wider text-[#A3A3A3]"
              >
                {tag}
              </li>
            ))}
          </ul>
        </header>

        {/* FORMULA — blok visual inti */}

        <Reveal>
          <div className="mt-10 rounded-xl border border-[rgba(167,139,250,0.25)] bg-[#17191C] p-6 md:p-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A78BFA]">
              Core calculation
            </p>

            <p className="mt-4 overflow-x-auto font-mono text-xl leading-relaxed tracking-tight text-[#F5F5F5] md:text-3xl">
              {module.formula}
            </p>

            <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-[#A3A3A3]">
              Actual values are compared against consensus forecasts, then the
              surprise is standardised against prior releases only — an event
              is never compared to data that had not happened yet.
            </p>
          </div>
        </Reveal>

        {/* MEASUREMENTS */}

        <section className="mt-16">
          <Reveal>
            <SectionHeading
              label="What it measures"
              title="Analytical outputs"
              description="Each field below is computed by the module from its required columns."
            />
          </Reveal>

          <Reveal>
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {module.measures.map((measure, measureIndex) => (
                <li
                  key={measure.label}
                  className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#A78BFA]">
                      {String(measureIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px flex-1 bg-[rgba(255,255,255,0.08)]" />
                  </div>

                  <p className="mt-3 text-[14px] font-semibold text-[#F5F5F5]">
                    {measure.label}
                  </p>

                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#A3A3A3]">
                    {measure.detail}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* METHODOLOGY */}

        <section className="mt-16">
          <Reveal>
            <SectionHeading
              label="Methodology"
              title="How the implementation works"
              description="Steps taken directly from the Python source of this module."
            />
          </Reveal>

          <Reveal>
            <ol className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-5 md:p-6">
              {module.methodology.map((line, stepIndex) => (
                <li
                  key={line}
                  className="flex items-start gap-4 border-b border-[rgba(255,255,255,0.06)] py-4 last:border-b-0 last:pb-0 first:pt-0"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[rgba(16,185,129,0.35)] text-[10px] font-semibold text-[#10B981]">
                    {stepIndex + 1}
                  </span>

                  <p className="text-[13px] leading-relaxed text-[#A3A3A3]">
                    {line}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        {/* REQUIRED COLUMNS */}

        <section className="mt-16">
          <Reveal>
            <SectionHeading
              label="Input contract"
              title="Required columns"
              description="The engine fails loudly when any of these columns is missing from the release file."
            />
          </Reveal>

          <Reveal>
            <ul className="flex flex-wrap gap-2">
              {module.required.map((column) => (
                <li
                  key={column}
                  className="rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#202328] px-3.5 py-2 font-mono text-[12px] text-[#F5F5F5]"
                >
                  {column}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* POST-RELEASE STUDY — rutinitas bersama */}

        <section className="mt-16">
          <Reveal>
            <SectionHeading
              label="Post-release study"
              title="Event reaction methodology"
              description="All four engines share one event-study routine for measuring market behaviour around a release."
            />
          </Reveal>

          <Reveal>
            <EventReaction />
          </Reveal>
        </section>

        {/* EMPTY STATE — dataset belum tersedia */}

        <section className="mt-16">
          <Reveal>
            <EmptyState
              icon={Layers}
              title="No historical event dataset attached"
              description="This engine ships without a release history file, so no event analysis, Z-score table or accuracy figure is shown. Displaying one would mean inventing results. The documentation above states exactly what the module computes and which columns it expects, so a real dataset can be dropped in later without changing this page."
              tags={[
                ...module.required.map((column) => `Expected: ${column}`),
                "Optional: market_time, market_close",
                `Emits: ${module.id}_analysis.csv`,
                `Emits: ${module.id}_market_reaction.csv`,
              ]}
            />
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
