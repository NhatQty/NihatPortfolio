import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import FeaturedProjectCard from "./FeaturedProjectCard";

/*
 * Grid proyek.
 *
 * - Hanya 1 proyek → komposisi featured (kartu besar dengan
 *   panel info) supaya tata letak tidak terlihat kosong.
 * - Lebih dari 1 → grid kartu biasa (md:2 / lg:3 kolom),
 *   komposisi tetap sama seperti sebelumnya.
 */
export default function ProjectGrid() {
  if (projects.length === 1) {
    return <FeaturedProjectCard project={projects[0]} />;
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={index}
        />
      ))}
    </div>
  );
}
