import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import PageTransition from "@/components/PageTransition";
import QuantProjectOverview from "@/components/quant/QuantProjectOverview";
import { projects } from "@/data/projects";

const QUANT_PROJECT_ID = "quantitative-research-toolkit";

type DetailPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: DetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);

  if (!project) {
    return { title: "Project Not Found | Muhammad Nihat" };
  }

  return {
    title: `${project.title} | Muhammad Nihat`,
    description: project.description,
  };
}

function Section({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16">
      <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.35em] text-white/35">
        {label}
      </p>

      <div className="max-w-3xl text-[15px] leading-relaxed text-zinc-300">
        {children}
      </div>
    </section>
  );
}

export default async function ProjectDetailPage({
  params,
}: DetailPageProps) {
  const { id } = await params;
  const project = projects.find(
    (item) => item.id === id
  );

  if (!project) notFound();

  /* Proyek Quantitative Research Toolkit memakai halaman
     overview khusus (Category A + B) yang mengarah ke
     halaman detail tiap modul. */
  if (id === QUANT_PROJECT_ID) {
    return <QuantProjectOverview />;
  }

  return (
    <main className="min-h-screen bg-black">
      <PageTransition>
        <article className="mx-auto max-w-5xl px-6 pb-28 pt-36 md:px-10">
          {/* BACK */}

          <Link
            href="/projects"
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
            Back to Projects
          </Link>

          {/* HEADER */}

          <header className="mt-14 border-b border-white/[0.07] pb-12">
            <div className="mb-6 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.3em] text-white/40">
              <span className="text-2xl font-black leading-none text-white/15">
                {project.number}
              </span>

              <span className="h-px w-8 bg-white/20" />

              <span>{project.category}</span>
            </div>

            <h1 className="text-4xl font-black uppercase tracking-tight text-white md:text-6xl">
              {project.title}
            </h1>

            <p className="mt-5 max-w-2xl text-lg text-zinc-400">
              {project.description}
            </p>
          </header>

          {/* HERO IMAGE */}

          <div className="mt-12 overflow-hidden rounded-xl border border-white/[0.08]">
            <img
              src={project.image}
              alt={project.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          {/* OVERVIEW / PROBLEM / SOLUTION */}

          <Section label="Overview">
            <p>{project.overview}</p>
          </Section>

          <Section label="Problem">
            <p>{project.problem}</p>
          </Section>

          <Section label="Solution">
            <p>{project.solution}</p>
          </Section>

          {/* FEATURES */}

          <Section label="Features">
            <ul className="space-y-2.5">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-3"
                >
                  <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-emerald-500/70" />
                  {feature}
                </li>
              ))}
            </ul>
          </Section>

          {/* TECHNOLOGY */}

          <Section label="Technology">
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="
                    rounded-full
                    border
                    border-white/[0.09]
                    px-3.5
                    py-1.5
                    text-[11px]
                    uppercase
                    tracking-wider
                    text-zinc-400
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </Section>

          {/* SCREENSHOTS */}

          <Section label="Screenshots">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot, index) => (
                <div
                  key={`${shot}-${index}`}
                  className="overflow-hidden rounded-lg border border-white/[0.07]"
                >
                  <img
                    src={shot}
                    alt={`${project.title} screenshot ${index + 1}`}
                    loading="lazy"
                    className="aspect-video w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </Section>

          {/* PROCESS / CHALLENGES / RESULT */}

          <Section label="Development Process">
            <p>{project.process}</p>
          </Section>

          <Section label="Challenges">
            <p>{project.challenges}</p>
          </Section>

          <Section label="Result">
            <p>{project.result}</p>
          </Section>

          {/* LINKS */}

          {(project.liveUrl || project.githubUrl) && (
            <div className="mt-20 flex flex-wrap gap-4 border-t border-white/[0.07] pt-10">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    bg-white
                    px-6
                    py-3
                    text-xs
                    font-semibold
                    uppercase
                    tracking-[0.2em]
                    text-black
                    transition-transform
                    hover:scale-[1.03]
                  "
                >
                  Live Demo{" "}
                  <span aria-hidden="true">&#8594;</span>
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-white/[0.14]
                    px-6
                    py-3
                    text-xs
                    font-semibold
                    uppercase
                    tracking-[0.2em]
                    text-zinc-200
                    transition-colors
                    hover:border-white/30
                  "
                >
                  GitHub{" "}
                  <span aria-hidden="true">&#8594;</span>
                </a>
              )}
            </div>
          )}
        </article>
      </PageTransition>
    </main>
  );
}
