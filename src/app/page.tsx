import { Photo as Image } from "@/components/ui/Photo";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/config/site";
import {
  HeroSection,
  ServiceHighlights,
  BrowseByRoom,
  FeaturedProjects,
  DesignProcess,
  FAQSection,
} from "@/components/sections/Home";
import { BudgetEstimator } from "@/components/sections/BudgetEstimator";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { AnimationProvider } from "@/components/animations/AnimationProvider";
import { Container } from "@/components/ui/shared";
export const metadata = pageMetadata(
  {
    title: "Interior Design Studio in " + site.city,
    description: site.description,
  },
  "/",
  "hero",
);
export default function Home() {
  return (
    <main id="main">
      <HeroSection />
      <ServiceHighlights />
      <Container className="sections">
        <BrowseByRoom />
        <FeaturedProjects />
        <DesignProcess />
        <BudgetEstimator />
        <FAQSection />
      </Container>
      <section id="enquiry">
        <Image src="/images/consultation.webp" alt="" fill sizes="100vw" />
        <Container>
          <div>
            <h2>
              Let’s Design <br />
              Your Space
            </h2>
            <p>Tell us about your space and how you’d like it to feel.</p>
          </div>
          <ConsultationForm demo={process.env.PORTFOLIO_DEMO === "1"} />
        </Container>
      </section>
      <AnimationProvider />
    </main>
  );
}
