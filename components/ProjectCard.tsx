"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/projects/${project.id}`}
        className="
          group
          block
          rounded-xl
          border
          border-[rgba(255,255,255,0.08)]
          bg-[#17191C]
          transition-all
          duration-300
          hover:-translate-y-1.5
          hover:border-[rgba(16,185,129,0.4)]
        "
      >
        {/* IMAGE */}

        <div className="relative aspect-[16/10] overflow-hidden rounded-t-xl border-b border-white/[0.06]">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-500
              group-hover:scale-[1.045]
            "
          />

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
        </div>

        {/* BODY */}

        <div className="p-6">
          <div
            className="
              mb-3
              flex
              items-center
              gap-3
              text-[10px]
              font-medium
              uppercase
              tracking-[0.25em]
              text-white/35
            "
          >
            <span>{project.number}</span>

            <span className="h-px w-5 bg-white/20" />

            <span>{project.category}</span>
          </div>

          <h3 className="text-lg font-semibold text-zinc-100">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="
                  rounded-full
                  border
                  border-white/[0.09]
                  px-2.5
                  py-1
                  text-[10px]
                  uppercase
                  tracking-wider
                  text-zinc-400
                "
              >
                {tech}
              </span>
            ))}
          </div>

          <div
            className="
              mt-5
              inline-flex
              items-center
              gap-2
              text-xs
              font-medium
              uppercase
              tracking-[0.22em]
              text-zinc-300
              transition-colors
              group-hover:text-[#10B981]
            "
          >
            View Project

            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
              &#8594;
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
