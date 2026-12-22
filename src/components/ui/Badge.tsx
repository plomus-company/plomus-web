import { cn } from "@/lib/utils";

type Tone = "success" | "warning" | "info" | "muted" | "accent";

const tones: Record<Tone, string> = {
  success:
    "bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success))] border-[hsl(var(--success)/0.35)]",
  warning:
    "bg-[hsl(var(--warning)/0.14)] text-[hsl(var(--warning))] border-[hsl(var(--warning)/0.35)]",
  info: "bg-[hsl(var(--info)/0.14)] text-[hsl(var(--info))] border-[hsl(var(--info)/0.35)]",
  muted:
    "bg-muted/60 text-muted-foreground border-border",
  accent:
    "bg-accent/15 text-accent border-accent/40",
};

export function Badge({
  tone = "muted",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-full border px-2.5 py-0.5 type-caption font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
