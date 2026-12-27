import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { AnimationProvider } from "@/components/animations/AnimationProvider";
import { Button, Container } from "@/components/ui/shared";
import { Photo } from "@/components/ui/Photo";
import { captions, type PhotoKey } from "@/data/photos";
import type { Project } from "@/data/projects";
import { ProjectCard } from "./Home";

export function Interior({ children }: { children: React.ReactNode }) {
  return (
    <main id="main">
      <Container className="interior">{children}</Container>
      <AnimationProvider />
    </main>
  );
}
type IntroProps = {
  label: string;
  title: string;
  description: string;
  image?: PhotoKey;
  parent?: [string, string];
};
function Breadcrumbs({ parent, title }: Pick<IntroProps, "parent" | "title">) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <ChevronRight size={14} />
      {parent && (
        <>
          <Link href={parent[1]}>{parent[0]}</Link>
          <ChevronRight size={14} />
        </>
      )}
      <span aria-current="page">{title}</span>
    </nav>
  );
}
export function PageHero({
  label,
  title,
  description,
  image,
  parent,
}: IntroProps) {
  return (
    <div className="page-top">
      <Breadcrumbs parent={parent} title={title} />
      <div className={image ? "page-lead illustrated" : "page-lead"}>
        <div>
          <p className="eyebrow">{label}</p>
          <h1>{title}</h1>
        </div>
        <p>{description}</p>
        {image && (
          <div className="lead-photo">
            <Photo
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 760px) 90vw, 50vw"
              src={"/images/" + image + ".webp"}
              alt={captions[image]}
            />
          </div>
        )}
      </div>
    </div>
  );
}
export function Notes({
  title,
  items,
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <section className="notes reveal">
      <h2>{title}</h2>
      <div>
        {items.map(([heading, text]) => (
          <div key={heading}>
            <h3>{heading}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function ConsultationCTA() {
  return (
    <section className="invitation reveal">
      <h2>Let’s talk about your space.</h2>
      <Button href="/contact#enquiry">
        Book a Consultation <ArrowRight size={18} />
      </Button>
    </section>
  );
}
export function RelatedProjects({ items }: { items: Project[] }) {
  if (!items.length) return null;
  return (
    <section className="related reveal">
      <div className="row">
        <h2>{items.length === 1 ? "Related Project" : "Related Projects"}</h2>
        <Link href="/projects" className="textlink">
          View All Projects <ArrowRight size={18} />
        </Link>
      </div>
      <div className="cards">
        {items.slice(0, 3).map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            sizes={
              items.length === 1
                ? "(max-width:760px) 90vw, 52vw"
                : items.length === 2
                  ? "(max-width:760px) 90vw, 45vw"
                  : "(max-width:760px) 90vw, (max-width:960px) 45vw, 30vw"
            }
          />
        ))}
      </div>
    </section>
  );
}
