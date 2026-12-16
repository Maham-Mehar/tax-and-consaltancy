"use server";

import { z } from "zod";
import { CONTACT_COPY } from "../data/homepage-content";

const enquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  businessName: z.string().optional(),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  serviceRequired: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Please tell us how we can help"),
});

export type EnquiryFormState = {
  success?: boolean;
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function submitEnquiry(
  _prev: EnquiryFormState,
  formData: FormData,
): Promise<EnquiryFormState> {
  const parsed = enquirySchema.safeParse({
    fullName: formData.get("fullName"),
    businessName: formData.get("businessName") || undefined,
    email: formData.get("email"),
    phone: formData.get("phone"),
    serviceRequired: formData.get("serviceRequired"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  // TODO: persist enquiry (email, CRM, database) — validated payload ready
  void parsed.data;

  return {
    success: true,
    message: CONTACT_COPY.success,
  };
}