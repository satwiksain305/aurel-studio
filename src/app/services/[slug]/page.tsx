import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import {
  Interior,
  PageHero,
  Notes,
  RelatedProjects,
  ConsultationCTA,
} from "@/components/sections/Interior";
import { FAQSection } from "@/components/sections/Home";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
async function getService({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  return services.find((service) => service.slug === slug) ?? notFound();
}
export async function generateMetadata(props: PageProps<"/services/[slug]">) {
  const service = await getService(props);
  return pageMetadata(service, "/services/" + service.slug, service.image);
}
export default async function ServiceDetails(
  props: PageProps<"/services/[slug]">,
) {
  const service = await getService(props);
  return (
    <Interior>
      <PageHero
        {...service}
        parent={["Services", "/services"]}
        label="Studio services"
      />
      <section className="scope reveal">
        <h2>What’s included</h2>
        <ul>
          {service.scope.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <Notes
        title="How we approach it"
        items={[
          ["The challenge", service.problem],
          ["Our approach", service.approach],
        ]}
      />
      <RelatedProjects
        items={projects.filter((p) => p.services.includes(service.slug))}
      />
      <FAQSection items={service.faq} />
      <ConsultationCTA />
    </Interior>
  );
}
