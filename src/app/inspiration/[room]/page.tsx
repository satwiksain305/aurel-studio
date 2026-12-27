import { notFound } from "next/navigation";
import { rooms } from "@/data/rooms";
import { projects } from "@/data/projects";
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
  return rooms.map(({ slug }) => ({ room: slug }));
}
async function getRoom({ params }: PageProps<"/inspiration/[room]">) {
  const { room } = await params;
  return rooms.find((item) => item.slug === room) ?? notFound();
}
export async function generateMetadata(
  props: PageProps<"/inspiration/[room]">,
) {
  const room = await getRoom(props);
  return pageMetadata(
    { title: room.title + " ideas", description: room.description },
    "/inspiration/" + room.slug,
    room.slug,
  );
}
export default async function Inspiration(
  props: PageProps<"/inspiration/[room]">,
) {
  const room = await getRoom(props);
  return (
    <Interior>
      <PageHero
        title={room.title}
        label="Room inspiration"
        parent={["Browse by Room", "/#browse"]}
        description={room.description}
      />
      <Gallery title="Ideas in pictures" images={room.gallery} />
      <Notes
        title="Bring it home"
        items={[
          ["A place to start", room.idea],
          ["Colours & materials", room.palette],
          ["Before you decide", room.practical],
        ]}
      />
      <RelatedProjects
        items={projects.filter((p) => p.rooms.includes(room.slug))}
      />
      <ConsultationCTA />
    </Interior>
  );
}
