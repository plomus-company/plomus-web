import { cn } from "@/lib/utils";

export function Card({
  as: Tag = "div",
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  as?: "div" | "article" | "li" | "section" | "aside";
}) {
  return (
    <Tag
      className={cn(
        "flex h-full flex-col rounded-lg border border-border bg-card p-6 text-card-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** 카드·문단 안의 점 목록 */
export function BulletList({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <ul className={cn("space-y-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 type-small text-muted-foreground">
          <span
            aria-hidden="true"
            className="mt-[0.65em] size-1 shrink-0 rounded-full bg-muted-foreground"
          />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}
