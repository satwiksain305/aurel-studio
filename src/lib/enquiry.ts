import { z } from "zod";
import { services } from "@/data/services";
import { rates } from "@/config/site";

const text = (max: number, multiline = false) =>
  z
    .string()
    .max(max, "Please shorten this entry.")
    .refine(
      (value) =>
        !/\p{Cc}/u.test(multiline ? value.replace(/[\r\n]/g, "") : value),
      "Remove any special control characters.",
    )
    .transform((value) => value.trim());

const optionalText = (max: number, multiline = false) =>
  text(max, multiline)
    .optional()
    .transform((value) => value || undefined);

const budget = z.number().int().min(1).max(1_000_000_000);

export const enquirySchema = z.strictObject({
  full_name: text(100).pipe(z.string().min(1, "Enter your full name.")),
  email: text(254)
    .transform((value) => value.toLowerCase())
    .pipe(z.email("Enter a valid email address.")),
  phone: text(40)
    .transform((value) => value.replace(/[ ()-]/g, ""))
    .pipe(
      z
        .string()
        .regex(
          /^\+[1-9]\d{7,14}$/,
          "Include + and your country code, then your number.",
        ),
    ),
  project_type: text(64).refine(
    (value) => services.some((s) => s.slug === value),
    "Choose a listed project type.",
  ),
  property_type: optionalText(32).refine(
    (value) =>
      !value || Object.keys(rates).some((name) => name.toLowerCase() === value),
    "Choose a listed property type.",
  ),
  message: optionalText(2000, true),
  estimated_budget: budget.optional(),
  source_page: z.enum(["/", "/contact"]).optional(),
});

// HTML inputs produce strings. Only the browser adapter converts whole rupees.
export const consultationSchema = enquirySchema
  .omit({ source_page: true })
  .extend({
    estimated_budget: z
      .string()
      .optional()
      .transform((value) => (value?.trim() ? value.trim() : undefined))
      .refine(
        (value) =>
          !value ||
          (/^\d{1,10}$/.test(value) && budget.safeParse(Number(value)).success),
        "Enter a whole amount from ₹1 to ₹1,00,00,00,000.",
      )
      .transform((value) => (value ? Number(value) : undefined)),
  });
export type ConsultationInput = z.input<typeof consultationSchema>;
export type Consultation = z.output<typeof consultationSchema>;
