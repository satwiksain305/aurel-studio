import { site } from "@/config/site";
import {
  Interior,
  PageHero,
  Notes,
  ConsultationCTA,
} from "@/components/sections/Interior";
import { DesignProcess } from "@/components/sections/Home";
import { pageMetadata } from "@/lib/metadata";
const intro = {
  label: "Our philosophy",
  title: "About " + site.name,
  description:
    site.name +
    " is a fictional interior design studio based in " +
    site.city +
    ". Our concept spaces start with the people who might live or work in them.",
};
export const metadata = pageMetadata(intro, "/about", "samples");
export default function About() {
  return (
    <Interior>
      <PageHero {...intro} image="samples" />
      <Notes
        title="The little things we notice"
        items={[
          [
            "Where the morning begins",
            "A cup within reach of the kettle. A chair in the first patch of sun. We ask about the everyday moments you want to keep before drawing the first layout.",
          ],
          [
            "What feels like you",
            "A family dining table, a favourite colour or a collection of books can give a room its character. We plan around those pieces and leave space for new ones.",
          ],
          [
            "What earns its place",
            "We look at how a handle feels, how a surface wears and whether a piece can be repaired. Reusing a well-made cabinet is often a good place to start.",
          ],
        ]}
      />
      <DesignProcess />
      <ConsultationCTA />
    </Interior>
  );
}
