import { createFileRoute } from "@tanstack/react-router";

import { LandingPage } from "@/components/monvit/landing-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MONVIT | Avalie em campo. Conclua no local. Gere o PDF." },
      {
        name: "description",
        content:
          "Do registro ao plano de ação, tudo no MONVIT: avaliação ergonômica em campo, documento em PDF e gestão conectada, sem retrabalho em Word e Excel.",
      },
      { property: "og:title", content: "MONVIT | Ergonomia conectada à gestão" },
      {
        property: "og:description",
        content:
          "Avalie em campo, conclua no local e gere o PDF. Conheça o fluxo que conecta ergonomia, Manu e gestão das ações.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});
