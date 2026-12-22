import { cn } from "@/lib/utils";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  tone?: "default" | "elevated" | "muted";
  /** 바로 앞 섹션과 배경이 같을 때 위 여백을 없앤다 */
  flush?: boolean;
};

export function Section({
  className,
  tone = "default",
  flush = false,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "py-12 lg:py-16",
        flush && "pt-0 lg:pt-0",
        tone === "elevated" && "bg-surface-elevated",
        tone === "muted" && "bg-muted/40",
        className,
      )}
      {...props}
    />
  );
}

export function SectionHeader({
  title,
  description,
  id,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-8 max-w-[720px] lg:mb-10">
      <h2 id={id} className="type-h2 text-foreground">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-[640px] type-body text-muted-foreground">
          {description}
        </p>
      ) : null}
      {children}
    </header>
  );
}
