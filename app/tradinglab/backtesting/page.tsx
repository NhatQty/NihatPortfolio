"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CircleDot,
  Database,
  Eye,
  FileText,
  FlaskConical,
  History,
  Percent,
  Play,
  Repeat,
  Scale,
  ShieldAlert,
  Sigma,
  TrendingDown,
} from "lucide-react";
import { motion } from "framer-motion";

import FlowButton from "@/components/ui/FlowButton";

/* =========================================================
   METRICS
======================================================== */

const metrics = [
  {
    icon: BarChart3,
    name: "Net Profit",
    description:
      "Total result after costs. Absolute profit means nothing without drawdown and exposure context.",
  },
  {
    icon: Percent,
    name: "Win Rate",
    description:
      "Percentage of winning trades. Meaningful only when paired with the average win/loss ratio.",
  },
  {
    icon: Scale,
    name: "Profit Factor",
    description:
      "Gross profit divided by gross loss. Values above 1.5 are commonly considered worth studying.",
  },
  {
    icon: TrendingDown,
    name: "Max Drawdown",
    description:
      "Largest peak-to-valley decline. Defines the worst historical pain a trader had to endure.",
  },
  {
    icon: Sigma,
    name: "Expectancy",
    description:
      "Average expected value per trade. Positive expectancy is the mathematical core of an edge.",
  },
  {
    icon: History,
    name: "Trade Count",
    description:
      "Sample size. A result built on ten trades is an anecdote, not statistical evidence.",
  },
];

/* =========================================================
   BIAS TRAPS
======================================================== */

const biasTraps = [
  {
    icon: FlaskConical,
    title: "Overfitting",
    description:
      "Tuning parameters until the curve looks perfect on history. The strategy memorizes the past instead of learning the market.",
  },
  {
    icon: Database,
    title: "Survivorship Bias",
    description:
      "Testing only on assets that still exist today silently removes every failure that would have destroyed the strategy.",
  },
  {
    icon: Eye,
    title: "Lookahead Bias",
    description:
      "Using information during simulation that would not have been available at decision time in real trading.",
  },
  {
    icon: ShieldAlert,
    title: "Curve Fitting",
    description:
      "Rules so specific they describe one historical episode. Robust rules should survive small parameter changes.",
  },
];

/* =========================================================
   WORKFLOW
======================================================== */

const workflow = [
  {
    number: "01",
    title: "Define",
    subtitle: "Explicit Rules",
    description:
      "Write entry, exit, and risk rules precisely enough that two people would trade them identically.",
    icon: FileText,
  },
  {
    number: "02",
    title: "Prepare",
    subtitle: "Historical Data",
    description:
      "Collect clean price data including spread and realistic transaction costs.",
    icon: Database,
  },
  {
    number: "03",
    title: "Simulate",
    subtitle: "Bar-by-bar Replay",
    description:
      "Replay history one bar at a time, deciding only with information available at that moment.",
    icon: Play,
  },
  {
    number: "04",
    title: "Measure",
    subtitle: "Metrics & Reports",
    description:
      "Evaluate expectancy, drawdown, and profit factor across the full sample of trades.",
    icon: BarChart3,
  },
  {
    number: "05",
    title: "Stress Test",
    subtitle: "Monte Carlo & Walk Forward",
    description:
      "Shuffle and resample trades to see how fragile the equity curve really is.",
    icon: Repeat,
  },
  {
    number: "06",
    title: "Document",
    subtitle: "Verdict & Notes",
    description:
      "Record the verdict honestly. A failed test that prevents live losses is a success.",
    icon: FileText,
  },
];

/* =========================================================
   PAGE
======================================================== */

export default function BacktestingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      {/* =====================================================
          BACKGROUND
      ====================================================== */}

      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute left-1/2 top-[-300px] h-[650px] w-[900px] -translate-x-1/2 rounded-full bg-white/[0.05] blur-[150px]" />

        <div
          className="
            absolute inset-0 opacity-[0.025]
            [background-image:linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)]
            [background-size:60px_60px]
          "
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 md:px-10 lg:px-12">
        {/* =====================================================
            NAVIGATION
        ====================================================== */}

        <motion.header
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="pt-8"
        >
          <FlowButton
            text="Back to Trading Lab"
            href="/#trading-lab"
            variant="dark"
          />
        </motion.header>

        {/* =====================================================
            HERO
        ====================================================== */}

        <section className="relative pt-28 md:pt-36">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-5xl"
          >
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/5 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.45)]" />
                In Progress
              </span>

              <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-zinc-700">
                TRADING LAB / 03
              </span>
            </div>

            <h1 className="mt-8 text-5xl font-bold tracking-[-0.04em] md:text-7xl lg:text-8xl">
              Backtesting.
              <span className="block text-zinc-600">
                History as evidence.
              </span>
            </h1>

            <p className="mt-8 max-w-3xl text-lg leading-9 text-zinc-400 md:text-xl">
              A strategy is only a hypothesis until it has been replayed
              against real historical data — bar by bar, cost by cost — to
              measure whether the idea actually holds up.
            </p>
          </motion.div>

          {/* HERO STATS */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="
              mt-16 grid
              overflow-hidden
              rounded-2xl
              border border-zinc-800
              bg-zinc-950
              sm:grid-cols-3
            "
          >
            <div className="border-b border-zinc-800 p-6 sm:border-b-0 sm:border-r">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-700">
                Focus
              </p>

              <p className="mt-3 font-semibold text-zinc-200">
                Historical Validation
              </p>
            </div>

            <div className="border-b border-zinc-800 p-6 sm:border-b-0 sm:border-r">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-700">
                Approach
              </p>

              <p className="mt-3 font-semibold text-zinc-200">
                Statistical Evaluation
              </p>
            </div>

            <div className="p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-700">
                Current Stage
              </p>

              <p className="mt-3 font-semibold text-emerald-400">
                Building Engine
              </p>
            </div>
          </motion.div>
        </section>

        {/* =====================================================
            SECTION 01
        ====================================================== */}

        <section className="mt-36">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-500">
                01 / The Point
              </p>

              <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
                Backtesting replaces opinion with evidence.
              </h2>
            </div>

            <div>
              <p className="text-lg leading-9 text-zinc-400">
                Without testing, a strategy is just a story about the
                future told with confidence.
                <span className="text-zinc-200">
                  {" "}
                  Backtesting is the discipline of asking what would have
                  happened.
                </span>
              </p>

              <p className="mt-6 text-lg leading-9 text-zinc-500">
                The simulation replays historical price data one bar at a
                time under explicit rules, applying realistic spread and
                costs, and records every hypothetical trade. The output is
                not a prediction — it is a distribution of outcomes that can
                be measured, stress-tested, and compared.
              </p>

              <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
                <div className="flex items-start gap-4">
                  <History className="mt-1 h-5 w-5 shrink-0 text-emerald-500" />

                  <div>
                    <p className="font-semibold text-zinc-200">
                      Core Question
                    </p>

                    <p className="mt-2 leading-7 text-zinc-500">
                      &quot;Does this set of rules produce a positive,
                      robust edge across enough historical trades — or does
                      it only look good on the chart I picked it
                      from?&quot;
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            SECTION 02 — PIPELINE
        ====================================================== */}

        <section className="mt-36">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-500">
              02 / Pipeline
            </p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
              From written rules to measured evidence.
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-500">
              Every test follows the same pipeline. Skipping a step usually
              shows up later as an unexplainable live result.
            </p>
          </div>

          <div className="mt-12 grid gap-3 md:grid-cols-5">
            {[
              {
                icon: FileText,
                title: "RULES",
                text: "Written Explicitly",
              },
              {
                icon: Database,
                title: "DATA",
                text: "Clean History",
              },
              {
                icon: Play,
                title: "SIMULATE",
                text: "Bar by Bar",
              },
              {
                icon: BarChart3,
                title: "MEASURE",
                text: "Metrics",
              },
              {
                icon: Repeat,
                title: "REVIEW",
                text: "Stress Test",
              },
            ].map((item, index, array) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-center gap-3 md:block"
                >
                  <div className="relative flex-1 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
                    <Icon className="h-5 w-5 text-emerald-500" />

                    <p className="mt-5 text-xs font-bold tracking-[0.2em] text-zinc-300">
                      {item.title}
                    </p>

                    <p className="mt-2 text-xs text-zinc-600">
                      {item.text}
                    </p>
                  </div>

                  {index < array.length - 1 && (
                    <ArrowRight className="hidden h-4 w-4 shrink-0 text-zinc-800 md:mx-auto md:mt-[-55px] md:block" />
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* =====================================================
            SECTION 03 — METRICS
        ====================================================== */}

        <section className="mt-36">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-500">
              03 / Metrics
            </p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
              Six numbers that tell the truth.
            </h2>

            <p className="mt-5 text-lg leading-8 text-zinc-500">
              No single metric is decisive. Each one answers a different
              question, and they only mean something when read together.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {metrics.map((metric, index) => {
              const Icon = metric.icon;

              return (
                <motion.div
                  key={metric.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className="rounded-3xl border border-zinc-800 bg-zinc-950 p-8"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/5">
                      <Icon className="h-5 w-5 text-emerald-500" />
                    </div>

                    <span className="font-mono text-xs text-emerald-500/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {metric.name}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-500">
                    {metric.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* =====================================================
            SECTION 04 — BIAS TRAPS
        ====================================================== */}

        <section className="mt-36">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-500">
              04 / Bias Traps
            </p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
              Most backtests fail before they run.
            </h2>

            <p className="mt-5 text-lg leading-8 text-zinc-500">
              These four traps quietly inflate results. Recognizing them is
              more important than any optimization technique.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {biasTraps.map((trap) => {
              const Icon = trap.icon;

              return (
                <motion.div
                  key={trap.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="
                    rounded-3xl border border-red-500/15
                    bg-red-500/[0.025]
                    p-8
                  "
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/5">
                      <Icon className="h-5 w-5 text-red-400" />
                    </div>

                    <AlertTriangle className="ml-auto h-4 w-4 text-red-500/40" />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">
                    {trap.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-500">
                    {trap.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* =====================================================
            SECTION 05 — WORKFLOW
        ====================================================== */}

        <section className="mt-36">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-500">
              05 / Workflow
            </p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
              Every test runs the same way.
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-500">
              A repeatable process keeps results comparable between
              strategies and versions.
            </p>
          </div>

          <div className="mt-14">
            {workflow.map((item) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5 }}
                  className="
                    relative grid gap-5
                    border-b border-zinc-900
                    py-8
                    md:grid-cols-[80px_220px_1fr_50px]
                    md:items-center
                  "
                >
                  <span className="font-mono text-sm text-emerald-500/50">
                    {item.number}
                  </span>

                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950">
                      <Icon className="h-4 w-4 text-emerald-500" />
                    </div>

                    <div>
                      <p className="font-semibold text-zinc-200">
                        {item.title}
                      </p>

                      <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-zinc-700">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-7 text-zinc-500">
                    {item.description}
                  </p>

                  <ArrowRight className="hidden h-4 w-4 text-zinc-800 md:block" />
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* =====================================================
            SECTION 06 — DECISION FRAMEWORK
        ====================================================== */}

        <section className="mt-36">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-emerald-500">
              06 / Decision Framework
            </p>

            <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
              Pass forward. Fail backward.
            </h2>

            <p className="mt-5 text-lg leading-8 text-zinc-500">
              The verdict of a backtest is binary on purpose. Either the
              evidence supports moving forward, or the idea returns to
              research.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950">
            <div className="grid md:grid-cols-2">
              <div className="border-b border-zinc-800 p-7 md:border-b-0 md:border-r md:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/5">
                  <CircleDot className="h-5 w-5 text-green-400" />
                </div>

                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.3em] text-green-400">
                  If it passes
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  Forward to development.
                </h3>

                <p className="mt-4 leading-8 text-zinc-500">
                  Positive expectancy, survivable drawdown, and robustness
                  under resampling earn the strategy a place in the
                  development stage — first on demo, never straight to
                  live.
                </p>

                <Link
                  href="/tradinglab/strategy-development"
                  className="
                    mt-7 inline-flex items-center gap-2
                    text-xs font-semibold
                    uppercase tracking-[0.2em]
                    text-zinc-500
                    transition-colors
                    hover:text-emerald-400
                  "
                >
                  Strategy Development
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="p-7 md:p-10">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/5">
                  <ArrowDown className="h-5 w-5 text-red-400" />
                </div>

                <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.3em] text-red-400">
                  If it fails
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  Back to research.
                </h3>

                <p className="mt-4 leading-8 text-zinc-500">
                  A failed backtest is cheap tuition. The hypothesis returns
                  to the research stage with new data about why it broke —
                  long before real money finds out the same lesson.
                </p>

                <Link
                  href="/tradinglab/strategy-research"
                  className="
                    mt-7 inline-flex items-center gap-2
                    text-xs font-semibold
                    uppercase tracking-[0.2em]
                    text-zinc-500
                    transition-colors
                    hover:text-emerald-400
                  "
                >
                  Strategy Research
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            FOOTER
        ====================================================== */}

        <footer className="mt-28 border-t border-zinc-900 py-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-700">
                Trading Lab / Backtesting
              </p>

              <p className="mt-2 text-sm text-zinc-600">
                Historical validation & statistical evaluation of trading
                ideas.
              </p>
            </div>

            <Link
              href="/#trading-lab"
              className="
                inline-flex items-center gap-2
                text-xs font-semibold
                uppercase tracking-[0.2em]
                text-zinc-600
                transition-colors
                hover:text-emerald-400
              "
            >
              Trading Lab
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
