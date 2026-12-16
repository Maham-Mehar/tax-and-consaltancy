import { describe, expect, it } from "vitest";
import { listPublicServices } from "@accutax/backend";

describe("listPublicServices", () => {
  it("returns all six AccuTax services with workflows", () => {
    const services = listPublicServices();
    expect(services).toHaveLength(6);
    expect(services.every((s) => s.workflow.length > 0)).toBe(true);
  });
});