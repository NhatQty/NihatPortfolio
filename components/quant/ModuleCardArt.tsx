import type { ReactElement } from "react";

import type { ModuleSlug } from "@/data/quant-content";

/*
 * Ilustrasi latar tiap kartu modul makro (Category A).
 *
 * Empat komposisi BERBEDA — bukan kartu identik yang cuma
 * berganti ikon:
 *
 *   nfp  — bar payrolls + baris tenaga kerja + garis konsensus
 *   cpi  — keranjang belanja + label harga + indeks harga konsumen
 *   ppi  — pabrik + gigi roda + tangga harga produsen
 *   fomc — gedung bank sentral + kurva imbal hasil 2s/10s + tangga suku bunga
 *
 * viewBox 400×300 dan container kartu memakai aspect-ratio 4/3,
 * jadi komposisi tampil utuh di grid4 kolom. Dua aturan komposisi
 * supaya aman saat container memotong:
 *   1. motif utama berada di pita tengah (x 106–294)
 *   2. bagian bawah (y > 210) hanya berisi detail sekunder,
 *      karena mobile memotong dari bawah
 *
 * Aksen mengikuti palet halaman: emerald #10B981 / ungu #A78BFA.
 */

const ACCENT: Partial<Record<ModuleSlug, string>> = {
  nfp: "#10B981",
  cpi: "#A78BFA",
  ppi: "#10B981",
  fomc: "#A78BFA",
};

const GRID_Y = [70, 110, 150, 190];
const GRID_X = [40, 120, 200, 280, 360];

/** Grid halus — dipakai bersama oleh keempat komposisi. */
function Grid() {
  return (
    <g stroke="#F5F5F5" strokeWidth="1">
      {GRID_Y.map((y) => (
        <line key={y} x1="0" y1={y} x2="400" y2={y} strokeOpacity="0.05" />
      ))}

      {GRID_X.map((x) => (
        <line
          key={x}
          x1={x}
          y1="28"
          x2={x}
          y2="214"
          strokeOpacity="0.03"
        />
      ))}
    </g>
  );
}

/* =========================================================
   NFP — tenaga kerja & data payroll
   ======================================================== */

const NFP_BARS = [56, 78, 50, 98, 70, 112, 90, 126, 104, 140, 120, 132];
const NFP_BASELINE = 196;
const NFP_START_X = 46;
const NFP_STEP = 26;
const NFP_BAR_W = 13;

function NfpScene() {
  const accent = ACCENT.nfp;

  const trend = NFP_BARS.map(
    (h, i) =>
      `${NFP_START_X + i * NFP_STEP + NFP_BAR_W / 2},${NFP_BASELINE - h - 9}`
  ).join(" ");

  return (
    <>
      <defs>
        <linearGradient id="macro-nfp-bars" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.5" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.05" />
        </linearGradient>
      </defs>

      <Grid />

      {/* Baris tenaga kerja — siluet pekerja */}
      <g
        stroke={accent}
        strokeOpacity="0.3"
        strokeWidth="1.5"
        fill={accent}
        fillOpacity="0.1"
        strokeLinejoin="round"
      >
        {Array.from({ length: 8 }, (_, i) => {
          const cx = 55 + i * 42;

          return (
            <g key={i}>
              <circle cx={cx} cy="30" r="5.5" />
              <path d={`M ${cx - 9},52 Q ${cx},39 ${cx + 9},52`} />
            </g>
          );
        })}
      </g>

      {/* Garis konsensus (forecast) */}
      <line
        x1="24"
        y1="118"
        x2="376"
        y2="118"
        stroke="#F5F5F5"
        strokeOpacity="0.2"
        strokeWidth="1"
        strokeDasharray="5 6"
      />

      {/* Bar payroll bulanan */}
      <g fill="url(#macro-nfp-bars)">
        {NFP_BARS.map((h, i) => (
          <rect
            key={i}
            x={NFP_START_X + i * NFP_STEP}
            y={NFP_BASELINE - h}
            width={NFP_BAR_W}
            height={h}
            rx="3"
          />
        ))}
      </g>

      {/* Sumbu dasar */}
      <line
        x1="30"
        y1={NFP_BASELINE}
        x2="370"
        y2={NFP_BASELINE}
        stroke="#F5F5F5"
        strokeOpacity="0.14"
        strokeWidth="1"
      />

      {/* Tren surprise di atas bar */}
      <polyline
        points={trend}
        fill="none"
        stroke={accent}
        strokeOpacity="0.55"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {NFP_BARS.map((h, i) =>
        i % 3 === 0 ? (
          <circle
            key={`dot-${i}`}
            cx={NFP_START_X + i * NFP_STEP + NFP_BAR_W / 2}
            cy={NFP_BASELINE - h - 9}
            r="3"
            fill={accent}
            fillOpacity="0.85"
          />
        ) : null
      )}
    </>
  );
}

/* =========================================================
   CPI — inflasi konsumen & keranjang belanja
   ======================================================== */

const CPI_LINE: [number, number][] = [
  [36, 182],
  [74, 168],
  [112, 174],
  [150, 150],
  [188, 158],
  [226, 134],
  [264, 142],
  [302, 118],
  [340, 106],
  [376, 96],
];

function CpiScene() {
  const accent = ACCENT.cpi;

  const line = CPI_LINE.map(([x, y]) => `${x},${y}`).join(" ");
  const area =
    `M ${CPI_LINE[0][0]},${CPI_LINE[0][1]} ` +
    CPI_LINE.slice(1)
      .map(([x, y]) => `L ${x},${y}`)
      .join(" ") +
    " L 376,204 L 36,204 Z";

  return (
    <>
      <defs>
        <linearGradient id="macro-cpi-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.34" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>

      <Grid />

      {/* Label harga — keranjang belanja konsumen */}
      <g stroke={accent} strokeWidth="1.6" strokeLinejoin="round">
        <path
          d="M 210,54 Q 246,24 282,54"
          fill="none"
          strokeOpacity="0.45"
        />
        <path
          d="M 204,56 L 288,56 L 278,98 L 214,98 Z"
          fillOpacity="0.07"
          strokeOpacity="0.5"
        />
        <path
          d="M 232,58 L 224,96 M 260,58 L 268,96 M 208,77 L 284,77"
          fill="none"
          strokeOpacity="0.22"
          strokeWidth="1.2"
        />
      </g>

      {/* Tag harga */}
      <g stroke={accent} strokeWidth="1.4">
        <rect
          x="112"
          y="36"
          width="54"
          height="24"
          rx="6"
          fillOpacity="0.06"
          strokeOpacity="0.35"
        />
        <circle cx="123" cy="48" r="2.5" fill={accent} fillOpacity="0.45" />
        <text
          x="147"
          y="53"
          fill={accent}
          fillOpacity="0.6"
          stroke="none"
          fontSize="13"
          fontWeight="700"
          textAnchor="middle"
        >
          %
        </text>

        <rect
          x="118"
          y="70"
          width="54"
          height="24"
          rx="6"
          fillOpacity="0.06"
          strokeOpacity="0.3"
        />
        <circle cx="129" cy="82" r="2.5" fill={accent} fillOpacity="0.4" />
        <text
          x="153"
          y="87"
          fill={accent}
          fillOpacity="0.5"
          stroke="none"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1"
          textAnchor="middle"
        >
          CPI
        </text>
      </g>

      {/* Garis konsensus */}
      <line
        x1="24"
        y1="146"
        x2="376"
        y2="146"
        stroke="#F5F5F5"
        strokeOpacity="0.18"
        strokeWidth="1"
        strokeDasharray="5 6"
      />

      {/* Area + indeks harga konsumen */}
      <path d={area} fill="url(#macro-cpi-area)" />
      <polyline
        points={line}
        fill="none"
        stroke={accent}
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx="376" cy="96" r="3.6" fill={accent} fillOpacity="0.9" />
    </>
  );
}

/* =========================================================
   PPI — produksi industri & harga produsen
   ======================================================== */

function PpiScene() {
  const accent = ACCENT.ppi;

  const teeth = Array.from({ length: 8 }, (_, i) => {
    const angle = (i * Math.PI) / 4;
    const cx = 262;
    const cy = 62;

    return {
      x1: cx + Math.cos(angle) * 28,
      y1: cy + Math.sin(angle) * 28,
      x2: cx + Math.cos(angle) * 36,
      y2: cy + Math.sin(angle) * 36,
    };
  });

  const STEPS: [number, number][] = [
    [40, 232],
    [96, 232],
    [96, 214],
    [152, 214],
    [152, 224],
    [208, 224],
    [208, 202],
    [264, 202],
    [264, 212],
    [320, 212],
    [320, 196],
    [376, 196],
  ];

  return (
    <>
      <Grid />

      {/* Asap cerobong */}
      <path
        d="M 111,60 C 104,50 116,44 109,34"
        fill="none"
        stroke="#F5F5F5"
        strokeOpacity="0.18"
        strokeWidth="1.4"
        strokeDasharray="3 5"
      />

      {/* Cerobong */}
      <rect
        x="104"
        y="66"
        width="14"
        height="52"
        fill={accent}
        fillOpacity="0.06"
        stroke={accent}
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />

      {/* Atap pabrik gigi gergaji */}
      <path
        d="M 96,118 L 128,92 L 128,118 L 160,92 L 160,118 L 192,92 L 192,118 L 224,92 L 224,118"
        fill="none"
        stroke={accent}
        strokeOpacity="0.5"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Badan pabrik + jendela */}
      <rect
        x="96"
        y="118"
        width="128"
        height="58"
        fill={accent}
        fillOpacity="0.06"
        stroke={accent}
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />

      <g fill="none" stroke={accent} strokeOpacity="0.25" strokeWidth="1.3">
        <rect x="112" y="134" width="16" height="16" />
        <rect x="152" y="134" width="16" height="16" />
        <rect x="192" y="134" width="16" height="16" />
      </g>

      {/* Gigi roda — mesin produksi */}
      <g stroke={accent} strokeLinecap="round">
        <circle
          cx="262"
          cy="62"
          r="26"
          fill={accent}
          fillOpacity="0.05"
          strokeOpacity="0.4"
          strokeWidth="1.6"
        />
        <circle
          cx="262"
          cy="62"
          r="10"
          fill="none"
          strokeOpacity="0.4"
          strokeWidth="1.4"
        />

        {teeth.map((tooth, i) => (
          <line
            key={i}
            x1={tooth.x1}
            y1={tooth.y1}
            x2={tooth.x2}
            y2={tooth.y2}
            strokeOpacity="0.38"
            strokeWidth="5"
          />
        ))}
      </g>

      {/* Tangga harga produsen */}
      <polyline
        points={STEPS.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        stroke={accent}
        strokeOpacity="0.45"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {STEPS.filter((_, i) => i % 2 === 0).map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="2.6"
          fill={accent}
          fillOpacity="0.55"
        />
      ))}
    </>
  );
}

/* =========================================================
   FOMC — bank sentral, imbal hasil & suku bunga
   ======================================================== */

function FomcScene() {
  const accent = ACCENT.fomc;

  const RATE_STEPS: [number, number][] = [
    [60, 236],
    [118, 236],
    [118, 220],
    [176, 220],
    [176, 230],
    [234, 230],
    [234, 212],
    [292, 212],
    [292, 224],
    [344, 224],
  ];

  return (
    <>
      <Grid />

      {/* Gedung bank sentral */}
      <path
        d="M 110,104 L 166,68 L 222,104 Z"
        fill={accent}
        fillOpacity="0.07"
        stroke={accent}
        strokeOpacity="0.45"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      <rect
        x="106"
        y="104"
        width="120"
        height="11"
        fill={accent}
        fillOpacity="0.05"
        stroke={accent}
        strokeOpacity="0.4"
        strokeWidth="1.4"
      />

      <g fill={accent} fillOpacity="0.05" stroke={accent} strokeOpacity="0.38">
        {[116, 138, 160, 182, 204].map((x) => (
          <rect key={x} x={x} y="118" width="10" height="48" strokeWidth="1.3" />
        ))}
      </g>

      <rect
        x="102"
        y="166"
        width="128"
        height="11"
        fill={accent}
        fillOpacity="0.05"
        stroke={accent}
        strokeOpacity="0.4"
        strokeWidth="1.4"
      />

      <g stroke={accent} strokeOpacity="0.3" strokeWidth="1.4">
        <line x1="94" y1="181" x2="238" y2="181" />
        <line x1="86" y1="193" x2="246" y2="193" />
      </g>

      {/* Kurva imbal hasil — 10Y (solid) vs 2Y (putus-putus) */}
      <path
        d="M 232,176 C 252,160 268,134 292,112"
        fill="none"
        stroke={accent}
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M 232,192 C 254,184 270,172 292,156"
        fill="none"
        stroke="#F5F5F5"
        strokeOpacity="0.3"
        strokeWidth="1.5"
        strokeDasharray="4 5"
        strokeLinecap="round"
      />

      <circle cx="292" cy="112" r="3.4" fill={accent} fillOpacity="0.9" />
      <circle cx="292" cy="156" r="3" fill="#F5F5F5" fillOpacity="0.45" />

      {/* Tangga perubahan suku bunga (bps) */}
      <polyline
        points={RATE_STEPS.map(([x, y]) => `${x},${y}`).join(" ")}
        fill="none"
        stroke={accent}
        strokeOpacity="0.45"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {RATE_STEPS.filter((_, i) => i % 2 === 0).map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="2.6"
          fill={accent}
          fillOpacity="0.55"
        />
      ))}
    </>
  );
}

/* ========================================================= */

const SCENES: Partial<Record<ModuleSlug, () => ReactElement>> = {
  nfp: NfpScene,
  cpi: CpiScene,
  ppi: PpiScene,
  fomc: FomcScene,
};

export default function ModuleCardArt({ slug }: { slug: ModuleSlug }) {
  const Scene = SCENES[slug];

  if (!Scene) return null;

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden="true"
      focusable="false"
    >
      <Scene />
    </svg>
  );
}
