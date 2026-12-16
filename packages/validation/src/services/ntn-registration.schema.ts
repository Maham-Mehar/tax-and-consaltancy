import { z } from "zod";

const cnicRegex = /^\d{5}-\d{7}-\d$/;

export const ntnRegistrationSchema = z.object({
  fullName: z.string().min(2).max(120),
  cnic: z.string().regex(cnicRegex, "CNIC format: 12345-1234567-1"),
  businessName: z.string().min(2).max(200),
  phone: z.string().min(10).max(20).optional(),
});

export type NtnRegistrationInput = z.infer<typeof ntnRegistrationSchema>;