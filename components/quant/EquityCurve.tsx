"use client";

import { useMemo, useState } from "react";

import type { EquityPoint } from "@/data/quant-types";
import { formatMoney, formatSignedMoney } from "@/data/quant-types";

/*
 * Equity curve — SVG buatan sendiri tanpa library chart.
 *
 * - Garis ungu (#A78BFA) = indikator kuantitatif (aturan palet).
 * - Garis putus-putus ungu = modal awal (initial capital).
 * - Tooltip mengikuti kursor: titik terdekat diambil dari
 *   rasio posisi mouse terhadap lebar container.
 * - preserveAspectRatio="none" + vector-effect non-scaling-stroke
 *   supaya stroke tetap seragam walau rasio chart berubah.
 */

type EquityCurveProps = {
  points: EquityPoint[];
  initialCapital: number;
};

const VIEW_W = 1000;
const VIEW_H = 300;
const PADDING = 0.08;

const TICKS = [0, 0.25, 0.5, 0.75, 1];

const PURPLE = "#A78BFA";

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export default function EquityCurve({
  points,
  initialCapital,
}: EquityCurveProps) {
  const [hover, setHover] = useState<number | null>(null);

  const model = useMemo(() => {
    if (points.length < 2) return null;

    const values = points.map((point) => point.equity);
    const rawMin = Math.min(...values, initialCapital);
    const rawMax = Math.max(...values, initialCapital);
    const span = rawMax - rawMin || Math.max(Math.abs(rawMax) * 0.01, 1);

    const min = rawMin - span * PADDING;
    const max = rawMax + span * PADDING;

    const x = (index: number) =>
      (index / (points.length - 1)) * VIEW_W;
    const y = (value: number) =>
      VIEW_H - ((value - min) / (max - min)) * VIEW_H;

    const path = points
      .map(
        (point, index) =>
          `${index === 0 ? "M" : "L"}${x(index).toFixed(2)},${y(
            point.equity
          ).toFixed(2)}`
      )
      .join(" ");

    /* Area datar (bukan gradient) di bawah garis. */
    const area = `${path} L${VIEW_W},${VIEW_H} L0,${VIEW_H} Z`;

    const grid = TICKS.map((t) => ({
      topPct: t * 100,
      value: max - t * (max - min),
    }));

    const first = points[0];
    const last = points[points.length - 1];

    /* Label sumbu X — 5 titik sepanjang rentang. */
    const xTicks = TICKS.map((t) => {
      const index = clamp(
        Math.round(t * (points.length - 1)),
        0,
        points.length - 1
      );
      const point = points[index];
      return {
        key: `${t}-${index}`,
        leftPct: t * 100,
        text: `${point.label} · ${point.timestamp.slice(11, 16)}`,
      };
    });

    return {
      path,
      area,
      grid,
      first,
      last,
      xTicks,
      initialYPct: (y(initialCapital) / VIEW_H) * 100,
      toYPct: (value: number) => (y(value) / VIEW_H) * 100,
    };
  }, [points, initialCapital]);

  /* EMPTY STATE */

  if (!model) {
    return (
      <div className="rounded-xl border border-dashed border-[rgba(255,255,255,0.14)] bg-[#17191C] p-10 text-center">
        <p className="text-sm font-medium text-[#A3A3A3]">
          No equity curve data
        </p>
        <p className="mx-auto mt-2 max-w-sm text-[12px] leading-relaxed text-[#A3A3A3]">
          equity_curve.csv could not be read, so there is nothing to plot.
        </p>
      </div>
    );
  }

  const hoverPoint = hover != null ? points[hover] : null;

  const hoverLeftPct =
    hover != null && points.length > 1
      ? (hover / (points.length - 1)) * 100
      : 0;

  const netChange = model.last.equity - model.first.equity;

  const isNearRight = hoverLeftPct > 65;

  return (
    <div className="rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-4 md:p-6">
      {/* HEADER */}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]">
            Equity Curve
          </p>
          <p className="mt-1.5 text-[12px] text-[#A3A3A3]">
            Hourly marks-to-market, flat to open positions
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#202328] px-3 py-1.5 text-[11px] text-[#A3A3A3]">
            Initial{" "}
            <span className="ml-1 font-semibold text-[#F5F5F5]">
              {formatMoney(model.first.equity)}
            </span>
          </span>

          <span className="rounded-lg border border-[rgba(167,139,250,0.3)] bg-[rgba(167,139,250,0.08)] px-3 py-1.5 text-[11px] text-[#A3A3A3]">
            Final{" "}
            <span className="ml-1 font-semibold text-[#A78BFA]">
              {formatMoney(model.last.equity)}
            </span>
          </span>

          <span className="rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#202328] px-3 py-1.5 text-[11px] text-[#A3A3A3]">
            Net{" "}
            <span
              className={[
                "ml-1 font-semibold",
                netChange >= 0 ? "text-[#10B981]" : "text-[#A3A3A3]",
              ].join(" ")}
            >
              {formatSignedMoney(netChange)}
            </span>
          </span>
        </div>
      </div>

      {/* CHART */}

      <div className="mt-5 flex gap-3">
        {/* Label sumbu Y */}

        <div className="flex w-[54px] shrink-0 flex-col justify-between py-0.5 text-right text-[10px] leading-none text-[#A3A3A3] md:w-[64px] md:text-[11px]">
          {model.grid.map((tick) => (
            <span key={tick.topPct}>{formatMoney(tick.value)}</span>
          ))}
        </div>

        {/* Plot area */}

        <div className="relative min-w-0 flex-1">
          <div
            className="relative h-56 cursor-crosshair md:h-72"
            onMouseMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const ratio = (event.clientX - rect.left) / rect.width;
              const index = Math.round(ratio * (points.length - 1));
              setHover(clamp(index, 0, points.length - 1));
            }}
            onMouseLeave={() => setHover(null)}
          >
            <svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {/* Grid horizontal */}

              {model.grid.map((tick) => (
                <line
                  key={tick.topPct}
                  x1={0}
                  x2={VIEW_W}
                  y1={(tick.topPct / 100) * VIEW_H}
                  y2={(tick.topPct / 100) * VIEW_H}
                  stroke="#ffffff"
                  strokeOpacity="0.06"
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                />
              ))}

              {/* Area datar di bawah garis */}

              <path d={model.area} fill={PURPLE} fillOpacity="0.06" />

              {/* Modal awal — garis putus-putus */}

              <line
                x1={0}
                x2={VIEW_W}
                y1={(model.initialYPct / 100) * VIEW_H}
                y2={(model.initialYPct / 100) * VIEW_H}
                stroke={PURPLE}
                strokeOpacity="0.45"
                strokeWidth={1}
                strokeDasharray="5 5"
                vectorEffect="non-scaling-stroke"
              />

              {/* Garis equity */}

              <path
                d={model.path}
                fill="none"
                stroke={PURPLE}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Titik awal */}

            <span
              className="pointer-events-none absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                backgroundColor: PURPLE,
                left: 0,
                top: `${model.toYPct(model.first.equity)}%`,
              }}
            />

            {/* Titik akhir */}

            <span
              className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{
                backgroundColor: PURPLE,
                left: "100%",
                top: `${model.toYPct(model.last.equity)}%`,
                // halo ungu transparan
                boxShadow: "0 0 0 4px rgba(167,139,250,0.2)",
              }}
            />

            {/* Label modal awal */}

            <span
              className="pointer-events-none absolute right-1 -translate-y-1/2 text-[9px] uppercase tracking-wider"
              style={{
                top: `${model.initialYPct}%`,
                color: "rgba(167,139,250,0.8)",
              }}
            >
              Initial
            </span>

            {/* HOVER OVERLAY */}

            {hoverPoint && (
              <>
                <span
                  className="pointer-events-none absolute top-0 h-full w-px bg-white/25"
                  style={{ left: `${hoverLeftPct}%` }}
                />

                <span
                  className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#17191C]"
                  style={{
                    backgroundColor: PURPLE,
                    left: `${hoverLeftPct}%`,
                    top: `${model.toYPct(hoverPoint.equity)}%`,
                  }}
                />

                <div
                  className="pointer-events-none absolute z-10 rounded-lg border border-[rgba(255,255,255,0.12)] bg-[#202328] px-3 py-2 shadow-xl"
                  style={{
                    left: `${hoverLeftPct}%`,
                    top: `${model.toYPct(hoverPoint.equity)}%`,
                    transform: `translate(${
                      isNearRight ? "-105%" : "8px"
                    }, -110%)`,
                  }}
                >
                  <p className="text-[10px] uppercase tracking-wider text-[#A3A3A3]">
                    {hoverPoint.timestamp}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#F5F5F5]">
                    {formatMoney(hoverPoint.equity)}
                  </p>
                  <p
                    className="mt-0.5 text-[11px]"
                    style={{
                      color:
                        hoverPoint.equity >= initialCapital
                          ? "#10B981"
                          : "#A3A3A3",
                    }}
                  >
                    {formatSignedMoney(hoverPoint.equity - initialCapital)}{" "}
                    vs initial
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Label sumbu X */}

          <div className="relative mt-2 h-8">
            {model.xTicks.map((tick, index) => (
              <span
                key={tick.key}
                className={[
                  "absolute top-0 whitespace-nowrap text-[9px] text-[#A3A3A3] md:text-[10px]",
                  index === 0
                    ? "left-0"
                    : index === model.xTicks.length - 1
                      ? "right-0"
                      : "-translate-x-1/2",
                ].join(" ")}
                style={
                  index > 0 && index < model.xTicks.length - 1
                    ? { left: `${tick.leftPct}%` }
                    : undefined
                }
              >
                {tick.text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTNOTE */}

      <p className="mt-1 border-t border-[rgba(255,255,255,0.08)] pt-3 text-[11px] leading-relaxed text-[#A3A3A3]">
        Source: equity_curve.csv — {points.length} hourly marks. Hover the
        chart to inspect any bar.
      </p>
    </div>
  );
}
