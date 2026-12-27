import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { captions } from "@/data/photos";
import { Photo } from "@/components/ui/Photo";
import {
  PageHero,
  Interior,
  ConsultationCTA,
} from "@/components/sections/Interior";
import { DesignProcess } from "@/components/sections/Home";
import { pageMetadata } from "@/lib/metadata";
const intro = {
  label: "What we do",
  title: "Our Services",
  description:
    "Start with a single room, rethink an existing layout or plan a complete interior. Explore what each service covers.",
};
export const metadata = pageMetadata(intro, "/services", "samples");
function ServiceCard({ service, eager }: { service: (typeof services)[number]; eager: boolean }) {
  return (
    <Link className="service-link reveal" href={"/services/" + service.slug}>
      <div>
        <Photo
          fill
          loading={eager ? "eager" : "lazy"}
          src={"/images/" + service.image + ".webp"}
          sizes="(max-width:760px) 90vw, 35vw"
          alt={captions[service.image]}
        />
      </div>
      <div>
        <h2>{service.title}</h2>
        <p>{service.description}</p>
      </div>
      <ArrowUpRight aria-hidden="true" />
    </Link>
  );
}
export default function Services() {
  return (
    <Interior>
      <PageHero {...intro} />
      <div>
        {services.map((service, index) => (
          <ServiceCard key={service.slug} service={service} eager={index < 2} />
        ))}
      </div>
      <DesignProcess />
      <ConsultationCTA />
    </Interior>
  );
}
