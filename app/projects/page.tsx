import type { Metadata } from "next";
import Link from "next/link";

import PageTransition from "@/components/PageTransition";
import ProjectGrid from "@/components/ProjectGrid";

export const metadata: Metadata = {
  title: "My Projects | Muhammad Nihat",
  description:
    "A collection of things I've built — web development, data analytics, and machine learning projects.",
};

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black">
      {/* BACKGROUND — gambar abstrak gelap + overlay supaya teks tetap terbaca */}
      <div className="pointer-events-none fixed inset-0">
        <div
          className="
            absolute
            inset-0
            bg-cover
            bg-center
            bg-no-repeat
            opacity-90
          "
          style={{ backgroundImage: "url(/images/projects-bg.jpeg)" }}
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-b
            from-black/40
            via-black/70
            to-black
          "
        />

        {/* Vignette kiri-kanan biar fokus ke konten */}
        <div
          className="
            absolute
            inset-0
            bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.75)_100%)]
          "
        />
      </div>

      <PageTransition>
        <div className="relative mx-auto max-w-6xl px-6 pb-28 pt-36 md:px-10">
          {/* HEADER */}

          <header className="mb-16">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-white/40">
              Portfolio
            </p>

            <h1
              className="
                text-5xl
                font-black
                uppercase
                leading-[0.95]
                tracking-tight
                text-white
                md:text-7xl
              "
            >
              My Projects
            </h1>

            <p className="mt-4 text-zinc-400">
              A collection of things I&apos;ve built.
            </p>
          </header>

          {/* GRID */}

          <ProjectGrid />

          {/* BACK HOME */}

          <div className="mt-20 border-t border-white/[0.07] pt-8">
            <Link
              href="/"
              className="
                inline-flex
                items-center
                gap-2
                text-xs
                font-medium
                uppercase
                tracking-[0.25em]
                text-zinc-400
                transition-colors
                hover:text-white
              "
            >
              <span aria-hidden="true">&#8592;</span>
              Back to Home
            </Link>
          </div>
        </div>
      </PageTransition>
    </main>
  );
}
