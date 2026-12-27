"use client";
import { useSearchParams } from "next/navigation";
import { rates } from "@/config/site";
import { BudgetEstimator } from "./BudgetEstimator";
export function EstimateFromLink() {
  const params = useSearchParams();
  const property = params.get("property") ?? "Residential";
  const tier = params.get("tier") ?? "Premium";
  const area = params.get("area") ?? "1000";
  return (
    <BudgetEstimator
      key={params.toString()}
      dedicated
      reviewChoices={
        ["property", "tier", "area"].some(
          (key) => params.getAll(key).length > 1,
        ) ||
        !Object.hasOwn(rates, property) ||
        !Object.hasOwn(rates.Residential, tier)
      }
      property={Object.hasOwn(rates, property) ? property : undefined}
      tier={Object.hasOwn(rates.Residential, tier) ? tier : undefined}
      area={area.length <= 12 ? area.trim() : ""}
    />
  );
}
