import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";

import {
  initialLeadFormValues,
  leadFormSchema,
  type LeadFormValues,
} from "@/lib/leads";
import { submitLead } from "@/lib/leads.functions";

type FormErrors = Partial<Record<keyof LeadFormValues, string>>;

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function LeadForm() {
  const [values, setValues] = useState<LeadFormValues>(initialLeadFormValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [submitError, setSubmitError] = useState("");

  function updateValue<K extends keyof LeadFormValues>(
    key: K,
    value: LeadFormValues[K],
  ) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setSubmitError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    const parsed = leadFormSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FormErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof LeadFormValues | undefined;
        if (field && !nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }

    setStatus("submitting");
    try {
      await submitLead({ data: parsed.data });
      setStatus("success");
    } catch {
      setStatus("idle");
      setSubmitError(
        "Não foi possível enviar seus dados. Revise as informações e tente novamente.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="paper-panel flex min-h-[34rem] flex-col items-center justify-center p-8 text-center sm:p-12" role="status" aria-live="polite">
        <span className="mb-6 flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <CheckCircle2 className="size-10" />
        </span>
        <h3 className="text-2xl font-semibold text-paper-foreground">Recebemos seus dados.</h3>
        <p className="mt-3 max-w-sm leading-relaxed text-action">
          Seu interesse no MONVIT foi registrado. O time seguirá com o contato pelos dados informados.
        </p>
        <button
          type="button"
          className="mt-8 rounded-full border border-action px-5 py-3 text-sm font-bold text-action transition-colors hover:bg-action hover:text-action-foreground"
          onClick={() => {
            setValues(initialLeadFormValues);
            setErrors({});
            setStatus("idle");
          }}
        >
          Enviar outro contato
        </button>
      </div>
    );
  }

  return (
    <form className="paper-panel p-5 sm:p-8" onSubmit={handleSubmit} noValidate>
      <div className="space-y-5">
        <div>
          <label className="field-label" htmlFor="lead-name">Nome</label>
          <input
            id="lead-name"
            className="form-field"
            value={values.name}
            onChange={(event) => updateValue("name", event.target.value)}
            placeholder="Seu nome"
            autoComplete="name"
            maxLength={100}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "lead-name-error" : undefined}
          />
          {errors.name && <p id="lead-name-error" className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
        </div>

        <div>
          <label className="field-label" htmlFor="lead-email">E-mail profissional</label>
          <input
            id="lead-email"
            type="email"
            className="form-field"
            value={values.email}
            onChange={(event) => updateValue("email", event.target.value)}
            placeholder="nome@empresa.com.br"
            autoComplete="email"
            maxLength={255}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "lead-email-error" : undefined}
          />
          {errors.email && <p id="lead-email-error" className="mt-1.5 text-xs text-destructive">{errors.email}</p>}
        </div>

        <div>
          <label className="field-label" htmlFor="lead-phone">Telefone</label>
          <input
            id="lead-phone"
            type="tel"
            inputMode="tel"
            className="form-field"
            value={values.phone}
            onChange={(event) => updateValue("phone", formatPhone(event.target.value))}
            placeholder="(DDD) 00000-0000"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "lead-phone-error" : undefined}
          />
          {errors.phone && <p id="lead-phone-error" className="mt-1.5 text-xs text-destructive">{errors.phone}</p>}
        </div>

        <fieldset>
          <legend className="field-label">Você é</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { value: "consultancy", label: "Profissional ou consultoria" },
              { value: "company", label: "Empresa" },
            ].map((option) => (
              <label
                key={option.value}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-soft-line px-3 py-2 text-xs font-semibold text-paper-foreground transition-colors has-checked:border-action has-checked:bg-primary/15"
              >
                <input
                  type="radio"
                  name="profile"
                  value={option.value}
                  checked={values.profile === option.value}
                  onChange={() => updateValue("profile", option.value as LeadFormValues["profile"])}
                  className="size-4 accent-[var(--color-action)]"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className="field-label" htmlFor="lead-count">
            Quantas empresas você atende ou unidades gerencia? <span className="font-medium normal-case tracking-normal">(opcional)</span>
          </label>
          <input
            id="lead-count"
            type="number"
            inputMode="numeric"
            min={0}
            max={100000}
            step={1}
            className="form-field"
            value={values.organizationCount}
            onChange={(event) => updateValue("organizationCount", event.target.value)}
            placeholder="Número aproximado"
            aria-invalid={Boolean(errors.organizationCount)}
            aria-describedby={errors.organizationCount ? "lead-count-error" : undefined}
          />
          {errors.organizationCount && <p id="lead-count-error" className="mt-1.5 text-xs text-destructive">{errors.organizationCount}</p>}
        </div>
      </div>

      {submitError && <p className="mt-5 text-sm text-destructive" role="alert">{submitError}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="cta-button mt-7 w-full disabled:cursor-wait disabled:opacity-70"
      >
        {status === "submitting" ? (
          <><LoaderCircle className="size-4 animate-spin" /> Enviando dados...</>
        ) : (
          <>Quero conhecer o MONVIT <ArrowRight className="size-4" /></>
        )}
      </button>
      <p className="mt-4 text-center text-[10px] leading-relaxed text-action">
        Seus dados serão usados para o contato comercial sobre o MONVIT.
      </p>
    </form>
  );
}
