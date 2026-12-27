import { site } from "@/config/site";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { Photo } from "@/components/ui/Photo";
import { FAQSection } from "@/components/sections/Home";
import { Container } from "@/components/ui/shared";
import { AnimationProvider } from "@/components/animations/AnimationProvider";
import { pageMetadata } from "@/lib/metadata";
const intro = {
  title: "Contact",
  description:
    "Tell us about the room you want to change, your priorities and any ideas you already have.",
};
export const metadata = pageMetadata(intro, "/contact", "consultation");
export default function Contact() {
  const number = site.whatsapp.replace(/[\s()+-]/g, "");
  return (
    <main id="main" className="contact-page">
      <section id="enquiry">
        <Photo
          src="/images/consultation.webp"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
        />
        <Container>
          <div>
            <p className="eyebrow">Contact {site.name}</p>
            <h1>Let’s design your space.</h1>
            <p>{intro.description}</p>
            {site.email && <a href={"mailto:" + site.email}>{site.email}</a>}
            {site.phone && <a href={"tel:" + site.phone}>{site.phone}</a>}
            {/^[1-9]\d{7,14}$/.test(number) && (
              <a
                href={
                  "https://wa.me/" +
                  number +
                  "?text=" +
                  encodeURIComponent(
                    "I’d like to discuss an interior design project.",
                  )
                }
              >
                Enquire on WhatsApp
              </a>
            )}
          </div>
          <ConsultationForm
            extended
            demo={process.env.PORTFOLIO_DEMO === "1"}
          />
        </Container>
      </section>
      <Container className="sections">
        <FAQSection />
      </Container>
      <AnimationProvider />
    </main>
  );
}
