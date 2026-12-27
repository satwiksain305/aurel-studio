import { Suspense } from "react";
import { projects } from "@/data/projects";
import { rooms } from "@/data/rooms";
import {
  Interior,
  PageHero,
  ConsultationCTA,
} from "@/components/sections/Interior";
import { ProjectCard } from "@/components/sections/Home";
import {
  FilterBar,
  ProjectFilters,
} from "@/components/sections/ProjectFilters";
import { pageMetadata } from "@/lib/metadata";
const intro = {
  title: "Our Work",
  label: "Concept portfolio",
  description:
    "Explore homes and workplaces through the details that shape them, from a window-side desk to a kitchen made for gathering.",
};
export const metadata = pageMetadata(intro, "/projects", "quiet");
export default function Projects() {
  const entries = projects.map((p) => [p.category.toLowerCase(), ...p.rooms]);
  const filters = [
    { slug: "", title: "All Projects" },
    ...Array.from(new Set(projects.map((p) => p.category)), (title) => ({
      slug: title.toLowerCase(),
      title,
    })),
    ...rooms
      .filter((room) => entries.some((tags) => tags.includes(room.slug)))
      .map(({ slug, title }) => ({ slug, title })),
  ];
  const cards = projects.map((project, index) => (
    <ProjectCard
      key={project.slug}
      project={project}
      eager={index < 2}
      sizes="(max-width:760px) 90vw, (min-width:1625px) 705px, 45vw"
    />
  ));
  return (
    <Interior>
      <PageHero {...intro} />
      <h2 className="sr-only">Project concepts</h2>
      <Suspense
        fallback={
          <section aria-label="Portfolio" aria-busy="true">
            <FilterBar filters={filters} />
            <div className="portfolio">{cards}</div>
          </section>
        }
      >
        <ProjectFilters filters={filters} entries={entries}>
          {cards}
        </ProjectFilters>
      </Suspense>
      <ConsultationCTA />
    </Interior>
  );
}
