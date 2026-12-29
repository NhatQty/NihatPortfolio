import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { moduleIcon } from "@/components/quant/moduleIcons";
import type { MacroModule } from "@/data/quant-content";

/*
 * Kartu modul makro (Category A) di halaman overview proyek.
 *
 * Ikon berbeda per modul, konsep analitik, tag teknologi,
 * dan interaksi "Explore Module" dengan panah meluncur.
 * Hover: terangkat halus + border emerald (state aktif).
 */

export default function ModuleCard({
  module,
  href,
}: {
  module: MacroModule;
  href: string;
}) {
  const Icon = moduleIcon(module.slug);

  return (
    <Link
      href={href}
      className="group flex flex-col rounded-xl border border-[rgba(255,255,255,0.08)] bg-[#17191C] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(16,185,129,0.4)]"
    >
      {/* HEADER: ikon + index */}

      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.08)] bg-[#202328] transition-colors duration-300 group-hover:border-[rgba(16,185,129,0.35)] group-hover:bg-[rgba(16,185,129,0.08)]">
          <Icon
            aria-hidden="true"
            className="h-5 w-5 text-[#A3A3A3] transition-colors duration-300 group-hover:text-[#10B981]"
          />
        </span>

        <span className="text-[10px] font-semibold tracking-[0.2em] text-[#A3A3A3]">
          {module.index}
        </span>
      </div>

      {/* NAMA + DESKRIPSI */}

      <h3 className="mt-4 text-[15px] font-semibold leading-snug text-[#F5F5F5]">
        {module.name}
      </h3>

      <p className="mt-2 text-[12px] leading-relaxed text-[#A3A3A3]">
        {module.short}
      </p>

      {/* KONSEP ANALITIK */}

      <ul className="mt-4 space-y-1.5">
        {module.concepts.map((concept) => (
          <li
            key={concept}
            className="flex items-start gap-2 text-[11.5px] leading-snug text-[#A3A3A3]"
          >
            <span
              aria-hidden="true"
              className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-[#A78BFA]"
            />
            {concept}
          </li>
        ))}
      </ul>

      {/* TAG */}

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {module.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-[rgba(255,255,255,0.08)] bg-[#202328] px-2.5 py-0.5 text-[10px] tracking-wide text-[#A3A3A3]"
          >
            {tag}
          </li>
        ))}
      </ul>

      {/* CTA */}

      <span className="mt-5 inline-flex items-center gap-2 border-t border-[rgba(255,255,255,0.08)] pt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A3A3A3] transition-colors duration-300 group-hover:text-[#10B981]">
        Explore Module
        <ArrowUpRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
        />
      </span>
    </Link>
  );
}
