"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* =========================================================
   DATA
========================================================= */

type SpotlightItem = {
  name: string;
  logo: string;
  desc: string;
};

const DEVICON =
  "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

const spotlightItems: SpotlightItem[] = [
  {
    name: "Python",
    logo: `${DEVICON}/python/python-original.svg`,
    desc: "Core language for data & automation",
  },
  {
    name: "TypeScript",
    logo: `${DEVICON}/typescript/typescript-original.svg`,
    desc: "Type-safe JavaScript at scale",
  },
  {
    name: "JavaScript",
    logo: `${DEVICON}/javascript/javascript-original.svg`,
    desc: "Interactive web experiences",
  },
  {
    name: "Go",
    logo: `${DEVICON}/go/go-original.svg`,
    desc: "Fast, concurrent backend services",
  },
  {
    name: "React",
    logo: `${DEVICON}/react/react-original.svg`,
    desc: "Component-based UI development",
  },
  {
    name: "Next.js",
    logo: `${DEVICON}/nextjs/nextjs-original.svg`,
    desc: "Full-stack React framework",
  },
  {
    name: "MySQL",
    logo: `${DEVICON}/mysql/mysql-original.svg`,
    desc: "Relational database engine",
  },
  {
    name: "Power BI",
    logo: "/icons/powerbi.png",
    desc: "Dashboards & BI reporting",
  },
  {
    name: "TradingView",
    logo: "https://cdn.simpleicons.org/tradingview/2962FF",
    desc: "Charting & market analysis",
  },
  {
    name: "Exness",
    logo: "/icons/exness.png",
    desc: "Forex & CFD broker platform",
  },
  {
    name: "Neubro AI",
    logo: "/icons/neubroai.webp",
    desc: "AI-assisted market insight",
  },
  {
    name: "MetaTrader 5",
    logo: "/icons/mt5.png",
    desc: "Trade execution & testing",
  },
  {
    name: "FX Replay",
    logo: "/icons/fxreplay.png",
    desc: "Backtesting & trade replay",
  },
];

/*
 * gap    = jeda progress antar minicard yang terbang
 * speed  = porsi progress yang dipakai tiap penerbangan
 * arcRadius = lengkungan horizontal kurva bezier
 * Ketiganya saling tergantung. Dengan 15 item, last flight
 * harus selesai tepat di switchProgress = 1:
 * 14 * gap + speed = 1  ->  gap 0.05 + speed 0.3.
 */
const config = { gap: 0.05, speed: 0.3, arcRadius: 500 };

/* =========================================================
   MAIN TECH STACK — TELESCOPE SPOTLIGHT
========================================================= */

export default function TechStack() {
  /*
   * Ref ini menempel LANGSUNG ke <section className="spotlight">
   * karena node yang sama adalah trigger SEKALIGUS pin target.
   */
  const rootRef = useRef<HTMLElement | null>(null);
  const beneathRef = useRef<HTMLDivElement | null>(null);
  const beyondRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const titlesRef = useRef<HTMLDivElement | null>(null);
  const titlesContainerRef = useRef<HTMLDivElement | null>(
    null
  );
  const titleRefs = useRef<Array<HTMLHeadingElement | null>>(
    []
  );
  const imageRefs = useRef<Array<HTMLDivElement | null>>([]);

  /*
   * Judul aktif dipegang React state — dipakai untuk
   * highlight judul yang lewat di tengah viewfinder.
   */
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    let cancelled = false;
    let currentActiveIndex = 0;

    const ctx = gsap.context(() => {
      if (
        window.matchMedia("(prefers-reduced-motion: reduce)")
          .matches
      ) {
        /*
         * Tanpa animasi: tampilkan frame statis —
         * panel putih full + dua kata di tengah.
         */
        gsap.set(".spotlight-bg", { scale: 1 });

        return;
      }

      /* =====================================================
          LOOKUPS (scoped ke root)
      ====================================================== */

      const introTextElements = [
        beneathRef.current,
        beyondRef.current,
      ].filter(
        (element): element is HTMLDivElement =>
          element !== null
      );

      const bgPanel =
        root.querySelector<HTMLElement>(".spotlight-bg");

      const titleElements = titleRefs.current;
      const imageElements = imageRefs.current;

      /* =====================================================
          INITIAL STATE + PRELOAD LOGO
      ====================================================== */

      imageElements.forEach((image) => {
        gsap.set(image, { opacity: 0 });
      });

      spotlightItems.forEach(({ logo }) => {
        const preload = new Image();
        preload.src = logo;
      });

      /* =====================================================
          ARC GEOMETRY — dihitung sekali saat mount
      ====================================================== */

      const containerWidth = window.innerWidth * 0.3;
      const containerHeight = window.innerHeight;

      const arcStartX = containerWidth - 220;
      const arcStartY = -200;
      const arcEndY = containerHeight + 200;
      const arcControlPointX = arcStartX + config.arcRadius;
      const arcControlPointY = containerHeight / 2;

      function getBezierPosition(t: number) {
        const x =
          (1 - t) * (1 - t) * arcStartX +
          2 * (1 - t) * t * arcControlPointX +
          t * t * arcStartX;

        const y =
          (1 - t) * (1 - t) * arcStartY +
          2 * (1 - t) * t * arcControlPointY +
          t * t * arcEndY;

        return { x, y };
      }

      function getImgProgressState(
        index: number,
        overallProgress: number
      ) {
        const startTime = index * config.gap;
        const endTime = startTime + config.speed;

        if (overallProgress < startTime) return -1;
        if (overallProgress > endTime) return 2;

        return (
          (overallProgress - startTime) / config.speed
        );
      }

      /* =====================================================
          SATU SCROLLTRIGGER — pin + scrub, tanpa timeline
      ====================================================== */

      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: `+=${window.innerHeight * 10}px`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;

          if (progress <= 0.2) {
            /* PHASE 1 — split kata + zoom-reveal panel putih */

            const animationProgress = progress / 0.2;

            gsap.set(introTextElements[0], {
              x:
                -animationProgress *
                window.innerWidth *
                0.6,
              opacity: 1,
            });

            gsap.set(introTextElements[1], {
              x:
                animationProgress *
                window.innerWidth *
                0.6,
              opacity: 1,
            });

            gsap.set(bgPanel, {
              scale: animationProgress,
            });

            imageElements.forEach((image) => {
              gsap.set(image, { opacity: 0 });
            });

            gsap.set(headerRef.current, { opacity: 0 });

            gsap.set(titlesContainerRef.current, {
              "--before-opacity": "0",
              "--after-opacity": "0",
            });
          } else if (progress <= 0.25) {
            /* PHASE 2 — handoff ke viewfinder */

            gsap.set(bgPanel, { scale: 1 });

            introTextElements.forEach((element) => {
              gsap.set(element, { opacity: 0 });
            });

            imageElements.forEach((image) => {
              gsap.set(image, { opacity: 0 });
            });

            gsap.set(headerRef.current, { opacity: 1 });

            gsap.set(titlesContainerRef.current, {
              "--before-opacity": "1",
              "--after-opacity": "1",
            });
          } else if (progress <= 0.95) {
            /* PHASE 3 — titles scroll + penerbangan bezier */

            gsap.set(bgPanel, { scale: 1 });

            introTextElements.forEach((element) => {
              gsap.set(element, { opacity: 0 });
            });

            gsap.set(headerRef.current, { opacity: 1 });

            gsap.set(titlesContainerRef.current, {
              "--before-opacity": "1",
              "--after-opacity": "1",
            });

            const titles = titlesRef.current;

            if (!titles) return;

            const switchProgress =
              (progress - 0.25) / 0.7;

            const startPosition = window.innerHeight;
            const targetPosition = -titles.scrollHeight;
            const currentY =
              startPosition -
              switchProgress *
                (startPosition - targetPosition);

            gsap.set(titles, { y: currentY });

            imageElements.forEach((image, index) => {
              const imageProgress = getImgProgressState(
                index,
                switchProgress
              );

              if (
                imageProgress < 0 ||
                imageProgress > 1
              ) {
                gsap.set(image, { opacity: 0 });

                return;
              }

              const position =
                getBezierPosition(imageProgress);

              gsap.set(image, {
                x: position.x - 100,
                y: position.y - 75,
                opacity: 1,
              });
            });

            /* Deteksi judul terdekat dari center viewport */

            let closestIndex = 0;
            let closestDistance = Infinity;

            titleElements.forEach((title, index) => {
              if (!title) return;

              const rect =
                title.getBoundingClientRect();

              const distance = Math.abs(
                rect.top +
                  rect.height / 2 -
                  window.innerHeight / 2
              );

              if (distance < closestDistance) {
                closestDistance = distance;
                closestIndex = index;
              }
            });

            if (closestIndex !== currentActiveIndex) {
              currentActiveIndex = closestIndex;
              setActiveIndex(closestIndex);
            }
          } else {
            /* PHASE 4 — exit sebelum pin lepas */

            gsap.set(headerRef.current, { opacity: 0 });

            gsap.set(titlesContainerRef.current, {
              "--before-opacity": "0",
              "--after-opacity": "0",
            });
          }
        },
      });
    }, rootRef);

    document.fonts.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      setActiveIndex(0);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      id="tech-stack"
      className="spotlight"
    >
      {/* =============================================
          INTRO WORDS — split ke dua sisi
      ============================================== */}

      <div className="spotlight-intro-text-wrapper">
        <div
          ref={beneathRef}
          className="spotlight-intro-text"
        >
          <p>Tech</p>
        </div>

        <div
          ref={beyondRef}
          className="spotlight-intro-text"
        >
          <p>Stack</p>
        </div>
      </div>

      {/* =============================================
          FULL-BLEED BACKGROUND — panel putih
      ============================================== */}

      <div className="spotlight-bg" />

      {/* =============================================
          VIEWFINDER — kolom judul lewat diamond clip
      ============================================== */}

      <div
        ref={titlesContainerRef}
        className="spotlight-titles-container"
      >
        <div ref={titlesRef} className="spotlight-titles">
          {spotlightItems.map((item, index) => (
            <h3
              key={item.name}
              ref={(element) => {
                titleRefs.current[index] = element;
              }}
              style={{
                opacity: index === activeIndex ? 1 : 0.25,
              }}
            >
              {item.name}
            </h3>
          ))}
        </div>
      </div>

      {/* =============================================
          MINICARDS — terbang lewat kanvas setengah kanan
      ============================================== */}

      <div className="spotlight-images">
        {spotlightItems.map((item, index) => (
          <div
            key={item.name}
            ref={(element) => {
              imageRefs.current[index] = element;
            }}
            className="spotlight-img"
          >
            <img src={item.logo} alt="" loading="lazy" />

            <span className="name">{item.name}</span>

            <span className="desc">{item.desc}</span>
          </div>
        ))}
      </div>

      {/* =============================================
          HEADER LABEL
      ============================================== */}

      <div ref={headerRef} className="spotlight-header">
        <p>Tech Stack</p>
      </div>
    </section>
  );
}
