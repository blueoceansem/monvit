import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/integrations/supabase/types";
import { leadSchema, type LeadInput } from "./leads";

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((input: LeadInput) => leadSchema.parse(input))
  .handler(async ({ data }) => {
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    const url = process.env["SUPABASE_URL"];

    if (!key || !url) {
      throw new Error("O cadastro está temporariamente indisponível.");
    }

    const supabasePublic = createClient<Database>(url, key, {
      auth: {
        storage: undefined,
        persistSession: false,
        autoRefreshToken: false,
      },
      global: {
        fetch: (input, init) => {
          const headers = new Headers(init?.headers);
          if (
            key.startsWith("sb_") &&
            headers.get("Authorization") === `Bearer ${key}`
          ) {
            headers.delete("Authorization");
          }
          headers.set("apikey", key);
          return fetch(input, { ...init, headers });
        },
      },
    });

    const { error } = await supabasePublic.from("leads").insert({
      name: data.name,
      email: data.email,
      phone: data.phone,
      profile: data.profile,
      organization_count: data.organizationCount,
    });

    if (error) {
      console.error("Lead insert failed", error.code);
      throw new Error(
        "Não foi possível enviar seus dados. Tente novamente em instantes.",
      );
    }

    return { ok: true };
  });
