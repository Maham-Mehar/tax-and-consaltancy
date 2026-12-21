"use client";

import { useActionState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { GradientArrowButton } from "@/components/design-system/buttons";
import {
  submitEnquiry,
  type EnquiryFormState,
} from "../actions/submit-enquiry";
import { CONTACT_COPY, CONTACT_SERVICE_OPTIONS } from "../data/homepage-content";

const initialState: EnquiryFormState = {};

const labelClass = "block text-sm font-medium text-ax-text";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-ax-border/80 bg-white px-3.5 py-2.5 text-sm text-ax-text shadow-[inset_0_1px_2px_rgba(15,40,80,0.04)] placeholder:text-ax-text-muted/50 transition focus:border-[#0088fc] focus:outline-none focus:ring-2 focus:ring-[#0088fc]/20";

export function ContactEnquiryForm() {
  const searchParams = useSearchParams();
  const serviceRef = useRef<HTMLSelectElement>(null);
  const [state, formAction, pending] = useActionState(submitEnquiry, initialState);

  useEffect(() => {
    const service = searchParams.get("service");
    if (service && serviceRef.current) {
      const decoded = decodeURIComponent(service);
      const match = CONTACT_SERVICE_OPTIONS.find(
        (o) => o.toLowerCase() === decoded.toLowerCase(),
      );
      serviceRef.current.value = match ?? decoded;
    }
  }, [searchParams]);

  if (state.success) {
    return (
      <div
        role="status"
        className="rounded-lg border border-ax-accent/25 bg-ax-accent/[0.08] p-4 text-sm text-ax-text"
      >
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" name="fullName" required errors={state.fieldErrors?.fullName} />
        <Field
          label="Business Name (optional)"
          name="businessName"
          errors={state.fieldErrors?.businessName}
        />
        <Field
          label="Email Address"
          name="email"
          type="email"
          required
          errors={state.fieldErrors?.email}
        />
        <Field
          label="Phone Number"
          name="phone"
          type="tel"
          required
          errors={state.fieldErrors?.phone}
        />
      </div>
      <div>
        <label htmlFor="serviceRequired" className={labelClass}>
          Service Required
        </label>
        <select
          ref={serviceRef}
          id="serviceRequired"
          name="serviceRequired"
          required
          defaultValue=""
          className={inputClass}
        >
          <option value="" disabled>
            Select a service
          </option>
          {CONTACT_SERVICE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
        {state.fieldErrors?.serviceRequired ? (
          <p className="mt-1 text-xs text-red-600">{state.fieldErrors.serviceRequired[0]}</p>
        ) : null}
      </div>
      <div>
        <label htmlFor="message" className={labelClass}>
          How Can We Help?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Briefly describe what you need help with"
          className={`${inputClass} resize-y`}
        />
        {state.fieldErrors?.message ? (
          <p className="mt-1 text-xs text-red-600">{state.fieldErrors.message[0]}</p>
        ) : null}
        <p className="mt-2 text-xs leading-relaxed text-ax-text-muted">{CONTACT_COPY.helper}</p>
      </div>
      <GradientArrowButton disabled={pending} className="w-full justify-center !py-2.5 text-[0.9rem]">
        {pending ? "Sending…" : CONTACT_COPY.submit}
      </GradientArrowButton>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  errors,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  errors?: string[];
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
      </label>
      <input id={name} name={name} type={type} required={required} className={inputClass} />
      {errors?.[0] ? <p className="mt-1 text-xs text-red-600">{errors[0]}</p> : null}
    </div>
  );
}