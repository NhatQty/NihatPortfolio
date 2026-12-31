/*
 * Konten statis halaman proyek "Quantitative Research Toolkit".
 *
 * Semua yang bersifat ANGKA performa (equity, trades, metrics,
 * sinyal) tidak ada di sini — angka itu dibaca dari
 * data/quant.ts (file output asli). File ini hanya berisi
 * penjelasan metodologi yang diturunkan dari source Python.
 */

/* =========================================================
   REGISTRY MODUL — dipakai route & navigasi
   ======================================================== */

export type ModuleSlug =
  | "nfp"
  | "cpi"
  | "ppi"
  | "fomc"
  | "trading-engine";

export type ModuleKind = "macro" | "trading";

export type ModuleEntry = {
  slug: ModuleSlug;
  title: string;
  kind: ModuleKind;
  /** Label kategori pada halaman overview. */
  category: string;
};

/* =========================================================
   BAGIAN B — Dua komponen independen
   ======================================================== */

export const COMPONENTS = [
  {
    number: "01",
    title: "Macroeconomic Analyst Engines",
    file: "nfp / cpi / ppi / fomc_analyst_engine.py",
    summary:
      "Four separate event-study modules that turn macroeconomic releases into structured surprise readings.",
    points: [
      "Each engine reads its own required CSV columns and fails loudly when they are missing.",
      "Surprise values are always actual minus consensus forecast.",
      "Historical Z-scores use expanding statistics on prior observations only, so no look-ahead is introduced.",
      "Output is a statistical description of the release — not a guaranteed market-direction forecast.",
    ],
  },
  {
    number: "02",
    title: "Quantitative Trading Engine",
    file: "quant_engine.py",
    summary:
      "A CSV-in, backtest-out rule engine that scores five technical methods and trades only when a majority agrees.",
    points: [
      "Signals are computed from completed candles only.",
      "Five methods each emit BUY (+1), SELL (-1) or NEUTRAL (0) on every bar.",
      "A directional trade requires at least 3 of 5 votes on the same side.",
      "Execution, sizing, fees, slippage and exits are simulated bar-by-bar on OHLC data.",
    ],
  },
];

export const INDEPENDENCE_NOTE =
  "The two components are independent. There is no code path that feeds an event " +
  "surprise into a trading signal, and no combined prediction model exists. The " +
  "macro engines describe releases; the trading engine trades a voting rule on price.";

/* =========================================================
   BAGIAN C — Macroeconomic Analyst Engines
   ======================================================== */

export type MacroModule = {
  id: string;
  slug: ModuleSlug;
  index: string;
  name: string;
  file: string;
  /** Deskripsi singkat untuk kartu di halaman overview. */
  short: string;
  /** Deskripsi super pendek — hanya untuk kartu overview (anti-sumpek). */
  blurb: string;
  /** Konsep analitik utama — dipakai sebagai daftar di halaman detail. */
  concepts: string[];
  /** Tag teknologi / metodologi. */
  tags: string[];
  /** Formula inti — ditampilkan sebagai blok visual di halaman detail. */
  formula: string;
  required: string[];
  measures: { label: string; detail: string }[];
  methodology: string[];
};

export const MACRO_MODULES: MacroModule[] = [
  {
    id: "nfp",
    slug: "nfp",
    index: "01",
    name: "NFP Analyst Engine",
    file: "nfp_analyst_engine.py",
    short:
      "Reads the monthly labor report as three standardised surprises, then scores whether the data came in stronger or weaker than consensus.",
    blurb:
      "Turns the monthly payrolls report into payroll, wage and unemployment surprises.",
    concepts: [
      "Payroll surprise",
      "Average Hourly Earnings surprise",
      "Unemployment surprise",
      "Labor market score",
      "Historical Z-Score",
    ],
    tags: ["Pandas", "NumPy", "Event study", "Z-Score"],
    formula: "surprise = actual − forecast",
    required: ["release_time", "payroll_actual", "payroll_forecast"],
    measures: [
      {
        label: "Payroll Surprise",
        detail: "payroll_actual − payroll_forecast, in consistent job units.",
      },
      {
        label: "Average Hourly Earnings Surprise",
        detail: "ahe_actual − ahe_forecast when both columns are present.",
      },
      {
        label: "Unemployment Surprise",
        detail:
          "unemployment_actual − unemployment_forecast. Higher unemployment is read as weaker labor information.",
      },
      {
        label: "Labor Market Score",
        detail:
          "sign(payroll) + sign(AHE) − sign(unemployment). Score ≥ +2 → LABOR DATA STRONGER, ≤ −2 → LABOR DATA WEAKER, otherwise MIXED / MODERATE SIGNAL.",
      },
      {
        label: "Historical Z-Score",
        detail:
          "payroll surprise standardised against expanding prior events (minimum 5 prior observations), bucketed from EXTREME NEGATIVE to EXTREME POSITIVE.",
      },
    ],
    methodology: [
      "Rows are sorted by release_time and rows missing release_time, payroll_actual or payroll_forecast are dropped.",
      "The Z-score calls values.shift(1) before building the expanding mean and standard deviation, so an event is only ever compared to events that already happened.",
      "payroll_z is cut into five buckets at −2, −1, +1 and +2 standard deviations to label surprise strength.",
      "The labor score is a directional summary of three releases, not a trading signal.",
    ],
  },
  {
    id: "cpi",
    slug: "cpi",
    index: "02",
    name: "CPI Analyst Engine",
    file: "cpi_analyst_engine.py",
    short:
      "Compares headline and core consumer inflation against consensus, then places the surprise inside its own historical distribution.",
    blurb:
      "Scores headline and core consumer inflation against consensus and its own history.",
    concepts: [
      "Headline CPI",
      "Core CPI",
      "YoY surprise",
      "Historical Z-Score",
      "Inflation interpretation",
    ],
    tags: ["Pandas", "NumPy", "Event study", "Z-Score"],
    formula: "surprise = actual − forecast",
    required: ["release_time", "cpi_mom_actual", "cpi_mom_forecast"],
    measures: [
      {
        label: "Headline CPI Surprise",
        detail: "cpi_mom_actual − cpi_mom_forecast, in percent (0.3 means 0.3%).",
      },
      {
        label: "Core CPI Surprise",
        detail: "core_cpi_actual − core_cpi_forecast, used as confirmation.",
      },
      {
        label: "YoY Surprise",
        detail: "cpi_yoy_actual − cpi_yoy_forecast, the trend-level reading.",
      },
      {
        label: "Historical Z-Score",
        detail:
          "headline_surprise standardised against prior releases only. ≥ +1 → HOTTER THAN CONSENSUS, ≤ −1 → COOLER THAN CONSENSUS.",
      },
      {
        label: "Inflation Interpretation",
        detail:
          "core_confirmation labels CORE ALSO HOTTER / CORE COOLER, and the module states plainly that an inflation surprise is not a direct XAUUSD signal.",
      },
    ],
    methodology: [
      "Required columns are release_time, cpi_mom_actual and cpi_mom_forecast; core and YoY columns are optional and default to NaN.",
      "All inflation values are expected in percent on a single consistent scale.",
      "headline_z reuses the same prior-only expanding Z-score helper as the other engines.",
      "The interpretation field explicitly points the reader to compare core, trend, yields and USD instead of acting on headline alone.",
    ],
  },
  {
    id: "ppi",
    slug: "ppi",
    index: "03",
    name: "PPI Analyst Engine",
    file: "ppi_analyst_engine.py",
    short:
      "Measures producer-price surprises and whether cost pressure is broadening — without treating PPI as a synonym for CPI.",
    blurb:
      "Reads producer-price surprises and whether cost pressure is broadening upstream.",
    concepts: [
      "Headline PPI",
      "Core PPI",
      "YoY surprise",
      "Historical Z-Score",
      "Producer inflation interpretation",
    ],
    tags: ["Pandas", "NumPy", "Event study", "Z-Score"],
    formula: "surprise = actual − forecast",
    required: ["release_time", "ppi_mom_actual", "ppi_mom_forecast"],
    measures: [
      {
        label: "Headline PPI Surprise",
        detail: "ppi_mom_actual − ppi_mom_forecast, in percent.",
      },
      {
        label: "Core PPI Surprise",
        detail: "core_ppi_actual − core_ppi_forecast, as confirmation.",
      },
      {
        label: "YoY Surprise",
        detail: "ppi_yoy_actual − ppi_yoy_forecast.",
      },
      {
        label: "Historical Z-Score",
        detail:
          "headline_surprise against prior releases. ≥ +1 → PRODUCER INFLATION HOTTER, ≤ −1 → PRODUCER INFLATION COOLER.",
      },
      {
        label: "Producer Inflation Interpretation",
        detail:
          "Labels CORE PPI ALSO HOTTER / CORE PPI COOLER and notes that pass-through from PPI to CPI is not automatic.",
      },
    ],
    methodology: [
      "PPI measures prices received by producers and is deliberately not treated as a synonym for CPI.",
      "The same actual-minus-forecast surprise definition and prior-only Z-score are reused, so the four engines stay comparable.",
      "A cpi_link_note records that producer cost pressure gives context but does not guarantee a matching CPI print.",
      "Rows without release_time or the headline actual/forecast pair are dropped before scoring.",
    ],
  },
  {
    id: "fomc",
    slug: "fomc",
    index: "04",
    name: "FOMC Analyst Engine",
    file: "fomc_analyst_engine.py",
    short:
      "Captures the rate decision, the market's confirmation in the 2s/10s curve and DXY, and validates the pre-meeting probability scale.",
    blurb:
      "Tracks the rate decision, the 2s/10s curve, DXY and the pre-meeting odds.",
    concepts: [
      "Interest rate changes",
      "US 2-Year Treasury yield",
      "US 10-Year Treasury yield",
      "DXY",
      "Federal Funds probability checks",
    ],
    tags: ["Pandas", "NumPy", "Event study", "Rates"],
    formula: "Δbps = (value_after − value_before) × 100",
    required: [
      "meeting_time",
      "target_midpoint_before",
      "target_midpoint_after",
    ],
    measures: [
      {
        label: "Interest Rate Changes",
        detail:
          "(target_midpoint_after − target_midpoint_before) × 100, in basis points. Negative → RATE CUT, positive → RATE HIKE, else NO CHANGE.",
      },
      {
        label: "US 2-Year Treasury Yield Changes",
        detail:
          "(us2y_after − us2y_before) × 100 bps, used as market confirmation.",
      },
      {
        label: "US 10-Year Treasury Yield Changes",
        detail:
          "(us10y_after − us10y_before) × 100 bps, the longer-horizon read.",
      },
      {
        label: "DXY Changes",
        detail: "(dxy_after / dxy_before − 1) × 100, in percent.",
      },
      {
        label: "Federal Funds Probability Checks",
        detail:
          "Cut / hold / hike probabilities are summed and checked against ~100%. A failed sum returns CHECK SCALE / MISSING OUTCOMES instead of a guess.",
      },
    ],
    methodology: [
      "One row equals one FOMC meeting; meeting_time is aliased to release_time so the shared event-study routine can run unchanged.",
      "Probabilities are recorded before the meeting and compared to the outcome — they are never inferred from the result.",
      "The probability scale must be consistent: either 0–1 (sum ≈ 1.00) or 0–100 (sum ≈ 100).",
      "The framework note reminds the reader to interpret the decision, statement, dot plot, press conference and market pricing together.",
    ],
  },
];

/* =========================================================
   MODUL TRADING — metadata kartu & halaman detail
   ======================================================== */

export const TRADING_ENGINE_MODULE = {
  slug: "trading-engine" as const,
  title: "Quant Trading Engine",
  file: "quant_engine.py",
  short:
    "A rule-based market analysis and systematic trading engine using multiple technical methods, majority voting, and ATR-based risk management.",
  description:
    "A rule-based market analysis and systematic trading engine using multiple technical methods, majority voting, and ATR-based risk management.",
  tags: [
    "Session VWAP",
    "Z-Score",
    "Standard Deviation Channel",
    "ATR Channel",
    "SMA + ATR",
    "Backtesting",
  ],
  /*
   * Penting: modul ini INDEPENDEN dari empat modul makro.
   * Ia memproses data OHLCV yang tersedia (sampel bawaan: H1),
   * bukan prediktor NFP/CPI/PPI/FOMC.
   */
  independence:
    "Independent technical market analysis — not an NFP, CPI, PPI, or FOMC prediction module. " +
    "It processes supplied OHLCV candle data; the included sample uses H1 candles.",
};

/** Urutan modul untuk generateStaticParams & navigasi prev/next. */
export const MODULES: ModuleEntry[] = [
  ...MACRO_MODULES.map((module) => ({
    slug: module.slug,
    title: module.name,
    kind: "macro" as const,
    category: "Category A · Macroeconomic Analyst Engines",
  })),
  {
    slug: TRADING_ENGINE_MODULE.slug,
    title: TRADING_ENGINE_MODULE.title,
    kind: "trading" as const,
    category: "Category B · Market & Trading Analysis",
  },
];

/* =========================================================
   BAGIAN D — Event Reaction Methodology
   ======================================================== */

export const REACTION_WINDOWS = [
  { minutes: 5, column: "CAR_0_5m_pct" },
  { minutes: 15, column: "CAR_0_15m_pct" },
  { minutes: 30, column: "CAR_0_30m_pct" },
  { minutes: 60, column: "CAR_0_60m_pct" },
  { minutes: 120, column: "CAR_0_120m_pct" },
];

export const REACTION_CALCULATED = [
  {
    label: "Cumulative log returns",
    detail:
      "ret_pct = ln(close_t / close_t−1) × 100 per market bar, summed across each post-release window to produce CAR_0_{m}m_pct.",
  },
  {
    label: "Pre-event volatility",
    detail:
      "Sample standard deviation (ddof=1) of log returns in the 60 minutes before the release: mins ∈ [−60, 0).",
  },
  {
    label: "Post-event volatility",
    detail:
      "Sample standard deviation (ddof=1) of log returns in the first 60 minutes after the release: mins ∈ [0, 60].",
  },
];

export const REACTION_METHOD = [
  "event_reaction() requires release_time, market_time and market_close, and returns an empty DataFrame when any of them is missing.",
  "Bars are grouped by release_time, sorted by market_time and de-duplicated, so every event starts from a clean series.",
  "Time distance is measured in minutes from the release, which is what allows the five windows to be cut consistently.",
  "Because the output is per-event cumulative return and volatility, it describes what happened — it does not forecast the next event.",
];

/* =========================================================
   BAGIAN E — Quantitative Trading Engine
   ======================================================== */

export type TradingMethod = {
  index: string;
  name: string;
  family: "Directional" | "Mean reversion";
  formula: string;
  detail: string;
};

export const TRADING_METHODS: TradingMethod[] = [
  {
    index: "01",
    name: "Session VWAP",
    family: "Directional",
    formula: "typical = (H + L + C) / 3, cumulative per calendar date",
    detail:
      "Volume-weighted average price reset at every session open. Close above VWAP votes BUY, close below votes SELL, exactly equal votes NEUTRAL.",
  },
  {
    index: "02",
    name: "Rolling Z-Score",
    family: "Mean reversion",
    formula: "z = (close − μ₅₀) / σ₅₀, threshold ±2.0",
    detail:
      "Fifty-bar trailing mean and standard deviation of close, computed only on trailing data. z ≤ −2.0 votes BUY, z ≥ +2.0 votes SELL — a cheap over-extension read.",
  },
  {
    index: "03",
    name: "Standard Deviation Channel",
    family: "Mean reversion",
    formula: "mean₂₀ ± 2.0 × σ₂₀",
    detail:
      "A twenty-bar channel built from the rolling mean and standard deviation. Close below the lower band votes BUY, above the upper band votes SELL.",
  },
  {
    index: "04",
    name: "ATR Channel",
    family: "Mean reversion",
    formula: "mean₂₀ ± 1.5 × ATR₁₄",
    detail:
      "The same twenty-bar centre line, but the band width follows realised volatility through a 14-bar ATR instead of a fixed standard deviation.",
  },
  {
    index: "05",
    name: "SMA(12) + ATR Formula",
    family: "Mean reversion",
    formula: "SMA₁₂ ± ATR₁₄ × fuel × multiple (1.0 × 1.5)",
    detail:
      "The agreed formula: a fast twelve-bar average with a band distance driven by ATR, a fuel factor and an agreed multiple.",
  },
];

export const PIPELINE_STEPS = [
  {
    index: "01",
    title: "Market Data",
    detail: "OHLCV candles with timestamp, open, high, low, close, volume.",
  },
  {
    index: "02",
    title: "Technical Indicators",
    detail:
      "VWAP, Z-score, Std channel, ATR channel and SMA(12)+ATR are computed per bar.",
  },
  {
    index: "03",
    title: "Individual Votes",
    detail: "Each of the five methods emits BUY, SELL or NEUTRAL on that bar.",
  },
  {
    index: "04",
    title: "Minimum 3 of 5 Votes",
    detail: "A side must reach the threshold; otherwise the bar stays neutral.",
  },
  {
    index: "05",
    title: "Trading Signal",
    detail: "The agreed majority becomes the bar's directional signal.",
  },
  {
    index: "06",
    title: "ATR-Based Risk Management",
    detail:
      "Stop loss and take profit distances are derived from ATR at signal time.",
  },
  {
    index: "07",
    title: "Backtesting Results",
    detail:
      "Equity curve, trades and signal history are written to quant_output.",
  },
];

export const VOTE_NOTE =
  "The five-method voting mechanism belongs exclusively to the Quantitative " +
  "Trading Engine. The macroeconomic analyst engines never vote and never " +
  "produce a tradeable signal.";

/* =========================================================
   BAGIAN G — Methodology & Risk Management
   ======================================================== */

export const RISK_RULES = [
  {
    label: "Next-candle execution",
    detail:
      "Signals are calculated from a completed candle and the order is filled at the NEXT candle's open, which removes the most common look-ahead bias in bar backtests.",
  },
  {
    label: "One position at a time",
    detail:
      "The engine holds a single position. Long and short are both allowed, but a new entry is only possible once the previous position is closed.",
  },
  {
    label: "ATR-based stop loss & take profit",
    detail:
      "Stop distance is 1.5 × ATR and target distance is 3.0 × ATR, both taken from the ATR at signal time, so risk adapts to current volatility.",
  },
  {
    label: "Risk-based position sizing",
    detail:
      "Quantity = (equity × 1%) ÷ stop distance. Each trade therefore risks a fixed fraction of current equity rather than a fixed lot size.",
  },
  {
    label: "Transaction fees",
    detail:
      "A fee is charged on entry notional and again on exit notional, so round-trip cost is always inside the reported net PnL.",
  },
  {
    label: "Slippage",
    detail:
      "A configurable percentage of price is applied to every fill, and always in the direction that worsens execution for the trader.",
  },
  {
    label: "Conservative stop-loss priority",
    detail:
      "When one OHLC candle touches both the stop and the target, the stop loss is assumed to have executed first. With OHLC-only data this is the pessimistic, honest assumption.",
  },
];

/* =========================================================
   BAGIAN H — Limitations
   ======================================================== */

export const LIMITATIONS = [
  "The available backtest runs on only 240 hourly sample candles.",
  "The sample covers 1 January – 10 January 2026, roughly ten days of data.",
  "Only four trades appear in the supplied backtest, which is far too small a sample to establish statistical significance.",
  "The four event analyst modules do not currently have accompanying historical event datasets, so no event result is shown on this page.",
  "Funding costs, borrowing costs, liquidation, dynamic spreads and partial fills are not modelled.",
  "Backtesting performance does not guarantee future results.",
];

export const NOT_A_PROMISE =
  "This page presents a research prototype and its measured output on one small " +
  "sample. It is not a validated profitable trading system, and nothing here is " +
  "financial advice.";

/* =========================================================
   SUMBER KODE
   ======================================================== */

export const SOURCE_FILES = [
  {
    group: "Macroeconomic analyst engines",
    files: [
      "nfp_analyst_engine.py",
      "cpi_analyst_engine.py",
      "ppi_analyst_engine.py",
      "fomc_analyst_engine.py",
    ],
  },
  {
    group: "Trading engine",
    files: ["quant_engine.py"],
  },
  {
    group: "Backtest output (read by this page)",
    files: ["summary.txt", "equity_curve.csv", "trades.csv", "signals.csv"],
  },
];
