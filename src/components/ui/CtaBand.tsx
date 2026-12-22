import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

/** 페이지 마지막 문의 유도. 페이지당 1회 */
export function CtaBand({
  title,
  description,
  href = "/contact",
  label = "문의하기",
  flush = false,
  children,
}: {
  title: string;
  description?: string;
  href?: string;
  label?: string;
  flush?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <Section flush={flush}>
      <Container>
        <div className="flex flex-col gap-6 rounded-xl border border-border bg-card p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
          <div className="max-w-[640px]">
            <h2 className="type-h3 text-foreground">{title}</h2>
            {description ? (
              <p className="mt-2 type-body text-muted-foreground">{description}</p>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={href} size="lg">
              {label}
            </Button>
            {children}
          </div>
        </div>
      </Container>
    </Section>
  );
}
