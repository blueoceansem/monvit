import { useEffect, useState, type ReactNode } from "react";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  BrainCircuit,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  FileStack,
  FileText,
  FolderSync,
  Images,
  MailCheck,
  MonitorCheck,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";

import { Brand } from "./brand";
import { LeadForm } from "./lead-form";
import {
  AudienceDashboard,
  FlowMiniScreen,
  HeroVisual,
  ManuVisual,
  PainVisual,
  ReportVisual,
  RiskPanel,
  type DashboardData,
} from "./visuals";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

function Cta({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <a href="#contato" className={cn("cta-button", className)}>
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </a>
  );
}

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={cn("reveal", inView && "is-visible", className)}>
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}

const pains = [
  {
    title: "Fotos espalhadas",
    copy: "Fotos e vídeos ficam em celulares e pastas.",
    solution: "Tudo em um lugar",
    solutionCopy: "Registros vinculados à avaliação, dentro da plataforma.",
    icon: Images,
  },
  {
    title: "Copiar e colar",
    copy: "Resultados do Excel levados para o Word, um a um.",
    solution: "Menos retrabalho",
    solutionCopy: "Menos transcrição entre ferramentas.",
    icon: RefreshCw,
  },
  {
    title: "Word e Excel abertos",
    copy: "Informações copiadas à mão e cálculos em planilhas separadas.",
    solution: "Documento a partir dos dados",
    solutionCopy: "Documento estruturado com o que você cadastrou.",
    icon: FileStack,
  },
  {
    title: "Controles paralelos",
    copy: "Pendências e responsáveis em Excel ou Power BI.",
    solution: "Gestão ligada à avaliação",
    solutionCopy: "Dashboard integrada aos dados das avaliações.",
    icon: BarChart3,
  },
];

function FlipPainCard({
  pain,
  autoFlipped,
}: {
  pain: (typeof pains)[number];
  autoFlipped: boolean;
}) {
  const [toggled, setToggled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const flipped = toggled || hovered || autoFlipped;
  const Icon = pain.icon;

  return (
    <button
      type="button"
      className="flip-scene text-left"
      aria-pressed={flipped}
      aria-label={`${pain.title}. Virar cartão para ver a solução.`}
      onClick={() => setToggled((current) => !current)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={cn("flip-inner", flipped && "is-flipped")}>
        <div className="flip-face flip-front">
          <div className="flex items-start justify-between">
            <span className="flex size-11 items-center justify-center rounded-xl bg-secondary text-primary">
              <Icon className="size-5" />
            </span>
            <RefreshCw className="size-4 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">{pain.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pain.copy}</p>
          </div>
        </div>
        <div className="flip-face flip-back">
          <CheckCircle2 className="size-8 text-primary" />
          <div>
            <h3 className="text-lg font-semibold text-primary">{pain.solution}</h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground">{pain.solutionCopy}</p>
          </div>
        </div>
      </div>
    </button>
  );
}

const audienceData: Record<string, DashboardData> = {
  consultancy: {
    shortLabel: "Consultoria",
    title: "Entregas organizadas",
    metrics: [
      { label: "Avaliações", value: 60 },
      { label: "Documentos", value: 40 },
      { label: "Entregas", value: 50 },
    ],
    actions: [
      { label: "Avaliação da unidade", status: "Em andamento" },
      { label: "Documento do cliente", status: "Programado" },
    ],
  },
  industry: {
    shortLabel: "Indústria",
    title: "Riscos sob controle",
    metrics: [
      { label: "Avaliações", value: 82 },
      { label: "Documentos", value: 68 },
      { label: "Entregas", value: 74 },
    ],
    actions: [
      { label: "Revisão do posto de trabalho", status: "Em andamento" },
      { label: "Ação da área produtiva", status: "Concluído" },
    ],
  },
  company: {
    shortLabel: "PME",
    title: "Gestão mais simples",
    metrics: [
      { label: "Avaliações", value: 75 },
      { label: "Documentos", value: 85 },
      { label: "Entregas", value: 60 },
    ],
    actions: [
      { label: "Ajuste de mobiliário", status: "Programado" },
      { label: "Orientação da equipe", status: "Concluído" },
    ],
  },
};

const audienceTabs = [
  {
    key: "consultancy",
    tab: "Consultoria",
    title: "Profissionais e consultorias",
    copy: "Atenda vários clientes, faça as avaliações, gere os documentos e organize as entregas em um único ambiente.",
    icon: UsersRound,
  },
  {
    key: "industry",
    tab: "Indústria",
    title: "Indústrias e grandes empresas",
    copy: "Padronize as avaliações, centralize os dados e acompanhe riscos e planos de ação com visão consolidada.",
    icon: Building2,
  },
  {
    key: "company",
    tab: "PME",
    title: "Pequenas e médias empresas",
    copy: "Faça as avaliações e a gestão com um processo mais simples e organizado.",
    icon: MonitorCheck,
  },
];

const steps = [
  { title: "Registrar", copy: "Fotos e informações direto em campo.", icon: Camera },
  { title: "Aplicar", copy: "Ferramentas ergonômicas integradas à avaliação.", icon: ClipboardCheck },
  { title: "Concluir", copy: "Documento concluído no local, pronto para gerar o PDF e compartilhar.", icon: FileCheck2 },
  { title: "Acompanhar", copy: "Gestão das ações e da evolução dos riscos.", icon: BarChart3 },
];

export function LandingPage() {
  const [audience, setAudience] = useState("consultancy");
  const { ref: painRef, inView: painInView } = useInView<HTMLDivElement>(0.3);
  const [autoFlip, setAutoFlip] = useState<number | null>(null);

  useEffect(() => {
    if (!painInView) return;
    const timers = pains.map((_, index) =>
      window.setTimeout(() => setAutoFlip(index), 500 + index * 550),
    );
    timers.push(window.setTimeout(() => setAutoFlip(null), 500 + pains.length * 550));
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [painInView]);

  const activeAudience = audienceTabs.find((tab) => tab.key === audience) ?? audienceTabs[0]!;
  const ActiveAudienceIcon = activeAudience.icon;

  return (
    <main className="overflow-hidden bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="page-shell flex h-20 items-center justify-between gap-6">
          <a href="#inicio" aria-label="MONVIT — voltar ao início"><Brand /></a>
          <nav className="hidden items-center gap-7 text-xs font-semibold text-muted-foreground lg:flex" aria-label="Navegação principal">
            <a className="transition-colors hover:text-primary" href="#solucao">Para quem é</a>
            <a className="transition-colors hover:text-primary" href="#como-funciona">Como funciona</a>
            <a className="transition-colors hover:text-primary" href="#manu">Manu</a>
            <a className="transition-colors hover:text-primary" href="#relatorios">Relatórios</a>
          </nav>
          <a href="#contato" className="group inline-flex items-center gap-2 text-xs font-bold text-primary sm:rounded-full sm:border sm:border-primary/40 sm:px-4 sm:py-2.5 sm:transition-colors sm:hover:bg-primary sm:hover:text-primary-foreground">
            <span className="hidden min-[390px]:inline">Conhecer o MONVIT</span>
            <span className="min-[390px]:hidden">Contato</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </header>

      <section id="inicio" className="relative min-h-[calc(100svh-5rem)] border-b border-border">
        <div className="hero-grid pointer-events-none absolute inset-0" />
        <div className="page-shell relative grid items-center gap-10 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:py-20">
          <div>
            <span className="eyebrow animate-enter-up">Ergonomia conectada à gestão</span>
            <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.65rem,6vw,5.35rem)] font-semibold leading-[1.03] tracking-[-0.06em]">
              <span className="block animate-enter-up" style={{ animationDelay: "100ms" }}>Avalie em campo.</span>
              <span className="block animate-enter-up" style={{ animationDelay: "200ms" }}>Conclua no local.</span>
              <span className="block text-primary animate-enter-up" style={{ animationDelay: "300ms" }}>Gere o PDF.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground animate-enter-up sm:text-lg" style={{ animationDelay: "400ms" }}>
              Do registro ao plano de ação, tudo no MONVIT: sem refazer fotos, cálculos e texto em Word e Excel.
            </p>
            <div className="mt-8 animate-enter-up" style={{ animationDelay: "500ms" }}>
              <Cta>Quero conhecer o fluxo</Cta>
            </div>
            <div className="mt-9 flex flex-wrap gap-2 animate-enter-up" style={{ animationDelay: "600ms" }}>
              {["Experiência técnica", "Tecnologia SaaS", "Manu, a IA do MONVIT"].map((badge, index) => (
                <span key={badge} className={cn("status-pill", index === 2 && "border-primary/40 bg-primary/10 text-primary")}>{badge}</span>
              ))}
            </div>
            <p className="mt-10 border-t border-border pt-6 font-display text-sm font-semibold text-foreground sm:text-base">
              Inteligência que transforma ergonomia em gestão.
            </p>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="section-space border-b border-border">
        <div className="page-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Depois da visita de campo"
              title="A visita termina. O trabalho, não."
              copy="Começa a segunda jornada: transferir fotos, montar o documento e atualizar controles em planilhas."
            />
          </Reveal>
          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div ref={painRef}>
              <div className="grid gap-4 sm:grid-cols-2">
                {pains.map((pain, index) => (
                  <FlipPainCard key={pain.title} pain={pain} autoFlipped={autoFlip === index} />
                ))}
              </div>
              <p className="mt-4 text-center text-[10px] uppercase tracking-widest text-muted-foreground sm:text-left">Toque nos cartões para virar</p>
              <Cta className="mt-7">Quero parar de refazer no Word</Cta>
            </div>
            <PainVisual />
          </div>
        </div>
      </section>

      <section id="solucao" className="section-space border-b border-border">
        <div className="page-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Para quem é o MONVIT"
              title="Um fluxo só, do campo à gestão."
              copy="O MONVIT registra as informações, aplica as ferramentas ergonômicas e gera o documento, com a Manu, a inteligência artificial do MONVIT, como apoio. Os dados alimentam a dashboard."
            />
          </Reveal>
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Perfis de uso do MONVIT">
                {audienceTabs.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={audience === tab.key}
                    aria-controls="audience-panel"
                    onClick={() => setAudience(tab.key)}
                    className={cn(
                      "min-w-fit rounded-full border px-4 py-2.5 font-display text-xs font-semibold transition-colors",
                      audience === tab.key
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground hover:border-primary hover:text-primary",
                    )}
                  >
                    {tab.tab}
                  </button>
                ))}
              </div>
              <div className="mt-8 min-h-48" role="tabpanel" id="audience-panel" key={activeAudience.key}>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary animate-enter-up">
                  <ActiveAudienceIcon className="size-6" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold animate-enter-up">{activeAudience.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground animate-enter-up">{activeAudience.copy}</p>
              </div>
              <Cta>Quero o MONVIT na minha operação</Cta>
            </div>
            <AudienceDashboard data={audienceData[audience] ?? audienceData["consultancy"]!} />
          </div>
        </div>
      </section>

      <section id="como-funciona" className="section-space border-b border-border bg-secondary/20">
        <div className="page-shell">
          <Reveal>
            <SectionHeading
              eyebrow="Como funciona"
              title="Do registro ao acompanhamento, em quatro etapas."
              copy="A avaliação pode ser realizada e concluída no local, com as informações organizadas desde o primeiro registro."
            />
          </Reveal>
          <div className="relative mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <div className="dotted-path absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 xl:block" />
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.title}>
                  <article className="dark-panel relative h-full p-5">
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="flex size-14 items-center justify-center rounded-full border-4 border-background bg-primary font-display text-sm font-bold text-primary-foreground">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <Icon className="size-5 text-primary" />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 min-h-16 text-sm leading-relaxed text-muted-foreground">{step.copy}</p>
                    <FlowMiniScreen step={index} />
                  </article>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-8">
            <div className="flex flex-col gap-5 rounded-2xl border border-primary/30 bg-primary/5 p-6 sm:flex-row sm:items-center sm:p-8">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Sparkles className="size-6" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-primary">Manu, a inteligência artificial do MONVIT.</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Ajuda a estruturar as informações e a analisar perigos. A avaliação e a validação técnica continuam com o profissional.</p>
              </div>
            </div>
          </Reveal>
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">AEP, AET, avaliação psicossocial e plano de ação. Recursos disponíveis conforme o plano contratado.</p>
          <Cta className="mt-7">Quero avaliar e concluir em campo</Cta>
        </div>
      </section>

      <section id="manu" className="section-space border-b border-border">
        <div className="page-shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Conheça a Manu"
                title="A Manu organiza. Você decide."
                copy="A Manu é a inteligência artificial do MONVIT. Ela ajuda a estruturar as informações da avaliação e a analisar perigos, e você mantém a avaliação e a validação técnica."
              />
            </Reveal>
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {[
                { title: "Estrutura as informações", copy: "Organiza o que foi registrado em campo para a avaliação.", icon: FolderSync },
                { title: "Apoia a análise de perigos", copy: "Ajuda a identificar e a analisar perigos na avaliação.", icon: BrainCircuit },
                { title: "Dentro do MONVIT", copy: "A assistente fica na própria plataforma, junto da avaliação.", icon: MonitorCheck },
                { title: "Validação sempre sua", copy: "A avaliação e a validação técnica continuam com o profissional.", icon: UserRoundCheck },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-border bg-card/60 p-4">
                  <item.icon className="mb-4 size-5 text-primary" />
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.copy}</p>
                </div>
              ))}
            </div>
            <Cta className="mt-8">Quero conhecer a Manu</Cta>
          </div>
          <ManuVisual />
        </div>
      </section>

      <section className="section-space border-b border-border bg-secondary/20">
        <div className="page-shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Experiência de campo"
                title="Mais de 20 anos de ergonomia, agora dentro do fluxo."
                copy="A experiência técnica deu direção à tecnologia. O risco identificado vira ação, com responsável, prazo e acompanhamento."
              />
            </Reveal>
            <p className="mt-6 border-l-2 border-primary pl-4 font-display text-sm font-semibold text-primary">20+ anos de experiência em ergonomia e saúde corporativa.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                { title: "Responsável e prazo", copy: "Defina a ação, o responsável, o prazo e o grau de risco esperado.", icon: UserRoundCheck },
                { title: "Status por notificação e e-mail", copy: "Os responsáveis recebem o status das ações por notificação e por e-mail.", icon: BellRing },
                { title: "Evolução do risco", copy: "Compare o grau inicial, o esperado com a ação e o alcançado.", icon: TrendingDown },
                { title: "Dashboard das avaliações", copy: "Concluída a avaliação, os dados já alimentam a dashboard.", icon: BarChart3 },
              ].map((item) => (
                <div key={item.title} className="rounded-xl border border-border bg-background/60 p-4">
                  <item.icon className="mb-4 size-5 text-primary" />
                  <h3 className="text-sm font-semibold">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{item.copy}</p>
                </div>
              ))}
            </div>
            <Cta className="mt-8">Quero acompanhar as ações</Cta>
            <p className="mt-4 text-[10px] text-muted-foreground">Recursos conforme o plano contratado.</p>
          </div>
          <RiskPanel />
        </div>
      </section>

      <section id="relatorios" className="section-space border-b border-border">
        <div className="page-shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                eyebrow="Relatórios gerenciais"
                title="O gestor recebe o relatório. Sem precisar pedir."
                copy="Sempre que o gestor precisa de um relatório, ele pede à consultoria. No MONVIT, você programa o envio e o relatório chega na periodicidade que você definir."
              />
            </Reveal>
            <div className="mt-8 space-y-3">
              <div className="rounded-xl border border-border bg-card p-5">
                <div className="flex items-start gap-3">
                  <MailCheck className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                  <div>
                    <h3 className="text-sm font-semibold">Um pedido a cada relatório</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">O gestor solicita à consultoria toda vez que precisa de um relatório gerencial.</p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-primary/35 bg-primary/5 p-5">
                <div className="flex items-start gap-3">
                  <Check className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <h3 className="text-sm font-semibold text-primary">Envio programado</h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Os gestores recebem os relatórios conforme a parametrização feita no MONVIT.</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-border p-4">
                  <Clock3 className="mb-3 size-5 text-primary" />
                  <h3 className="text-sm font-semibold">Você parametriza</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Defina a periodicidade do envio dos relatórios aos gestores.</p>
                </div>
                <div className="rounded-xl border border-border p-4">
                  <BellRing className="mb-3 size-5 text-primary" />
                  <h3 className="text-sm font-semibold">Status por notificação e e-mail</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">Os responsáveis recebem o status das ações por notificação e por e-mail.</p>
                </div>
              </div>
            </div>
            <Cta className="mt-8">Quero programar os relatórios</Cta>
            <p className="mt-4 text-[10px] text-muted-foreground">Recursos conforme o plano contratado.</p>
          </div>
          <ReportVisual />
        </div>
      </section>

      <section id="contato" className="relative section-space">
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.025]" aria-hidden="true">
          <Brand className="h-auto w-[64rem] min-w-0" />
        </div>
        <div className="page-shell relative grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-32">
            <span className="eyebrow">Conheça o MONVIT</span>
            <h2 className="section-title">Leve a avaliação do campo à gestão.</h2>
            <p className="section-copy">Deixe seus dados para conhecer o MONVIT.</p>
            <div className="mt-9 space-y-4 border-t border-border pt-7">
              {["Avaliação concluída no local", "Documento sem retrabalho", "Gestão conectada à avaliação"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <CheckCircle2 className="size-4 text-primary" /> {item}
                </div>
              ))}
            </div>
          </div>
          <LeadForm />
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="page-shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <Brand />
          <div className="sm:text-right">
            <p className="text-xs text-muted-foreground">© 2026 MONVIT. Todos os direitos reservados.</p>
            <p className="mt-1 text-[10px] text-muted-foreground">Inteligência que transforma ergonomia em gestão.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
