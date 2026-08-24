"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MacBook from "@/components/MacBook/MacBook";
import CurvedLoop from "@/components/ui/CurvedLoop";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectHero() {
  const rootRef = useRef<HTMLElement>(null);

  /*
   * Geometri WHITE CURVED BAND — satu sumber kebenaran
   * untuk divider DAN baseline teks (keduanya memakai
   * kurva kuadratik identik, divider digeser turun
   * `BAND_GAP` satuan), sehingga selalu kongruen.
   *
   * Desktop : band 1440x300, teks turun 120u di tengah.
   * Mobile  : band lebih pendek & kurva lebih landai.
   */
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(
      "(max-width: 640px)"
    );

    const apply = () => setIsCompact(mq.matches);

    apply();
    mq.addEventListener("change", apply);

    return () =>
      mq.removeEventListener("change", apply);
  }, []);

  const bandHeight = isCompact ? 220 : 300;
  const bandBaselineY = isCompact ? 44 : 60;
  const bandCurveAmount = isCompact ? 140 : 240;
  const bandGap = 14;

  const edgeY =
    bandBaselineY + bandGap;

  const ctrlY =
    bandBaselineY +
    bandCurveAmount +
    bandGap;

  const dividerD = `M-100,${edgeY} Q720,${ctrlY} 1540,${edgeY} L1540,-${bandHeight} L-100,-${bandHeight} Z`;

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    let cancelled = false;

    const ctx = gsap.context(() => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduced) {
        /* Frame statis: layar menyala, semua teks tampil */
        gsap.set(".mac-scale", { scale: 1, y: 0 });
        gsap.set(".mac-glare", { opacity: 0.9 });
        gsap.set(".ms-dim", { opacity: 0 });
        gsap.set(
          [
            ".ms-meta",
            ".ms-center",
            ".ms-bottom",
          ],
          { opacity: 1, y: 0 }
        );

        return;
      }

      /* ============ INITIAL STATES ============ */

      gsap.set(".mac-scale", { scale: 0.9, y: 26 });
      gsap.set(".mac-glare", { opacity: 0 });
      gsap.set(".ms-dim", { opacity: 1 });

      /* ============ SCRUBBED TIMELINE ============ */

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=120%",
          pin: true,
          pinSpacing: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      /*
       * Sequence layar menyala:
       * laptop naik & membesar -> refleksi muncul ->
       * brightness naik (dim terangkat) -> metadata ->
       * judul -> ENTER PROJECTS
       */

      tl.to(".mac-scale", { scale: 1, y: 0, duration: 3 }, 0)
        .to(".mac-glare", { opacity: 0.9, duration: 2 }, 0)
        .to(".ms-dim", { opacity: 0, duration: 2.5 }, 1.5)
        .fromTo(
          ".ms-meta",
          { y: 14 },
          { y: 0, opacity: 1, duration: 1.5 },
          4
        )
        .fromTo(
          ".ms-center",
          { y: 26 },
          { y: 0, opacity: 1, duration: 2.5 },
          5
        )
        .fromTo(
          ".ms-enter",
          { y: 16 },
          { y: 0, opacity: 1, duration: 1.5 },
          7.2
        )
        .to(".mac-scale", { scale: 1.03, duration: 3 }, 6)
        .fromTo(
          ".ms-bottom",
          { y: 12 },
          { y: 0, opacity: 1, duration: 1.5 },
          8
        );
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
      id="projects"
      className="studio relative h-[100svh] w-full overflow-hidden"
    >
      {/* WALL */}

      <div className="studio-wall" aria-hidden="true" />

      {/* DESK */}

      <div className="studio-desk" aria-hidden="true">
        <div className="studio-desk-top" />
        <div className="studio-desk-front" />
      </div>

      {/* MACBOOK */}

      <div className="mac-stage">
        <MacBook />
      </div>

      {/* CURVED TRANSITION — white curved band
          antara area putih dan area hitam.

          Teks dan tepi divider memakai kurva kuadratik
          yang SAMA PERSIS (M-100,B Q720,B+C 1540,B):
          divider hanya digeser turun bandGap satuan
          sehingga keduanya kongruen di semua ukuran layar.
          Tinggi kotak transisi mengikuti bandHeight lewat
          inline aspect-ratio di bawah. */}

      <div
        className="projects-transition"
        style={{
          aspectRatio: `1440 / ${bandHeight}`,
        }}
      >
        <div className="projects-blackbase" aria-hidden="true" />

        <svg
          className="projects-divider"
          viewBox={`0 0 1440 ${bandHeight}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="projectsBandFill"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              {/* atas menyatu dengan tone ujung meja */}
              <stop offset="0" stopColor="#ececec" />
              <stop offset="0.55" stopColor="#fafafa" />
              <stop offset="1" stopColor="#ffffff" />
            </linearGradient>
          </defs>

          {/* kurva identik dgn baseline teks + gap konstan,
              lalu ditutup ke atas menjadi shape putih */}
          <path
            d={dividerD}
            fill="url(#projectsBandFill)"
          />
        </svg>

        <div className="projects-loop">
          <CurvedLoop
            marqueeText="My Projects ✦ "
            speed={2}
            curveAmount={bandCurveAmount}
            height={bandHeight}
            baselineY={bandBaselineY}
            direction="left"
            interactive={true}
          />
        </div>
      </div>
    </section>
  );
}
