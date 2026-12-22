import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import type { Product } from "@/data/products";

const toneByStatus = {
  live: "success",
  beta: "warning",
  dev: "info",
  labs: "muted",
  brand: "muted",
} as const;

type Highlight = { label: string; value: string };

export function ProductDetail({
  product,
  highlights,
  body,
  cta,
  secondaryCta,
}: {
  product: Product;
  highlights: Highlight[];
  body: { heading: string; paragraphs: string[] }[];
  cta?: { label: string; href: string; external?: boolean };
  secondaryCta?: { label: string; href: string };
}) {
  return (
    <>
      <PageHero
        eyebrow="라인업"
        badge={<Badge tone={toneByStatus[product.status]}>{product.statusLabel}</Badge>}
        title={product.name}
        lead={product.description}
      >
        {cta || secondaryCta ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {cta ? (
              <Button size="lg" href={cta.href} external={cta.external}>
                {cta.label}
              </Button>
            ) : null}
            {secondaryCta ? (
              <Button size="lg" href={secondaryCta.href} variant="outline">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        ) : null}
      </PageHero>

      <Section>
        <Container>
          <dl className="grid max-w-[960px] gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.label} className="bg-card p-5">
                <dt className="type-caption text-muted-foreground">{h.label}</dt>
                <dd className="mt-1 type-small font-medium text-foreground">{h.value}</dd>
              </div>
            ))}
          </dl>

          <article aria-label="제품 본문" className="mt-12 max-w-[640px] space-y-10">
            {body.map((section) => (
              <section key={section.heading}>
                <h2 className="type-h3 text-foreground">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="mt-3 type-body text-muted-foreground">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </article>

          <TextLink href="/products" back className="mt-10">
            라인업으로 돌아가기
          </TextLink>
        </Container>
      </Section>
    </>
  );
}
