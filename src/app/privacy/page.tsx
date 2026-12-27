import Link from "next/link";
import { site } from "@/config/site";
import { PageHero, Interior } from "@/components/sections/Interior";
import { pageMetadata } from "@/lib/metadata";
const intro = {
  label: "Demonstration policy",
  title: "Privacy policy",
  description:
    process.env.PORTFOLIO_DEMO === "1"
      ? "This fictional studio is a portfolio demonstration. The forms check sample details in your browser without sending them to a database."
      : "This demonstration policy needs review before commercial use. Use sample details while testing. Submitting a form sends your information to the studio’s server.",
};
export const metadata = pageMetadata(intro, "/privacy");
export default function Privacy() {
  return (
    <Interior>
      <PageHero {...intro} />
      <article className="policy">
        <h2>Enquiry details</h2>
        <p>
          The form asks for your name, email, phone number and project type.
          Description, property type and budget are optional.{" "}
          {process.env.PORTFOLIO_DEMO !== "1" &&
            "We also record which form you used."}{" "}
          Calculator selections may appear in browser history. Your estimate is
          separate from the budget you choose to share.
        </p>
        <h2>Purpose and communication</h2>
        <p>
          The intended purpose is to understand the project and respond to a
          consultation request. Before accepting enquiries, the studio must
          describe how it contacts customers and any separate choices for
          marketing.
        </p>
        <h2>Storage and security</h2>
        <p>
          {process.env.PORTFOLIO_DEMO === "1" ? (
            "The public demo does not store enquiries. Use fictional details only."
          ) : (
            <>
              When connected, the server stores valid enquiries in a private
              PostgreSQL table on Supabase. The server checks entries and limits
              repeated requests using keyed identifiers derived from the
              connection address and form details. These identifiers expire
              after ten minutes and are cleared during subsequent submissions.
              The studio must confirm who can access records, where they are
              held and how long they are retained.
            </>
          )}
        </p>
        <h2>Third-party services</h2>
        <p>
          Supabase processes enquiry data when configured. The hosting provider
          may process connection details. If you follow an external messaging or
          social link, the destination handles your activity under its own
          terms.
        </p>
        <h2>Choices and rights</h2>
        <p>
          Depending on applicable law, requests may include access, correction
          or deletion. The studio must confirm applicable rights, identity
          checks and the process for making a request before launch.
        </p>
        <h2>Privacy contact</h2>
        {site.email ? (
          <a href={"mailto:" + site.email}>{site.email}</a>
        ) : (
          <p>
            A privacy contact has yet to be configured for this demonstration.
            Add a monitored address before collecting enquiries.
          </p>
        )}
        <Link className="textlink" href="/contact">
          Back to Contact
        </Link>
      </article>
    </Interior>
  );
}
