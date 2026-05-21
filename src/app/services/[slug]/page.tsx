import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { services, type Service } from "@/data/services";
import { JsonLd, breadcrumbJsonLd, serviceJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

type Params = { slug: Service["slug"] };

export function generateStaticParams(): Params[] {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "서비스" };
  return createPageMetadata({
    title: service.title,
    description: service.tagline,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", href: "/" },
    { name: "서비스", href: "/services" },
    { name: service.title, href: `/services/${service.slug}` },
  ]);
  const serviceSchema = serviceJsonLd({
    name: service.title,
    description: `${service.tagline} ${service.oneLiner}`,
    url: `/services/${service.slug}`,
    audience: service.audience,
    serviceType: service.title,
  });
  const contactHref =
    service.slug === "decisioning"
      ? "/contact?topic=decisioning-beta"
      : "/contact?topic=commerce-beta";

  return (
    <>
      <JsonLd data={breadcrumbs} id={`service-${service.slug}-breadcrumbs`} />
      <JsonLd data={serviceSchema} id={`service-${service.slug}-schema`} />
      <Section className="pt-20 pb-12 lg:pt-28">
        <Container>
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <Badge tone="warning">{service.badge}</Badge>
              <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {service.trackLabel}
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground lg:text-xl lg:leading-9">
              {service.tagline}
            </p>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              {service.oneLiner}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" href={contactHref}>
                베타 신청하기
                <ArrowRight size={18} strokeWidth={1.5} />
              </Button>
              {service.demoHref ? (
                <Button size="lg" variant="outline" href={service.demoHref}>
                  데모 화면 보기
                </Button>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="elevated">
        <Container>
          <SectionHeader eyebrow="흐름" title="단계별 산출물" />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.flow.map((node) => (
              <li
                key={node.step}
                className="rounded-xl border border-border bg-card p-6"
              >
                <span className="font-mono text-sm text-accent">{node.step}</span>
                <p className="mt-2 text-base font-medium text-foreground">
                  {node.detail}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader eyebrow="대상" title="누구를 위한 서비스인가" />
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
            {service.audience}
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader eyebrow="기능" title="핵심 기능과 특징" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {service.features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-border bg-card p-6"
              >
                <h3 className="text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {feature.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="elevated" className="py-16 lg:py-20">
        <Container>
          <div className="flex flex-col items-start gap-6 rounded-xl border border-border bg-card p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold text-foreground lg:text-3xl">
                베타 도입을 검토 중이신가요
              </h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                문의 유형에서 해당 베타를 선택하면 영업일 24시간 이내 1차 회신을 드립니다.
              </p>
            </div>
            <Button size="lg" href={contactHref}>
              베타 신청하기
              <ArrowRight size={18} strokeWidth={1.5} />
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            <Link
              className="hover:text-accent"
              href={
                service.slug === "decisioning"
                  ? "/services/commerce"
                  : "/services/decisioning"
              }
            >
              ↗ 다른 트랙 보기:{" "}
              {service.slug === "decisioning"
                ? "모바일 커머스 운영 플랫폼"
                : "AI 발주·제안 자동화"}
            </Link>
          </p>
        </Container>
      </Section>
    </>
  );
}
