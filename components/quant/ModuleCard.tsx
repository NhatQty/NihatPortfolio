import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

import { MODULE_ICONS } from "@/components/quant/moduleIcons";
import type { MacroModule, ModuleSlug } from "@/data/quant-content";

import cpiBackground from "@/cpi_background.png";
import fomcBackground from "@/fomc_background.png";
import nfpBackground from "@/nfp_background.png";
import ppiBackground from "@/ppi_background.png";

import "./module-card.css";

/*
 * Kartu modul makro (Category A) di halaman overview proyek.
 *
 * Latar tiap kartu adalah foto "Earth from Space" yang BERBEDA
 * per modul — foto dipakai sebagai background penuh (cover),
 * bukan ilustrasi SVG. Di atasnya ada veil untuk keterbacaan,
 * nomor proyek translusen, ikon, judul, deskripsi pendek, tag
 * metodologi dan CTA "Explore Module".
 *
 * Aksen per kartu — NFP/PPI emerald, CPI/FOMC ungu — dikirim ke
 * CSS lewat --macro-accent; foto lewat --macro-photo dan
 * --macro-photo-position. Gerak memakai dua timing saja:
 * 300ms untuk state, 700ms untuk foto latar.
 */

const ACCENT: Partial<Record<ModuleSlug, string>> = {
  nfp: "#10B981",
  cpi: "#A78BFA",
  ppi: "#10B981",
  fomc: "#A78BFA",
};

/*
 * Foto latar + posisi crop per modul.
 *
 * Import statik PNG di Next 16 mengembalikan StaticImageData,
 * jadi yang dipakai adalah `.src`-nya.
 *
 * `position` disetel per foto (bukan seragam center) supaya
 * objek utama — bumi dari luar angkasa plus subjek kartu —
 * tetap masuk frame, sementara judul bawaan di sisi kiri gambar
 * tidak ikut terpotong masuk ke dalam kartu.
 */

const PHOTO: Partial<Record<ModuleSlug, { src: string; position: string }>> =
  {
    nfp: { src: nfpBackground.src, position: "75% 50%" },
    cpi: { src: cpiBackground.src, position: "80% 50%" },
    ppi: { src: ppiBackground.src, position: "78% 50%" },
    fomc: { src: fomcBackground.src, position: "94% 50%" },
  };

export default function ModuleCard({
  module,
  href,
}: {
  module: MacroModule;
  href: string;
}) {
  const Icon = MODULE_ICONS[module.slug] ?? MODULE_ICONS.nfp;
  const accent = ACCENT[module.slug] ?? "#10B981";
  const photo = PHOTO[module.slug];

  return (
    <Link
      href={href}
      className="macro-card"
      style={
        {
          "--macro-accent": accent,
          "--macro-photo": photo ? `url(${photo.src})` : undefined,
          "--macro-photo-position": photo?.position ?? "center",
        } as CSSProperties
      }
    >
      {/* LAYER 1 — foto Earth from Space (background penuh kartu) */}

      <span className="macro-card__photo" aria-hidden="true" />

      {/* LAYER 2–6 — veil, glow, grain, nomor, hairline */}

      <span className="macro-card__veil" aria-hidden="true" />
      <span className="macro-card__glow" aria-hidden="true" />
      <span className="macro-card__grain" aria-hidden="true" />

      <span className="macro-card__index" aria-hidden="true">
        {module.index}
      </span>

      <span className="macro-card__rule" aria-hidden="true" />

      {/* IKON — overlay di atas foto, sejajar dengan nomor */}

      <span className="macro-card__icon">
        <Icon aria-hidden="true" className="h-5 w-5" />
      </span>

      {/* LAYER 7 — konten */}

      <div className="macro-card__body">
        <h3 className="macro-card__title">{module.name}</h3>

        <p className="macro-card__text">{module.blurb}</p>

        <ul className="macro-card__tags">
          {module.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <span className="macro-card__cta">
          Explore Module
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
