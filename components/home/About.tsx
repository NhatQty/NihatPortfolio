"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ChartColumn,
  Code,
  Database,
  FlaskConical,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";


gsap.registerPlugin(ScrollTrigger);

type Fact = {
  side: "left" | "right";
  x: string;
  y: string;
  icon: LucideIcon;
  quote: string;
  name: string;
  tag: string;
};

const facts: Fact[] = [
  {
    side: "left",
    x: "2%",
    y: "14%",
    icon: Database,
    quote: "Every dataset hides a decision waiting to be found.",
    name: "Data Science student",
    tag: "analysis · visualization",
  },
  {
    side: "right",
    x: "74%",
    y: "24%",
    icon: ChartColumn,
    quote:
      "A chart explains in seconds what words take paragraphs to say.",
    name: "Business Intelligence",
    tag: "dashboards · DataViz",
  },
  {
    side: "left",
    x: "3%",
    y: "56%",
    icon: TrendingUp,
    quote: "Markets are just data with consequences attached.",
    name: "Quantitative finance",
    tag: "statistics · market data",
  },
  {
    side: "right",
    x: "75%",
    y: "66%",
    icon: Code,
    quote: "Build it, break it, understand it deeper.",
    name: "Learning by building",
    tag: "personal projects",
  },
  {
    side: "left",
    x: "4%",
    y: "84%",
    icon: FlaskConical,
    quote: "Coursework ends. Experimentation doesn't.",
    name: "Always experimenting",
    tag: "curiosity · iteration",
  },
];

const tilts = [-2.5, 2, -1.8, 2.4, -2];

export default function About() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = root?.querySelector<HTMLElement>(".track");
    const shout = root?.querySelector<HTMLElement>(".shout");

    if (!root || !track || !shout) return;

    let cancelled = false;

    const ctx = gsap.context(() => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches
      ) {
        return;
      }

      root
        .querySelectorAll<HTMLElement>(".bubble")
        .forEach((bubble, index) => {
          const fromRight =
            bubble.classList.contains("right");

          const tilt = tilts[index % tilts.length];

          gsap.fromTo(
            bubble,
            {
              opacity: 0,
              x: fromRight ? 40 : -40,
              y: 18,
              rotate: tilt * 2,
              scale: 0.9,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotate: tilt,
              scale: 1,
              duration: 0.55,
              ease: "back.out(1.9)",
              scrollTrigger: {
                trigger: bubble,
                start: "top 78%",
                toggleActions: "play none none reverse",
                invalidateOnRefresh: true,
              },
            }
          );
        });

      gsap.to(shout, {
        opacity: 0.55,
        ease: "none",
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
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
      id="about"
      className="voices relative w-full overflow-x-clip"
    >
      <div className="track relative min-h-[175svh] pt-[50svh] max-md:min-h-[210svh] max-md:pb-[12svh] max-md:pt-[30svh]">
        {/* =============================================
            ANCHOR — pinned statement + short bio
        ============================================== */}

        <div
          className="
            shout
            pointer-events-none
            sticky
            top-1/2
            z-20
            mx-auto
            flex
            w-full
            max-w-[min(600px,54vw)]
            -translate-y-1/2
            flex-col
            items-center
            text-center
            max-md:top-[12svh]
            max-md:max-w-xl
            max-md:translate-y-0
            max-md:rounded-[28px]
            max-md:bg-black/80
            max-md:px-6
            max-md:py-7
            max-md:backdrop-blur-md
          "
        >
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.35em] text-emerald-400/90 md:text-sm">
            About Me
          </p>

          <p className="mt-6 max-w-md text-base leading-7 text-neutral-300 md:text-lg md:leading-8">
            I&apos;m an undergraduate Data Science student at Telkom University with a strong interest in Business Intelligence. Currently, I am expanding my knowledge in quantitative trading and exploring how data-driven approaches can be applied to financial markets.
          </p>
        </div>

        {/* =============================================
            BUBBLES — arrive from their own margin
        ============================================== */}

        {facts.map((fact) => {
          const Icon = fact.icon;

          return (
            <figure
              key={fact.name}
              className={`
                bubble
                absolute
                z-10
                left-[var(--x)]
                top-[var(--y)]
                w-[clamp(160px,15vw,260px)]
                rounded-2xl
                border
                border-white/[0.08]
                bg-zinc-900/70
                p-4
                shadow-[0_18px_50px_rgba(0,0,0,0.45)]
                backdrop-blur-md
                motion-safe:opacity-0
                ${
                  fact.side === "right"
                    ? "right"
                    : ""
                }
                max-md:relative
                max-md:left-auto
                max-md:top-auto
                max-md:mx-auto
                max-md:mt-[42svh]
                max-md:w-[min(100%,360px)]
              `}
              style={
                {
                  "--x": fact.x,
                  "--y": fact.y,
                } as CSSProperties
              }
            >
              <blockquote className="text-[13px] leading-relaxed text-neutral-200">
                &ldquo;{fact.quote}&rdquo;
              </blockquote>

              <figcaption className="mt-3 flex items-center gap-3 border-t border-white/[0.06] pt-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                  <Icon size={16} strokeWidth={1.75} />
                </span>

                <span className="min-w-0">
                  <span className="block truncate text-xs font-semibold text-neutral-100">
                    {fact.name}
                  </span>
                  <span className="block text-[11px] leading-tight text-neutral-500">
                    {fact.tag}
                  </span>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
