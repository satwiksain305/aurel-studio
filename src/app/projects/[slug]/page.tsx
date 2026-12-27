import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { rooms } from "@/data/rooms";
import {
  Interior,
  PageHero,
  Notes,
  RelatedProjects,
  ConsultationCTA,
} from "@/components/sections/Interior";
import { Gallery } from "@/components/sections/Gallery";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function getProject({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}
export async function generateMetadata(props: PageProps<"/projects/[slug]">) {
  const project = await getProject(props);
  return pageMetadata(
    { title: project.title, description: project.overview },
    "/projects/" + project.slug,
    project.image,
  );
}
export default async function ProjectDetails(
  props: PageProps<"/projects/[slug]">,
) {
  const project = await getProject(props);
  const related = projects.filter(
    (p) =>
      p !== project &&
      p.services.some((service) => project.services.includes(service)),
  );
  return (
    <Interior>
      <PageHero
        title={project.title}
        label={project.category + " · Concept design"}
        description={project.overview}
        image={project.image}
        parent={["Our Work", "/projects"]}
      />
      <section>
        <h2 className="sr-only">Spaces in this concept</h2>
        <div className="space-links">
          {rooms
            .filter((room) => project.rooms.includes(room.slug))
            .map((room) => (
              <Link key={room.slug} href={"/inspiration/" + room.slug}>
                {room.title} ↗
              </Link>
            ))}
          {project.spaces?.map((space) => (
            <span key={space}>{space}</span>
          ))}
        </div>
      </section>
      <Gallery title="Inside the concept" images={project.gallery} />
      <Notes
        title="Design notes"
        items={[
          ["The idea", project.concept],
          ["Colour & materials", project.materials],
        ]}
      />
      <RelatedProjects items={related} />
      <ConsultationCTA />
    </Interior>
  );
}
