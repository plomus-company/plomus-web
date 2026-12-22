import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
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
      <PageHero
        beforeBand
        eyebrow={service.trackLabel}
        badge={<Badge tone={service.badgeTone}>{service.badge}</Badge>}
        title={service.title}
        lead={service.tagline}
      >
        <dl className="mt-6 max-w-[640px] type-small">
          <dt className="text-muted-foreground">이런 분께 맞습니다</dt>
          <dd className="mt-1 text-foreground">{service.audience}</dd>
        </dl>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" href={contactHref}>
            베타 신청하기
          </Button>
          {service.demoHref ? (
            <Button size="lg" variant="outline" href={service.demoHref}>
              데모 화면 보기
            </Button>
          ) : null}
        </div>
      </PageHero>

      <Section tone="elevated">
        <Container>
          <SectionHeader title="이런 순서로 진행합니다" description={service.oneLiner} />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.flow.map((node) => (
              <li
                key={node.step}
                className="flex items-center gap-4 rounded-lg border border-border bg-card p-5"
              >
                <span className="type-small font-medium tabular-nums text-muted-foreground">
                  {node.step}
                </span>
                <span className="type-body font-medium text-foreground">
                  {node.detail}
                </span>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader title="이런 점이 다릅니다" />
          <div className="grid gap-6 lg:grid-cols-3">
            {service.features.map((feature) => (
              <Card key={feature.title}>
                <h3 className="type-h4 text-foreground">{feature.title}</h3>
                <p className="mt-2 type-small text-muted-foreground">
                  {feature.detail}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand
        flush
        title="베타 도입을 검토 중이신가요"
        description="지금 상황을 알려 주시면 영업일 기준 24시간 이내 1차 회신을 드립니다."
        href={contactHref}
        label="베타 신청하기"
      />

      <Section flush>
        <Container>
          <TextLink
            href={
              service.slug === "decisioning"
                ? "/services/commerce"
                : "/services/decisioning"
            }
          >
            다른 서비스 보기:{" "}
            {service.slug === "decisioning"
              ? "모바일 커머스 운영 플랫폼"
              : "AI 발주·제안 자동화"}
          </TextLink>
        </Container>
      </Section>
    </>
  );
}
