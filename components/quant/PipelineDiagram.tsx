import { Fragment } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";

import { PIPELINE_STEPS, VOTE_NOTE } from "@/data/quant-content";

/*
 * Diagram alur metodologi voting.
 *
 * - Mobile  : satu kolom, panah ke bawah di antara langkah.
 * - Tablet  : dua kolom tanpa panah (nomor urut menjelaskan alur).
 * - Desktop : satu baris horizontal dengan panah ke kanan.
 *
 * Langkah "Minimum 3 of 5 Votes" diberi border emerald karena
 * ia state aktif inti dari mekanisme voting; nomor langkah
 * memakai ungu (indikator kuantitatif).
 */
export default function PipelineDiagram() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:flex xl:gap-2">
        {PIPELINE_STEPS.map((step, index) => {
          const isThreshold = step.title.startsWith("Minimum");

          return (
            <Fragment key={step.index}>
              <div
                className={[
                  "relative flex-1 rounded-xl border p-4 xl:p-3.5",
                  isThreshold
                    ? "border-[rgba(16,185,129,0.4)] bg-[rgba(16,185,129,0.06)]"
                    : "border-[rgba(255,255,255,0.08)] bg-[#17191C]",
                ].join(" ")}
              >
                <span
                  className={[
                    "block text-[10px] font-semibold tracking-[0.2em]",
                    isThreshold ? "text-[#10B981]" : "text-[#A78BFA]",
                  ].join(" ")}
                >
                  {step.index}
                </span>

                <h3
                  className={[
                    "mt-2 text-[13px] font-semibold leading-snug",
                    isThreshold
                      ? "text-[#F5F5F5]"
                      : "text-[#F5F5F5]",
                  ].join(" ")}
                >
                  {step.title}
                </h3>

                <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#A3A3A3]">
                  {step.detail}
                </p>
              </div>

              {index < PIPELINE_STEPS.length - 1 && (
                <>
                  {/* Penghubung vertikal — hanya di mobile. */}
                  <div className="flex items-center justify-center py-0.5 md:hidden">
                    <ArrowDown
                      aria-hidden="true"
                      className="h-4 w-4 text-[#A3A3A3]/50"
                    />
                  </div>

                  {/* Penghubung horizontal — hanya di desktop lebar. */}
                  <div className="hidden items-center justify-center xl:flex">
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#A3A3A3]/50"
                    />
                  </div>
                </>
              )}
            </Fragment>
          );
        })}
      </div>

      <p className="mt-5 border-l-2 border-[#10B981] bg-[#17191C] py-4 pl-4 pr-4 text-[13px] leading-relaxed text-[#A3A3A3]">
        {VOTE_NOTE}
      </p>
    </div>
  );
}
