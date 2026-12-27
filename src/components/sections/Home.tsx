import { Photo as Image } from "@/components/ui/Photo";
import Link from "next/link";
import { getImageProps } from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  House,
  Leaf,
  Star,
  MessageCircleMore,
  Layers,
  Plus,
} from "lucide-react";
import { site } from "@/config/site";
import { steps, questions, highlights } from "@/data/home";
import { rooms } from "@/data/rooms";
import { projects } from "@/data/projects";
import { captions } from "@/data/photos";
import { Button, Container, SectionHeading } from "@/components/ui/shared";
import { RoomControls } from "./RoomControls";
export function HeroSection() {
  const { props: mobile } = getImageProps({
    src: "/images/hero-mobile.webp",
    alt: "",
    fill: true,
    sizes: "440px",
  });
  return (
    <section className="hero">
      <picture className="hero-photo">
        <source
          media="(max-width: 560px)"
          srcSet={mobile.srcSet}
          sizes={mobile.sizes}
        />
        <Image
          src="/images/hero.webp"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 680px) 680px, 100vw"
          alt="Sunlit lounge with an ivory sofa, olive cushions and oak coffee table overlooking a garden"
        />
      </picture>
      <Container>
        <div className="intro">
          <p className="eyebrow">Interior Design Studio</p>
          <h1>
            {site.headline[0]}
            <br />
            {site.headline[1]}
          </h1>
          <p>{site.description}</p>
          <div className="actions">
            <Button href="#projects" secondary>
              Explore Projects <ArrowRight size={17} />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
export function ServiceHighlights() {
  return (
    <section className="strip" aria-label="Studio services">
      <Container className="grid grid-cols-2 lg:grid-cols-4">
        {highlights.map(([name, copy], i) => {
          const Icon = [House, Building2, Leaf, Star][i];
          return (
            <div key={name}>
              <Icon strokeWidth={1.35} />
              <div>
                <strong>{name}</strong>
                <p>{copy}</p>
              </div>
            </div>
          );
        })}
      </Container>
    </section>
  );
}
function RoomCard({ room }: { room: (typeof rooms)[number] }) {
  return (
    <Link className="room card" href={"/inspiration/" + room.slug}>
      <div>
        <Image
          src={"/images/" + room.slug + ".webp"}
          fetchPriority="low"
          fill
          sizes="(max-width:760px) 73vw, (max-width:960px) 32vw, (min-width:1625px) 350px, 22vw"
          alt={captions[room.slug]}
        />
      </div>
      <h3>
        {room.title}
        <ArrowRight />
      </h3>
    </Link>
  );
}
export function BrowseByRoom() {
  return (
    <section id="browse" className="browse reveal">
      <div>
        <SectionHeading label="Get inspired" title="Browse by Room" />
        <p>Find ideas for every space in your home.</p>
        <RoomControls />
      </div>
      <div id="rooms">
        {rooms.map((room) => (
          <RoomCard key={room.slug} room={room} />
        ))}
      </div>
    </section>
  );
}
export function ProjectCard({
  project,
  eager = false,
  sizes = "(max-width:760px) 90vw, (min-width:1625px) 460px, 30vw",
}: {
  project: (typeof projects)[number];
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <Link href={"/projects/" + project.slug} className="project card">
      <Image
        src={"/images/" + project.image + ".webp"}
        alt={captions[project.image]}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "auto" : "low"}
        fill
        sizes={sizes}
      />
      <div>
        <span>{project.category} · Concept</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
      <ArrowUpRight />
    </Link>
  );
}
export function FeaturedProjects() {
  return (
    <section id="projects" className="reveal">
      <div className="row">
        <div>
          <SectionHeading label="Our work" title="Featured Projects" />
        </div>
        <Link href="/projects" className="textlink">
          View All Projects <ArrowRight size={18} />
        </Link>
      </div>
      <div className="cards">
        {projects
          .filter((project) => project.featured)
          .map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
      </div>
    </section>
  );
}
export function DesignProcess() {
  return (
    <section className="process reveal">
      <div>
        <SectionHeading label="How we work" title="Our Design Process" />
      </div>
      {steps.map(([title, text], i) => {
        const Icon = [MessageCircleMore, Layers, House][i];
        return (
          <div key={title}>
            <Icon strokeWidth={1.4} />
            <div>
              <h3>
                <span>0{i + 1}</span>
                {title}
              </h3>
              <p>{text}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
export function FAQSection({
  items = questions,
}: {
  items?: readonly (readonly string[])[];
}) {
  return (
    <section className="faq reveal">
      <div>
        <SectionHeading
          label="Good to know"
          title="Frequently Asked Questions"
        />
      </div>
      <div>
        {items.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={19} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
