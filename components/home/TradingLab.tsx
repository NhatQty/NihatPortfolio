"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import {
  Brain,
  ChartCandlestick,
  FlaskConical,
} from "lucide-react";

import FlowButton from "@/components/ui/FlowButton";

import "./tradinglab.css";

gsap.registerPlugin(ScrollTrigger);

/*
 * Easing yang dipakai untuk SEMUA interpolasi —
 * classic smoothstep, tanpa tween.
 */
const smoothStep = (p: number) => p * p * (3 - 2 * p);

const clamp01 = (value: number) =>
  Math.min(Math.max(value, 0), 1);

interface LabCard {
  id: string;
  word: string;
  num: string;
  href: string;
  icon: React.ElementType;
  blurb: string;
}

const labCards: LabCard[] = [
  {
    id: "tl-card-1",
    word: "Strategy Research",
    num: "01",
    href: "/tradinglab/strategy-research",
    icon: Brain,
    blurb:
      "Exploring market behavior through data, statistics, and observation.",
  },
  {
    id: "tl-card-2",
    word: "Strategy Development",
    num: "02",
    href: "/tradinglab/strategy-development",
    icon: FlaskConical,
    blurb:
      "Turning validated ideas into systematic rules with managed risk.",
  },
  {
    id: "tl-card-3",
    word: "Backtesting",
    num: "03",
    href: "/tradinglab/backtesting",
    icon: ChartCandlestick,
    blurb:
      "Proving the edge against real history before risking anything.",
  },
];

export default function TradingLab() {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    /*
     * Sequence ini desktop-only, sama seperti spec.
     */
    if (window.innerWidth < 1024) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    let cancelled = false;

    const ctx = gsap.context(() => {
      const cardEls = labCards.map(
        (card) =>
          root.querySelector(`#${card.id}`)
      );

      const innerEls = labCards.map(
        (card) =>
          root.querySelector(
            `#${card.id} .tl-flip-inner`
          )
      );

      const header =
        root.querySelector(".tl-header");

      const stage =
        root.querySelector(".tl-stage");

      const fanX = ["100%", "0%", "-100%"];
      const fanR = [-5, 0, 5];

      /*
       * Intro + flip selesai di 72% progress,
       * sisanya (80% -> 100%) dipakai untuk
       * exit drop ke arah certificates.
       */
      const SEQ_END = 0.72;

      const pinLen = window.innerHeight * 4;

      /* ==================================================
         TRIGGER 1 — pin section selama 4 viewport
      =================================================== */

      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: `+=${pinLen}`,
        pin: true,
        pinSpacing: true,
      });

      /* ==================================================
         TRIGGER 2 — header rise + card fly-in + flip +
         exit drop. Mulai "top bottom" supaya animasi
         sudah jalan ketika pin baru saja engage.
      =================================================== */

      ScrollTrigger.create({
        trigger: root,
        start: "top bottom",
        end: `+=${pinLen}`,
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;

          /* ----------------------------------------------
             HEADER — naik dari bawah di 70% pertama
          ------------------------------------------------ */

          const headerProgress = clamp01(
            progress / 0.7
          );

          gsap.set(header, {
            y: gsap.utils.interpolate(
              "400%",
              "0%",
              smoothStep(headerProgress)
            ),
          });

          /* ----------------------------------------------
             CARDS — staggered piecewise sequence
          ------------------------------------------------ */

          const seq = clamp01(progress / SEQ_END);

          labCards.forEach((_, index) => {
            const delay = index * 0.5;

            const cardProgress = clamp01(
              (seq - delay * 0.1) /
                (0.9 - delay * 0.1)
            );

            const opacity =
              cardProgress < 0.2
                ? smoothStep(cardProgress / 0.2)
                : 1;

            let y: string;
            let scale: number;

            if (cardProgress < 0.4) {
              const t = cardProgress / 0.4;
              const e = smoothStep(t);

              y = gsap.utils.interpolate(
                "-100%",
                "50%",
                e
              );

              scale = gsap.utils.interpolate(
                0.25,
                0.75,
                e
              );
            } else if (cardProgress < 0.6) {
              const t =
                (cardProgress - 0.4) / 0.2;
              const e = smoothStep(t);

              y = gsap.utils.interpolate(
                "50%",
                "0%",
                e
              );

              scale = gsap.utils.interpolate(
                0.75,
                1,
                e
              );
            } else {
              y = "0%";
              scale = 1;
            }

            /* fan pose -> converge + flip */

            let x: string | number = fanX[index];
            let rotate: number = fanR[index];
            let rotationY = 0;

            if (cardProgress >= 1) {
              x = "0%";
              rotate = 0;
              rotationY = 180;
            } else if (cardProgress >= 0.6) {
              const n =
                (cardProgress - 0.6) / 0.4;
              const e = smoothStep(n);

              x = gsap.utils.interpolate(
                fanX[index],
                "0%",
                e
              );

              rotate = gsap.utils.interpolate(
                fanR[index],
                0,
                e
              );

              rotationY = e * 180;
            }

            gsap.set(cardEls[index], {
              opacity,
              y,
              x,
              rotate,
              scale,
            });

            if (innerEls[index]) {
              gsap.set(innerEls[index], {
                rotationY,
              });
            }
          });

          /* ----------------------------------------------
             EXIT DROP — kartu turun, tenggelam ke
             arah certificates lalu menghilang.
             Section punya overflow hidden, jadi
             kartu ter-clip di boundary bawah.
          ------------------------------------------------ */

          const exitProgress = clamp01(
            (progress - 0.8) / 0.2
          );

          const exitEase =
            smoothStep(exitProgress);

          gsap.set(stage, {
            y: gsap.utils.interpolate(
              "0%",
              "140%",
              exitEase
            ),
            opacity: gsap.utils.interpolate(
              1,
              0,
              exitEase
            ),
          });
        },
      });
    }, rootRef);

    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="trading-lab"
      className="tl-root tl-section"
      aria-label="Trading Lab"
    >
      <div className="tl-stage">
        {/* =============================================
            HEADER
        ============================================== */}

        <div className="tl-header">
          <p className="text-base font-bold uppercase tracking-[0.4em] text-emerald-500 md:text-lg">
            Trading Lab
          </p>

          <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Research, build, break, repeat.
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-zinc-400 md:text-lg md:leading-8">
            Every strategy lives through three stages. Scroll to deal
            the cards — then open one to see what happens inside each
            stage.
          </p>
        </div>

        {/* =============================================
            CARDS
        ============================================== */}

        <div className="tl-cards">
          {labCards.map((card) => (
            <div
              key={card.id}
              id={card.id}
              className="tl-card"
            >
              <div className="tl-card-float">
                <div className="tl-flip-inner">
                  {/* FRONT */}

                  <div className="tl-face tl-front">
                    <div className="tl-title-row">
                      <span>{card.word}</span>
                      <span className="tl-num">
                        {card.num}
                      </span>
                    </div>

                    <div className="tl-front-body">
                      <div className="tl-icon-chip">
                        <card.icon />
                      </div>

                      <p className="tl-blurb">
                        {card.blurb}
                      </p>
                    </div>

                    <div className="tl-title-row">
                      <span className="tl-num">
                        {card.num}
                      </span>
                      <span>{card.word}</span>
                    </div>
                  </div>

                  {/* BACK — judul besar + tombol akses */}

                  <div className="tl-face tl-back">
                    <div className="tl-title-row">
                      <span>{card.word}</span>
                      <span className="tl-num">
                        {card.num}
                      </span>
                    </div>

                    <div className="tl-back-body">
                      <div className="tl-icon-chip">
                        <card.icon />
                      </div>

                      <p className="tl-back-title">
                        {card.word}
                      </p>

                      <FlowButton
                        text="Open Section"
                        href={card.href}
                        variant="light"
                        aria-label={`Open ${card.word}`}
                      />
                    </div>

                    <div className="tl-title-row">
                      <span className="tl-num">
                        {card.num}
                      </span>
                      <span>Trading Lab</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
