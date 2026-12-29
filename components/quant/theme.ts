/*
 * Palet halaman proyek Quantitative Research Toolkit.
 *
 * Aturan warna (konsisten di seluruh halaman proyek):
 * - Emerald  #10B981 → interaksi utama, state aktif, highlight terpilih.
 * - Ungu     #A78BFA → chart keuangan, visualisasi statistik, indikator kuantitatif.
 * - Abu      #A3A3A3 → informasi sekunder.
 * - Permukaan bertumpuk (#0A0A0A → #17191C → #202328) menciptakan kedalaman
 *   tanpa gradient atau neon.
 */

export const palette = {
  bg: "#0A0A0A",
  card: "#17191C",
  surface: "#202328",
  text: "#F5F5F5",
  muted: "#A3A3A3",
  accent: "#10B981",
  data: "#A78BFA",
  border: "rgba(255,255,255,0.08)",
} as const;

/** Kartu standar halaman proyek. */
export const CARD =
  "rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C]";

/** Permukaan sekunder di dalam kartu. */
export const SURFACE = "rounded-lg bg-[#202328]";

/** Label bagian editorial (uppercase tipis). */
export const LABEL =
  "text-[10px] font-medium uppercase tracking-[0.3em] text-[#A3A3A3]";

/** Chip tag / teknologi. */
export const CHIP =
  "rounded-full border border-[rgba(255,255,255,0.08)] bg-[#202328] px-3 py-1 text-[11px] uppercase tracking-wider text-[#A3A3A3]";

/** Teks isi paragraf. */
export const BODY = "text-[15px] leading-relaxed text-[#A3A3A3]";

/** Teks kecil sekunder. */
export const SMALL = "text-[12px] leading-relaxed text-[#A3A3A3]";

/** Angka / nilai data (statistik & chart). */
export const DATA_TEXT = "text-[#A78BFA]";

/** Interaksi utama / state aktif. */
export const ACCENT_TEXT = "text-[#10B981]";
