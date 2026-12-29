export type Project = {
  id: string;
  number: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  image: string;

  /* Detail page fields */
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  process: string;
  challenges: string;
  result: string;
  screenshots: string[];
  liveUrl?: string;
  githubUrl?: string;
};

export const projects: Project[] = [
  {
    id: "quantitative-research-toolkit",
    number: "01",
    title: "Quantitative Research Toolkit",
    description:
      "Python-based research toolkit for macroeconomic event analysis and systematic trading strategy development.",
    category: "Quantitative Finance",
    technologies: ["Python", "Pandas", "NumPy", "Quantitative Analysis"],
    image: "/projects/quantitative-research-toolkit.svg",

    overview:
      "A Python research toolkit built from two independent parts: four macroeconomic analyst engines (NFP, CPI, PPI, FOMC) that structure release surprises and prior-only Z-scores, and a quantitative trading engine that scores five technical methods per candle and trades only on an agreed majority.",
    problem:
      "Macro releases arrive as raw numbers without context, and trading rules tend to be judged on anecdotes instead of measured output. Both need a repeatable pipeline: one that standardises events against their own history, and one that turns a written rule set into an auditable backtest.",
    solution:
      "Four event-study modules compute actual-minus-forecast surprises and expanding Z-scores from prior events only, while quant_engine.py runs a CSV-in, report-out backtest with ATR-based risk, fees, slippage and conservative same-candle stop handling. Every figure on the detail page is parsed from the engine's own output files.",
    features: [
      "Four macro analyst engines: NFP, CPI, PPI, FOMC",
      "Post-release reaction study across 5/15/30/60/120-minute windows",
      "Five-method voting signal engine with a 3-of-5 threshold",
      "Next-candle execution, ATR stop loss / take profit, 1% risk sizing",
      "Fees, slippage and conservative stop-first fill simulation",
      "Backtest report: equity curve, trade history and signal history",
    ],
    process:
      "Started by defining the surprise and Z-score logic once and reusing it across all four event engines so they stay comparable, then built the trading engine rule by rule against a written spec, and finally rendered the raw output files directly on this page so the displayed numbers can never drift from the source.",
    challenges:
      "Keeping the event work and the trading work genuinely separate — no combined model exists, and none was invented for the page. Equally hard was presenting an honest backtest: the sample is 240 hourly candles over roughly ten days with only four trades, so the interface reports the sample and its limits instead of an annualised return.",
    result:
      "A working research toolkit whose documentation and dashboards are generated from real output files, with empty states where no event dataset exists yet — ready to accept release history files later without any change to the interface.",
    screenshots: ["/projects/quantitative-research-toolkit.svg"],
  },
];
