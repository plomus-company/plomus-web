import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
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
    <Section className="pt-20 pb-20 lg:pt-28">
      <Container size="narrow">
        <Link
          href="/products"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          라인업으로
        </Link>

        <div className="mt-8 flex items-center gap-3">
          <Badge tone={toneByStatus[product.status]}>{product.statusLabel}</Badge>
          <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
            {product.category}
          </span>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
          {product.name}
        </h1>
        <p className="mt-3 text-base font-medium text-accent">{product.tagline}</p>
        <p className="mt-5 text-base leading-7 text-muted-foreground">
          {product.description}
        </p>

        <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
          {highlights.map((h) => (
            <div key={h.label} className="bg-card px-5 py-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                {h.label}
              </dt>
              <dd className="mt-2 text-sm leading-6 text-foreground">{h.value}</dd>
            </div>
          ))}
        </dl>

        <article aria-label="제품 본문" className="mt-12 space-y-10">
          {body.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="mt-3 text-base leading-7 text-muted-foreground"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>

        {(cta || secondaryCta) && (
          <div className="mt-12 flex flex-wrap items-center gap-3">
            {cta && (
              <Button
                size="lg"
                href={cta.href}
                external={cta.external}
                variant="primary"
              >
                {cta.label}
                {cta.external ? (
                  <ArrowUpRight size={16} strokeWidth={1.5} />
                ) : (
                  <ArrowRight size={16} strokeWidth={1.5} />
                )}
              </Button>
            )}
            {secondaryCta && (
              <Button size="lg" href={secondaryCta.href} variant="outline">
                {secondaryCta.label}
              </Button>
            )}
          </div>
        )}
      </Container>
    </Section>
  );
}
