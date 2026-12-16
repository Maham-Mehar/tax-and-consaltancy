import { describe, expect, it } from "vitest";
import { ntnRegistrationSchema } from "@accutax/validation";

describe("ntnRegistrationSchema", () => {
  it("accepts valid payload", () => {
    const result = ntnRegistrationSchema.safeParse({
      fullName: "Ali Khan",
      cnic: "35202-1234567-1",
      businessName: "Khan Traders",
    });
    expect(result.success).toBe(true);
  });

  it("rejects invalid CNIC", () => {
    const result = ntnRegistrationSchema.safeParse({
      fullName: "Ali Khan",
      cnic: "invalid",
      businessName: "Khan Traders",
    });
    expect(result.success).toBe(false);
  });
});