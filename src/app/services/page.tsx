import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BulletList, Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "서비스",
  description:
    "견적·제안을 돕는 AI 발주·제안 자동화와 자체 판매 채널을 위한 모바일 커머스 운영 플랫폼을 소개합니다.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        beforeBand
        eyebrow="서비스"
        title="지금 막힌 지점에 맞춰 선택하는 두 서비스"
        lead="견적과 제안이 오래 걸리는 팀, 내 판매 채널이 필요한 사업자를 각각 돕습니다."
      />

      <Section tone="elevated">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service) => (
              <Card key={service.slug} as="article" className="lg:p-8">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone={service.badgeTone}>{service.badge}</Badge>
                  <span className="type-caption text-muted-foreground">
                    {service.trackLabel}
                  </span>
                </div>
                <h2 className="mt-4 type-h3 text-foreground">{service.title}</h2>
                <p className="mt-2 type-body text-muted-foreground">
                  {service.tagline}
                </p>
                <dl className="mt-5 border-t border-border pt-5 type-small">
                  <dt className="text-muted-foreground">이런 분께 맞습니다</dt>
                  <dd className="mt-1 text-foreground">{service.audience}</dd>
                </dl>
                <BulletList items={service.outcomes} className="mt-5 mb-8" />
                <div className="mt-auto flex flex-wrap gap-3">
                  <Button
                    href={`/services/${service.slug}`}
                    variant="outline"
                    aria-label={`${service.title} 자세히 보기`}
                  >
                    자세히 보기
                  </Button>
                  <Button
                    href={`/contact?topic=${service.slug}-beta`}
                    variant="outline"
                    aria-label={`${service.title} 베타 신청하기`}
                  >
                    베타 신청하기
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader
            title="상담부터 운영까지 같은 기준으로 좁혀 갑니다"
            description="첫 상담에서 견적·제안이 막힌 것인지, 판매 채널 운영이 막힌 것인지부터 구분합니다. 그다음 필요한 결과물과 도입 범위, 운영 책임을 작게 정리해 일이 불필요하게 커지지 않게 합니다."
          >
            <TextLink href="/about" className="mt-3">
              회사 소개 보기
            </TextLink>
          </SectionHeader>
        </Container>
      </Section>

      <CtaBand
        flush
        title="어느 서비스가 맞는지 모르겠다면"
        description="지금 상황만 알려 주셔도 됩니다. 영업일 기준 24시간 이내 1차 회신을 드립니다."
      />
    </>
  );
}
