import Link from "next/link";
import { ArrowLeft, ShieldCheck, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { demos, getDemo } from "@/data/demos";
import { createPageMetadata } from "@/lib/metadata";

const hub = getDemo("startup-hub")!;

export const metadata = createPageMetadata({
  title: hub.title,
  description: hub.description,
  path: "/demos/startup-hub",
  noIndex: true,
});

const linked = ["ai-mvp", "commerce-admin", "ops-board"] as const;

export default function StartupHubPage() {
  const items = linked
    .map((slug) => demos.find((d) => d.slug === slug))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <Section className="pt-20 pb-20 lg:pt-28">
      <Container size="narrow">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            라인업으로
          </Link>
          <Badge tone="muted">
            <ShieldCheck size={12} strokeWidth={1.5} aria-hidden />
            평가자 전용 · 검색 비노출
          </Badge>
        </div>

        <div className="mt-10">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            {hub.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            {hub.title}
          </h1>
          <p className="mt-5 text-base leading-7 text-muted-foreground">
            {hub.description}
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            대상: {hub.audience} · 상태: {hub.status}
          </p>
        </div>

        <section
          aria-label="포함 데모"
          className="mt-10 grid gap-4"
        >
          {items.map((demo) => (
            <Link
              key={demo.slug}
              href={demo.href}
              className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-accent/50"
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                {demo.eyebrow}
              </p>
              <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                {demo.title}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {demo.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
                데모 진입
                <ArrowRight
                  size={14}
                  strokeWidth={1.5}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ))}
        </section>

        <p className="mt-10 text-xs text-muted-foreground">
          원본 자산: {hub.source}
        </p>
      </Container>
    </Section>
  );
}
