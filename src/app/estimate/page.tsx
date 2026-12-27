import { BudgetEstimator } from "@/components/sections/BudgetEstimator";
import { Interior, PageHero, Notes } from "@/components/sections/Interior";
import { pageMetadata } from "@/lib/metadata";
import { Suspense } from "react";
import { EstimateFromLink } from "@/components/sections/EstimateFromLink";
const intro = {
  label: "Plan your space",
  title: "Budget Estimator",
  description:
    "Choose your space, enter the area you want to design and compare packages. We multiply the area by a low and high sample rate per square foot.",
};
export const metadata = pageMetadata(intro, "/estimate", "estimate");
export default function Estimate() {
  return (
    <Interior>
      <PageHero {...intro} />
      <Suspense fallback={<BudgetEstimator dedicated pending />}>
        <EstimateFromLink />
      </Suspense>
      <Notes
        title="What changes the cost?"
        items={[
          [
            "Scope of work",
            "Use the area of the rooms in your brief. Removing existing fittings or moving plumbing can change the final cost.",
          ],
          [
            "Package & finishes",
            "Essential models straightforward finishes, Premium allows for more fitted storage and Luxury illustrates more bespoke detailing. Compare packages at the same area.",
          ],
          [
            "Site conditions",
            "Access, existing walls and the condition of services all matter. These sample rates are illustrative. A final quotation requires a site review and an agreed scope.",
          ],
        ]}
      />
    </Interior>
  );
}
