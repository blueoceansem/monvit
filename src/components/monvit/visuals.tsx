import { useEffect, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  BarChart3,
  Bell,
  Building2,
  CalendarDays,
  Camera,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock3,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Image,
  Mail,
  Mountain,
  Send,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

const delay = (milliseconds: number) =>
  ({ animationDelay: `${milliseconds}ms` }) as CSSProperties;

export function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-xl py-8 lg:py-12" aria-label="Da avaliação em campo ao documento em PDF">
      <div className="hero-halo absolute inset-0 -z-0" />
      <div className="relative z-10 grid grid-cols-[1fr_2.5rem_1.08fr] items-center gap-2 sm:gap-4">
        <div className="glass-panel animate-enter-up p-4 sm:p-5" style={delay(450)}>
          <div className="mb-5 flex items-center justify-between gap-2">
            <p className="font-display text-xs font-semibold sm:text-sm">Avaliação em campo</p>
            <span className="status-pill !px-2 !py-1 text-primary">Em campo</span>
          </div>
          <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary sm:h-40">
            <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-background/70 px-2.5 py-1 text-[10px] text-muted-foreground">
              <Camera className="size-3" /> Registro
            </div>
            <Mountain className="size-16 text-primary sm:size-20" strokeWidth={1.2} />
            <span className="absolute bottom-3 right-3 size-2 rounded-full bg-primary animate-pulse-soft" />
          </div>
          <div className="mt-5 space-y-3.5 text-xs sm:text-sm">
            {["Registrar", "Aplicar"].map((item) => (
              <div key={item} className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 text-primary" />
                <span>{item}</span>
              </div>
            ))}
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Circle className="size-4 text-primary" />
              <span>Concluir</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 text-primary">
          <div className="dotted-path h-0.5 w-full" />
          <ArrowRight className="size-5" />
        </div>

        <div className="paper-panel animate-enter-up overflow-hidden p-4 sm:p-5" style={delay(600)}>
          <div className="mb-4 flex items-center justify-between">
            <FileText className="size-5 text-action" />
            <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-action">MONVIT</span>
          </div>
          <div className="h-2.5 w-4/5 origin-left rounded-full bg-paper-foreground animate-write-line" style={delay(850)} />
          <div className="mt-3 h-1.5 w-2/5 origin-left rounded-full bg-action animate-write-line" style={delay(1000)} />
          <div className="mt-6 space-y-3">
            {["w-full", "w-11/12", "w-full", "w-3/5"].map((width, index) => (
              <div key={width + index} className="h-2 overflow-hidden rounded-full bg-paper-muted">
                <div
                  className={cn("h-full origin-left rounded-full bg-primary animate-write-line", width)}
                  style={delay(1150 + index * 150)}
                />
              </div>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-2">
            <div className="h-12 rounded-lg bg-paper-muted" />
            <div className="h-12 rounded-lg bg-paper-muted" />
          </div>
          <div className="mt-5 flex justify-end">
            <span className="inline-flex rounded-full bg-action px-5 py-2 font-display text-xs font-bold text-action-foreground animate-enter-up" style={delay(1900)}>
              PDF
            </span>
          </div>
        </div>
      </div>
      <div className="relative z-20 mx-auto -mt-1 flex w-fit items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold shadow-panel animate-float">
        <Check className="size-4 text-primary" /> Concluído no local
      </div>
    </div>
  );
}

const scatteredFiles = [
  { label: "Fotos", icon: Image, className: "-rotate-6 translate-y-2" },
  { label: "Documento", icon: FileText, className: "rotate-3 -translate-y-2" },
  { label: "Planilha", icon: FileSpreadsheet, className: "rotate-6 translate-y-3" },
  { label: "Controle", icon: Clock3, className: "-rotate-3 -translate-y-1" },
];

export function PainVisual() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} className="relative min-h-[28rem] overflow-hidden rounded-3xl border border-border bg-secondary/35 p-5 sm:p-8">
      <div className="mb-8 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
        <span>Antes</span>
        <ArrowRight className="size-4 text-primary" />
        <span className="text-primary">Com MONVIT</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {scatteredFiles.map(({ label, icon: Icon, className }, index) => (
          <div
            key={label}
            className={cn(
              "flex h-24 flex-col justify-between rounded-xl border border-border bg-card p-3 transition-all duration-700",
              inView ? "translate-x-0 translate-y-0 rotate-0 opacity-45" : className,
            )}
            style={{ transitionDelay: `${index * 90}ms` }}
          >
            <Icon className="size-5 text-muted-foreground" />
            <span className="text-xs font-semibold">{label}</span>
          </div>
        ))}
      </div>
      <div className={cn("mt-6 rounded-2xl border border-primary/35 bg-background p-5 transition-all duration-700", inView ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0")}>
        <div className="mb-5 flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <BarChart3 className="size-4" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold">Painel único</p>
            <p className="text-[10px] text-muted-foreground">Tudo conectado à avaliação</p>
          </div>
        </div>
        {["Registros", "Documento", "Plano de ação", "Dashboard"].map((item, index) => (
          <div key={item} className="flex items-center justify-between border-t border-border py-2.5 text-xs">
            <span>{item}</span>
            <CheckCircle2 className={cn("size-4", index === 3 ? "text-primary" : "text-fold")} />
          </div>
        ))}
      </div>
    </div>
  );
}

export type DashboardData = {
  shortLabel: string;
  title: string;
  metrics: { label: string; value: number }[];
  actions: { label: string; status: string }[];
};

export function AudienceDashboard({ data }: { data: DashboardData }) {
  return (
    <div key={data.shortLabel} className="paper-panel animate-enter-up overflow-hidden">
      <div className="flex items-center justify-between border-b border-paper-muted bg-paper px-5 py-4">
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-paper-muted" />
          <span className="size-2 rounded-full bg-paper-muted" />
          <span className="size-2 rounded-full bg-primary" />
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-action">{data.shortLabel}</span>
      </div>
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-action">Visão consolidada</p>
            <h3 className="mt-1 text-xl font-semibold text-paper-foreground">{data.title}</h3>
          </div>
          <span className="flex size-10 items-center justify-center rounded-xl bg-action text-action-foreground">
            <Building2 className="size-5" />
          </span>
        </div>
        <div className="mt-7 space-y-5">
          {data.metrics.map((metric) => (
            <div key={metric.label}>
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold">{metric.label}</span>
                <span className="font-bold text-action">{metric.value}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-paper-muted">
                <div className="h-full rounded-full bg-fold transition-all duration-700" style={{ width: `${metric.value}%` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-7 border-t border-paper-muted pt-5">
          <p className="mb-3 text-xs font-bold">Plano de ação</p>
          <div className="space-y-2">
            {data.actions.map((action) => (
              <div key={action.label} className="flex items-center justify-between gap-3 rounded-lg bg-paper-muted/45 p-3 text-[11px]">
                <span className="font-semibold">{action.label}</span>
                <span className="rounded-full bg-paper px-2 py-1 font-semibold text-action">{action.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function FlowMiniScreen({ step }: { step: number }) {
  return (
    <div className="mt-5 h-36 rounded-xl border border-border bg-background/65 p-4">
      <div className="mb-4 flex items-center justify-between">
        <div className="h-2 w-16 rounded-full bg-muted-foreground/50" />
        <div className="size-5 rounded-md bg-primary/25" />
      </div>
      {step === 0 && (
        <div className="flex h-20 items-center justify-center rounded-lg border border-dashed border-primary/40 bg-primary/5">
          <Camera className="size-8 text-primary" strokeWidth={1.4} />
        </div>
      )}
      {step === 1 && (
        <div className="space-y-3 pt-1">
          {[80, 60, 90].map((width) => (
            <div key={width} className="h-2 rounded-full bg-muted">
              <div className="h-full rounded-full bg-fold" style={{ width: `${width}%` }} />
            </div>
          ))}
        </div>
      )}
      {step === 2 && (
        <div className="flex h-20 items-center justify-center gap-3 rounded-lg bg-paper text-paper-foreground">
          <FileCheck2 className="size-8 text-action" />
          <span className="font-display text-sm font-bold text-action">PDF pronto</span>
        </div>
      )}
      {step === 3 && (
        <div className="flex h-20 items-end justify-between gap-2 rounded-lg bg-secondary/55 px-4 pb-3 pt-5">
          {[42, 65, 48, 82, 70].map((height, index) => (
            <div key={index} className="w-full rounded-t-sm bg-primary" style={{ height: `${height}%` }} />
          ))}
        </div>
      )}
    </div>
  );
}

export function ManuVisual() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);

  return (
    <div ref={ref} className="relative py-4">
      <div className="hero-halo absolute inset-0" />
      <div className="relative mb-4 flex items-center justify-between text-[10px] font-semibold text-muted-foreground">
        <span className="flex items-center gap-1.5"><Camera className="size-3.5 text-primary" /> Registros</span>
        <span className="flex items-center gap-1.5"><FileText className="size-3.5 text-primary" /> Documento</span>
      </div>
      <div className="paper-panel relative overflow-hidden">
        <div className="flex items-center gap-3 bg-background px-5 py-4">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles className="size-5" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-foreground">Manu</p>
            <p className="text-[10px] text-primary">Assistente de IA do MONVIT</p>
          </div>
          <span className="ml-auto size-2 rounded-full bg-primary animate-pulse-soft" />
        </div>
        <div className="space-y-4 p-5 sm:p-7">
          {inView && (
            <>
              <div className="manu-message ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-paper-muted/60 p-4 text-xs leading-relaxed" style={delay(100)}>
                Registros da avaliação enviados para análise.
              </div>
              <div className="manu-message max-w-[92%] rounded-2xl rounded-bl-sm bg-secondary/10 p-4 text-xs leading-relaxed" style={delay(700)}>
                <span className="mb-1 block font-bold text-action">Informações estruturadas</span>
                Organizei os registros para apoiar a sua avaliação.
              </div>
              <div className="manu-message max-w-[92%] rounded-2xl rounded-bl-sm bg-secondary/10 p-4" style={delay(1300)}>
                <span className="mb-3 block text-xs font-bold text-action">Possíveis perigos para análise</span>
                <div className="flex flex-wrap gap-2">
                  {["Postura", "Repetitividade", "Carga"].map((hazard) => (
                    <span key={hazard} className="rounded-full border border-soft-line px-2.5 py-1 text-[10px] font-semibold">{hazard}</span>
                  ))}
                </div>
              </div>
              <div className="manu-message flex items-center gap-2 rounded-xl border border-fold/30 bg-primary/15 p-3 text-[11px] font-bold text-action" style={delay(1900)}>
                <ShieldCheck className="size-5" /> Validação do profissional
              </div>
            </>
          )}
          {!inView && <div className="h-64" />}
        </div>
      </div>

    </div>
  );
}

const risks = [
  { label: "Inicial", value: 88, className: "bg-muted-foreground" },
  { label: "Esperado", value: 55, className: "bg-fold" },
  { label: "Alcançado", value: 28, className: "bg-primary" },
];

export function RiskPanel() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);
  const [experienceCount, setExperienceCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setExperienceCount(20);
      return;
    }

    let frame = 0;
    const startedAt = performance.now();
    const countUp = (now: number) => {
      const progress = Math.min((now - startedAt) / 1100, 1);
      setExperienceCount(Math.round(progress * 20));
      if (progress < 1) frame = requestAnimationFrame(countUp);
    };
    frame = requestAnimationFrame(countUp);
    return () => cancelAnimationFrame(frame);
  }, [inView]);

  return (
    <div ref={ref} className="glass-panel overflow-hidden">
      <div className="flex items-end justify-between border-b border-border p-6 sm:p-8">
        <div>
          <p className="font-display text-7xl font-extrabold tracking-[-0.08em] text-primary sm:text-8xl">{experienceCount}<span className="text-5xl">+</span></p>
          <p className="mt-2 text-sm text-muted-foreground">anos de experiência</p>
        </div>
        <ShieldCheck className="mb-2 size-10 text-fold" strokeWidth={1.3} />
      </div>
      <div className="p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="font-display text-sm font-semibold">Evolução do risco</p>
          <span className="text-[10px] text-muted-foreground">Visão ilustrativa</span>
        </div>
        <div className="space-y-5">
          {risks.map((risk, index) => (
            <div key={risk.label}>
              <div className="mb-2 flex justify-between text-xs">
                <span>{risk.label}</span>
                <ChevronRight className="size-3.5 text-muted-foreground" />
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-background/70">
                <div
                  className={cn("risk-bar h-full rounded-full", risk.className)}
                  style={{ width: inView ? `${risk.value}%` : "0%", transitionDelay: `${index * 180}ms` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-7 grid grid-cols-2 gap-2 border-t border-border pt-6 text-[10px] text-muted-foreground sm:grid-cols-4">
          {[UserRound, CalendarDays, Bell, Mail].map((Icon, index) => (
            <span key={index} className="flex items-center gap-1.5">
              <Icon className="size-3.5 text-primary" />
              {["Responsável", "Prazo", "Notificação", "E-mail"][index]}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ReportVisual() {
  const { ref, inView } = useInView<HTMLDivElement>(0.25);

  return (
    <div ref={ref} className="relative grid items-center gap-4 py-6 sm:grid-cols-[1fr_3rem_1fr]">
      <div className="glass-panel p-5">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <CalendarDays className="size-5" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold">Programação</p>
            <p className="text-[10px] text-primary">Ativa</p>
          </div>
        </div>
        {["Periodicidade", "Gestores", "Envio por e-mail"].map((item) => (
          <div key={item} className="flex items-center justify-between border-t border-border py-3 text-xs">
            <span className="text-muted-foreground">{item}</span>
            <Check className="size-4 text-primary" />
          </div>
        ))}
        <span className="status-pill mt-4 text-primary">Programado</span>
      </div>

      <div className="relative flex h-14 items-center justify-center sm:h-full">
        <div className="dotted-path absolute h-0.5 w-full rotate-90 sm:rotate-0" />
        <span className={cn("relative z-10 flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all duration-1000", inView ? "translate-y-3 sm:translate-x-3 sm:translate-y-0" : "-translate-y-3 sm:-translate-x-3 sm:translate-y-0")}>
          <Send className="size-4" />
        </span>
      </div>

      <div className="paper-panel p-5">
        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-paper-muted text-paper-foreground">
            <UserRound className="size-5" />
          </span>
          <div>
            <p className="font-display text-sm font-semibold">Gestor</p>
            <p className="text-[10px] font-semibold text-action">Relatório recebido</p>
          </div>
        </div>
        <div className="rounded-xl border border-soft-line p-4">
          <FileText className="mb-4 size-7 text-action" />
          <p className="text-xs font-bold">Relatório gerencial</p>
          <p className="mt-1 text-[10px] text-action">Enviado no prazo</p>
        </div>
        <div className="mt-3 flex items-center justify-between rounded-xl bg-paper-muted/50 p-3 text-[10px] font-semibold">
          <span>Status da ação</span>
          <span className="text-action">Em andamento</span>
        </div>
        <div className={cn("mt-4 flex items-center gap-2 rounded-full bg-action px-3 py-2 text-[10px] font-bold text-action-foreground transition-all duration-500", inView ? "opacity-100" : "opacity-0")}>
          <CheckCircle2 className="size-4" /> Sem precisar pedir
        </div>
      </div>
    </div>
  );
}
