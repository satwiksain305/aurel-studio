"use client";
import { useState } from "react";
import Link from "next/link";
import { Photo as Image } from "@/components/ui/Photo";
import { Calculator, ArrowRight } from "lucide-react";
import { estimate } from "@/lib/estimate";
import { rates } from "@/config/site";
import { SectionHeading } from "@/components/ui/shared";
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
export function BudgetEstimator({
  dedicated = false,
  pending = false,
  reviewChoices = false,
  property = "Residential",
  tier = "Premium",
  area = "1000",
}: {
  dedicated?: boolean;
  pending?: boolean;
  reviewChoices?: boolean;
  property?: string;
  tier?: string;
  area?: string;
}) {
  const [choices, setChoices] = useState({ property, tier, area });
  const [result, setResult] = useState<number[] | null | undefined>(() =>
    reviewChoices || pending
      ? undefined
      : estimate(rates, property, tier, area),
  );
  return (
    <section id="estimate" className="estimate reveal">
      <div>
        <Image
          fill
          src="/images/estimate.webp"
          loading={dedicated ? "eager" : "lazy"}
          alt="Cane chairs and ceramics at a sunny breakfast table"
          sizes="(max-width:760px) 90vw, 32vw"
        />
      </div>
      <form
        inert={pending}
        aria-busy={pending}
        onChange={(event) => {
          const field = event.target;
          if (
            field instanceof HTMLInputElement ||
            field instanceof HTMLSelectElement
          ) {
            setChoices({ ...choices, [field.name]: field.value });
            setResult(undefined);
          }
        }}
        onSubmit={(e) => {
          e.preventDefault();
          setResult(
            estimate(
              rates,
              choices.property,
              choices.tier,
              choices.area.trim(),
            ),
          );
        }}
      >
        <SectionHeading
          label="Plan better"
          title={
            dedicated ? "Your project details" : "Estimate Your Interior Budget"
          }
        />
        <div className="fields">
          <label>
            Space type
            <select name="property" defaultValue={property}>
              {Object.keys(rates).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          <label>
            Area (sq. ft.)
            <input
              name="area"
              inputMode="decimal"
              defaultValue={area}
              maxLength={12}
              aria-invalid={result === null}
              aria-describedby="range"
            />
          </label>
          <label>
            Design package
            <select name="tier" defaultValue={tier}>
              {Object.keys(rates.Residential).map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          <button className="btn">
            Estimate <ArrowRight size={17} />
          </button>
        </div>
        <div className="range">
          <Calculator size={20} />
          <output id="range">
            {pending
              ? "Loading estimate…"
              : result === null
                ? "Enter 1 to 1,00,000 sq. ft. with up to two decimal places."
                : result
                  ? "Estimated range: " +
                    result.map((v) => currency.format(v)).join(" – ")
                  : reviewChoices
                    ? "This link had an unknown or repeated choice. Check the selections and choose Estimate."
                    : "Select Estimate to update your range."}
          </output>
          <Link
            className="textlink"
            href={
              dedicated
                ? result
                  ? "/contact?property=" +
                    encodeURIComponent(choices.property) +
                    "#enquiry"
                  : "/contact#enquiry"
                : "#enquiry"
            }
          >
            Book a Consultation <ArrowRight size={16} />
          </Link>
        </div>
        <p>
          Illustrative only. Your final quote depends on scope, materials and
          site conditions.
        </p>
        {!dedicated && (
          <Link
            className="textlink"
            href={{ pathname: "/estimate", query: choices }}
            prefetch={false}
          >
            Open full estimator <ArrowRight size={16} />
          </Link>
        )}
      </form>
    </section>
  );
}
