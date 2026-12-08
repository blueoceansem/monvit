import logoUrl from "@/assets/monvit-logo.svg";
import { cn } from "@/lib/utils";

export function Brand({ className }: { className?: string }) {
  return (
    <img
      src={logoUrl}
      alt="MONVIT"
      className={cn("h-auto w-44 min-w-44", className)}
    />
  );
}
