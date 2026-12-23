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
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card as="article" className="lg:p-8">
              <h2 className="type-h4 text-foreground">업무 도구를 따로 만들어야 한다면</h2>
              <p className="mt-2 mb-6 type-small text-muted-foreground">
                문의·견적 접수 화면, 관리자 화면, 반복 업무 자동화처럼 필요한 범위를 맞춰
                만듭니다. 지금 하시는 일을 알려 주시면 가능한 범위부터 정리해 답장드립니다.
              </p>
              <div className="mt-auto flex flex-wrap gap-3">
                <Button
                  href="/contact?topic=other"
                  variant="outline"
                  aria-label="맞춤 업무 도구 문의하기"
                >
                  문의하기
                </Button>
                <Button href="/portfolio" variant="outline">
                  운영 포트폴리오 보기
                </Button>
              </div>
            </Card>
            <Card as="article" className="lg:p-8">
              <p className="type-caption text-muted-foreground">B2B 계약 추가 상품</p>
              <h2 className="mt-1 type-h4 text-foreground">AI 영상·브랜드 웹툰·뮤직비디오</h2>
              <p className="mt-2 mb-6 type-small text-muted-foreground">
                B2B 계약에 덧붙이는 추가 상품으로 준비하고 있습니다. 단독으로는 판매하지
                않습니다. 가격·분량·일정·이용 조건은 별도로 협의합니다.
              </p>
              <div className="mt-auto flex flex-wrap gap-3">
                <Button href="/contact" variant="outline" aria-label="영상·웹툰 추가 상품 문의하기">
                  문의하기
                </Button>
              </div>
            </Card>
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
