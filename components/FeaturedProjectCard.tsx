"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import type { Project } from "@/data/projects";

/*
 * Featured project card — komposisi khusus ketika hanya ada
 * SATU proyek di grid, supaya halaman tidak terlihat kosong
 * secara tidak sengaja.
 *
 * Ketika proyek bertambah, ProjectGrid kembali memakai
 * ProjectCard biasa di dalam grid yang sama.
 *
 * Hover: thumbnail zoom halus, sparkline tergambar dari kiri
 * ke kanan (class .q-spark di globals.css), panah meluncur,
 * border berubah emerald (state aktif).
 */

const SPARK_D =
  "M24,196 L84,178 L144,186 L204,152 L264,162 L324,124 L376,96";

export default function FeaturedProjectCard({
  project,
}: {
  project: Project;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/projects/${project.id}`}
        className="
          q-card
          group
          block
          overflow-hidden
          rounded-xl
          border
          border-[rgba(255,255,255,0.08)]
          bg-[#17191C]
          transition-all
          duration-300
          hover:-translate-y-1.5
          hover:border-[rgba(16,185,129,0.45)]
        "
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
          {/* THUMBNAIL + SPARKLINE HOVER */}

          <div
            className="
              relative
              aspect-[16/10]
              overflow-hidden
              border-b
              border-[rgba(255,255,255,0.08)]
              lg:aspect-auto
              lg:min-h-[360px]
              lg:border-b-0
              lg:border-r
            "
          >
            <img
              src={project.image}
              alt={project.title}
              className="
                absolute
                inset-0
                h-full
                w-full
                object-cover
                transition-transform
                duration-700
                group-hover:scale-[1.04]
              "
            />

            {/* Sparkline yang tergambar saat hover */}

            <svg
              viewBox="0 0 400 250"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              <path
                className="q-spark"
                pathLength={1}
                d={SPARK_D}
                fill="none"
                stroke="#A78BFA"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
              />

              <circle
                className="q-spark-dot"
                cx={376}
                cy={96}
                r={4}
                fill="#10B981"
              />
            </svg>

            {/* NOMOR */}

            <span
              className="
                pointer-events-none
                absolute
                right-4
                top-3
                text-5xl
                font-black
                leading-none
                text-white/[0.08]
              "
            >
              {project.number}
            </span>

            {/* CHIP "FEATURED" */}

            <span
              className="
                absolute
                left-4
                top-4
                rounded-full
                border
                border-[rgba(255,255,255,0.14)]
                bg-[#0A0A0A]/85
                px-3
                py-1
                text-[10px]
                font-medium
                uppercase
                tracking-[0.25em]
                text-[#A3A3A3]
              "
            >
              Featured
            </span>
          </div>

          {/* INFO PANEL */}

          <div className="flex flex-col p-6 md:p-8">
            {/* Eyebrow */}

            <div
              className="
                flex
                items-center
                gap-3
                text-[10px]
                font-medium
                uppercase
                tracking-[0.28em]
                text-[#A3A3A3]
              "
            >
              <span>{project.number}</span>

              <span className="h-px w-5 bg-[rgba(255,255,255,0.2)]" />

              <span>{project.category}</span>
            </div>

            {/* JUDUL + DESKRIPSI */}

            <h2
              className="
                mt-4
                text-2xl
                font-black
                uppercase
                leading-[1.05]
                tracking-tight
                text-[#F5F5F5]
                md:text-3xl
              "
            >
              {project.title}
            </h2>

            <p className="mt-3 text-[14px] leading-relaxed text-[#A3A3A3]">
              {project.description}
            </p>

            {/* TEKNOLOGI */}

            <ul className="mt-5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <li
                  key={tech}
                  className="
                    rounded-full
                    border
                    border-[rgba(255,255,255,0.08)]
                    bg-[#202328]
                    px-3
                    py-1
                    text-[10px]
                    uppercase
                    tracking-wider
                    text-[#A3A3A3]
                  "
                >
                  {tech}
                </li>
              ))}
            </ul>

            {/* HIGHLIGHTS — memakai data proyek, mengisi ruang
                secara sadar tanpa mengarang angka */}

            <ul className="mt-6 space-y-2 border-t border-[rgba(255,255,255,0.08)] pt-5">
              {project.features.slice(0, 3).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#A3A3A3]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#10B981]"
                  />
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA */}

            <span
              className="
                mt-auto
                inline-flex
                items-center
                gap-2
                pt-7
                text-[11px]
                font-semibold
                uppercase
                tracking-[0.24em]
                text-[#A3A3A3]
                transition-colors
                duration-300
                group-hover:text-[#10B981]
              "
            >
              View Project
              <ArrowRight
                aria-hidden="true"
                className="
                  h-3.5
                  w-3.5
                  transition-transform
                  duration-300
                  group-hover:translate-x-1.5
                "
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
