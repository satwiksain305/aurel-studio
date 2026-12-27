"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Send } from "lucide-react";
import { services } from "@/data/services";
import { rates } from "@/config/site";
import { useEffect, useRef, useState } from "react";
import type { ConsultationInput, Consultation } from "@/lib/enquiry";

// Keep the form in the initial HTML. Load validation when the visitor reaches it.
async function loadValidation() {
  const [{ zodResolver }, { consultationSchema }] = await Promise.all([
    import("@hookform/resolvers/zod"),
    import("@/lib/enquiry"),
  ]);
  return {
    resolver: zodResolver(consultationSchema),
    fields: consultationSchema.shape,
  };
}

export function ConsultationForm({
  extended = false,
  demo = false,
}: {
  extended?: boolean;
  demo?: boolean;
}) {
  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    setValue,
    setFocus,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationInput, unknown, Consultation>({
    resolver: async (values, context, options) => {
      const { resolver } = await loadValidation();
      return resolver(values, context, options);
    },
  });
  const [receipt, setReceipt] = useState(false);
  const [checked, setChecked] = useState(false);
  const [sending, setSending] = useState(false);
  const lock = useRef(false);
  const trap = useRef<HTMLInputElement>(null);
  const serverField = useRef<keyof ConsultationInput | null>(null);
  useEffect(() => {
    if (!sending && serverField.current) {
      setFocus(serverField.current);
      serverField.current = null;
    }
  }, [sending, setFocus]);
  useEffect(() => {
    if (!extended) return;
    const value = new URLSearchParams(location.search).get("property");
    if (value && Object.hasOwn(rates, value))
      setValue("property_type", value.toLowerCase());
  }, [extended, setValue]);

  async function submit(values: Consultation) {
    if (demo) {
      setChecked(true);
      return;
    }
    setSending(true);
    setReceipt(false);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          source_page: extended ? "/contact" : "/",
          website: trap.current?.value ?? "",
        }),
        signal: AbortSignal.timeout(12000),
      });
      const result = await response.json().catch(() => null);
      if (response.status === 201 && result?.ok === true) {
        reset();
        setReceipt(true);
        return;
      }
      if (response.status === 422 && result?.fields) {
        const { fields } = await loadValidation();
        let first = true;
        for (const [key, message] of Object.entries(result.fields)) {
          if (Object.hasOwn(fields, key) && typeof message === "string") {
            if (first) serverField.current = key as keyof ConsultationInput;
            setError(key as keyof ConsultationInput, { message });
            first = false;
          }
        }
        if (!first) return;
      }
      const message =
        response.status === 409
          ? "A matching request was recently submitted. Please avoid sending it again."
          : response.status === 429
            ? "Too many requests. Please wait ten minutes before trying again."
            : response.status === 413
              ? "Please shorten your description and try again."
              : response.status === 403
                ? "We couldn’t accept this request. Please check the form and its web address."
                : "Online requests are unavailable. We couldn’t confirm receipt. Your entries are still here.";
      setError("root", { message });
    } catch {
      setError("root", {
        message:
          "Connection interrupted. We couldn’t confirm receipt. Please check your connection before retrying.",
      });
    } finally {
      setSending(false);
    }
  }
  const fields = [
    ["full_name", "Full name", "text", "name", "Your name"],
    ["phone", "Phone number", "tel", "tel", "+91 XXXXX XXXXX"],
    ["email", "Email address", "email", "email", "Your email address"],
    ["project_type", "Project type", "text", "off", "Select type"],
    [
      "message",
      "Project description (optional)",
      "text",
      "off",
      "Tell us about your space, ideas and timeline",
    ],
  ] as const;
  return (
    <form
      noValidate
      method="dialog"
      onFocus={() => {
        void loadValidation().catch(() => {});
      }}
      onChange={() => {
        clearErrors("root");
        setReceipt(false);
        setChecked(false);
      }}
      aria-busy={isSubmitting}
      onSubmit={(event) => {
        if (lock.current || isSubmitting) {
          event.preventDefault();
          return;
        }
        lock.current = true;
        void handleSubmit(submit)(event)
          .catch(() => {
            setError("root", {
              message:
                "We couldn’t load validation. Check your connection and try again.",
            });
          })
          .finally(() => {
            lock.current = false;
          });
      }}
    >
      {fields.map(([name, label, type, complete, placeholder]) => {
        const required = name !== "message";
        const props = {
          id: name,
          disabled: sending,
          required,
          "aria-invalid": !!errors[name],
          "aria-describedby": errors[name] ? name + "-error" : undefined,
          ...register(name),
        };
        return (
          <div key={name}>
            <label htmlFor={name}>
              {label}
              {required && <span aria-hidden="true"> *</span>}
            </label>
            {name === "message" ? (
              <textarea {...props} maxLength={2000} placeholder={placeholder} />
            ) : name === "project_type" ? (
              <select {...props}>
                <option value="">Select type</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </select>
            ) : (
              <input
                {...props}
                maxLength={
                  name === "full_name" ? 100 : name === "phone" ? 40 : 254
                }
                type={type}
                autoComplete={complete}
                placeholder={placeholder}
              />
            )}
            {errors[name] && (
              <p className="error" id={name + "-error"}>
                {errors[name].message}
              </p>
            )}
          </div>
        );
      })}
      {extended && (
        <div className="optional-fields">
          <div>
            <label htmlFor="property_type">Property type (optional)</label>
            <select
              id="property_type"
              disabled={sending}
              aria-invalid={!!errors.property_type}
              aria-describedby={
                errors.property_type ? "property-error" : undefined
              }
              {...register("property_type")}
            >
              <option value="">Select property</option>
              {Object.keys(rates).map((property) => (
                <option key={property} value={property.toLowerCase()}>
                  {property}
                </option>
              ))}
            </select>
            {errors.property_type && (
              <p id="property-error" className="error">
                {errors.property_type.message}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="estimated_budget">Budget in INR (optional)</label>
            <input
              id="estimated_budget"
              disabled={sending}
              inputMode="numeric"
              placeholder="Whole rupees"
              aria-invalid={!!errors.estimated_budget}
              aria-describedby={
                errors.estimated_budget ? "budget-error" : undefined
              }
              maxLength={10}
              {...register("estimated_budget")}
            />
            {errors.estimated_budget && (
              <p id="budget-error" className="error">
                {errors.estimated_budget.message}
              </p>
            )}
          </div>
        </div>
      )}
      <p>
        {demo
          ? "Portfolio demo. Use sample details. Validation stays in your browser."
          : "We’ll use your details to respond to your enquiry."}{" "}
        <Link href="/privacy">Privacy policy</Link>
      </p>
      <input
        ref={trap}
        type="text"
        name="website"
        aria-hidden="true"
        tabIndex={-1}
        autoComplete="off"
        className="enquiry-trap"
      />
      <button className="btn" disabled={isSubmitting}>
        <Send size={16} />
        {demo
          ? "Check sample details"
          : isSubmitting
            ? "Sending your request…"
            : "Request a Consultation"}
      </button>
      <div
        role="status"
        aria-live="polite"
        className={receipt || checked ? "" : "sr-only"}
      >
        {isSubmitting
          ? demo
            ? "Checking details…"
            : "Sending your request…"
          : checked
            ? "Sample details are valid. No enquiry was sent."
            : receipt
              ? "Thank you. Your consultation request has been received."
              : ""}
      </div>
      {errors.root && (
        <p role="alert" className="error">
          {errors.root.message}
        </p>
      )}
    </form>
  );
}
