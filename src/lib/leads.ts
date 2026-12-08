import { z } from "zod";

export const leadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome.")
    .max(100, "Use no máximo 100 caracteres."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Informe um e-mail válido.")
    .max(255, "Use no máximo 255 caracteres."),
  phone: z
    .string()
    .regex(/^\d{10,11}$/, "Informe um telefone com DDD."),
  profile: z.enum(["consultancy", "company"]),
  organizationCount: z
    .number()
    .int("Informe um número inteiro.")
    .min(0, "Informe um número válido.")
    .max(100000, "Informe um número até 100.000.")
    .nullable(),
});

export const leadFormSchema = z.object({
  name: leadSchema.shape.name,
  email: leadSchema.shape.email,
  phone: z
    .string()
    .transform((value) => value.replace(/\D/g, ""))
    .pipe(leadSchema.shape.phone),
  profile: leadSchema.shape.profile,
  organizationCount: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^\d+$/.test(value),
      "Informe apenas números.",
    )
    .transform((value) => (value === "" ? null : Number(value)))
    .pipe(leadSchema.shape.organizationCount),
});

export type LeadInput = z.infer<typeof leadSchema>;
export type LeadFormValues = z.input<typeof leadFormSchema>;

export const initialLeadFormValues: LeadFormValues = {
  name: "",
  email: "",
  phone: "",
  profile: "company",
  organizationCount: "",
};
