import { describe, expect, it } from "vitest";

import { initialLeadFormValues, leadFormSchema } from "@/lib/leads";

describe("MONVIT lead form", () => {
  it("accepts a company lead and normalizes phone and email", () => {
    const result = leadFormSchema.parse({
      ...initialLeadFormValues,
      name: "Maria Silva",
      email: "MARIA@EMPRESA.COM.BR",
      phone: "(11) 99999-9999",
      organizationCount: "12",
    });

    expect(result).toEqual({
      name: "Maria Silva",
      email: "maria@empresa.com.br",
      phone: "11999999999",
      profile: "company",
      organizationCount: 12,
    });
  });

  it("keeps the optional organization count empty", () => {
    const result = leadFormSchema.parse({
      ...initialLeadFormValues,
      name: "João Souza",
      email: "joao@empresa.com.br",
      phone: "1133334444",
      organizationCount: "",
    });

    expect(result.organizationCount).toBeNull();
  });

  it("rejects a phone without a DDD and local number", () => {
    const result = leadFormSchema.safeParse({
      ...initialLeadFormValues,
      name: "Maria Silva",
      email: "maria@empresa.com.br",
      phone: "999999999",
    });

    expect(result.success).toBe(false);
  });

  it("rejects non-numeric organization counts", () => {
    const result = leadFormSchema.safeParse({
      ...initialLeadFormValues,
      name: "Maria Silva",
      email: "maria@empresa.com.br",
      phone: "11999999999",
      organizationCount: "doze",
    });

    expect(result.success).toBe(false);
  });
});
