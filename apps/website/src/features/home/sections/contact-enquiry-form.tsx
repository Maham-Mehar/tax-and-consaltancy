"use client";

import { useActionState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import {
  submitEnquiry,
  type EnquiryFormState,
} from "../actions/submit-enquiry";
import { CONTACT_COPY, CONTACT_SERVICE_OPTIONS } from "../data/homepage-content";

const initialState: EnquiryFormState = {};

const inputClass =
  "mt-1.5 w-full rounded-lg border border-ax-border bg-ax-surface px-4 py-3 text-sm text-ax-text placeholder:text-ax-text-muted/50 focus:border-ax-accent focus:outline-none focus:ring-2 focus:ring-ax-accent/25";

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
        className="rounded-lg border border-ax-accent/25 bg-ax-accent/[0.08] p-6 text-ax-text"
      >
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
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
        <label htmlFor="serviceRequired" className="block text-sm font-medium text-ax-text">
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
          <p className="mt-1 text-sm text-red-600">{state.fieldErrors.serviceRequired[0]}</p>
        ) : null}
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ax-text">
          How Can We Help?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={`${inputClass} resize-y`}
        />
        {state.fieldErrors?.message ? (
          <p className="mt-1 text-sm text-red-600">{state.fieldErrors.message[0]}</p>
        ) : null}
        <p className="mt-2 text-xs text-ax-text-muted">{CONTACT_COPY.helper}</p>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg bg-[linear-gradient(90deg,#01c2fd_0%,#0088fc_50%,#0136e9_100%)] py-3.5 text-sm font-semibold text-white shadow-[0_6px_18px_-6px_rgba(0,136,252,0.6)] transition hover:brightness-110 disabled:opacity-60 sm:w-auto sm:px-8"
      >
        {pending ? "Sending…" : CONTACT_COPY.submit}
      </button>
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
      <label htmlFor={name} className="block text-sm font-medium text-ax-text">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className={inputClass}
      />
      {errors?.[0] ? <p className="mt-1 text-sm text-red-600">{errors[0]}</p> : null}
    </div>
  );
}