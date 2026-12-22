import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { siteConfig } from "@/data/site";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "회사 소개",
  description:
    "플로머스가 하는 일, 대표 소개, 사업 영역, 일하는 원칙과 연혁을 안내합니다.",
  path: "/about",
});

const aboutBreadcrumbs = breadcrumbJsonLd([
  { name: "홈", href: "/" },
  { name: "회사 소개", href: "/about" },
]);

const principles = [
  {
    title: "맡은 일의 책임을 분명히 합니다",
    detail:
      "상담, 범위 정하기, 개발, 운영 확인까지 대표가 이어서 맡습니다. 외주나 협력사가 필요한 부분은 계약을 나누어 누가 책임지는지 남깁니다.",
  },
  {
    title: "공공과 민간에 같은 기준을 씁니다",
    detail:
      "공공데이터 시범 과제와 민간 서비스 모두 같은 절차로 데이터가 맞는지 확인합니다.",
  },
  {
    title: "검증을 마친 것만 정식 서비스로 냅니다",
    detail:
      "실험 프로젝트는 정해 둔 기준을 통과한 뒤에만 플로머스의 서비스로 소개합니다.",
  },
  {
    title: "공공데이터 제안·데모 5건",
    detail:
      "건강보험심사평가원 공공데이터를 바탕으로 보장성 평가, 정책, 지역 격차, 비용 평가, 데이터 허브를 다룬 제안과 데모를 만들었습니다. 판매 중인 서비스와는 따로 관리합니다.",
  },
];

const history = [
  { date: "2026-04-21", event: "플로머스 사업자 등록 (반포세무서)" },
  { date: "2026-04", event: "첫 홈페이지와 내부 데모 4종 제작" },
  { date: "2026-04", event: "혁신창업리그·AI리그 제출 자료 정리" },
  { date: "2026-05", event: "등기견적 비교 베타 운영 시작 (2026-12 종료)" },
  { date: "2026-05", event: "지금의 회사 홈페이지 제작 시작" },
];

const typeCount = new Set(siteConfig.businessCategories.map((c) => c.type)).size;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutBreadcrumbs} id="about-breadcrumbs" />
      <PageHero beforeBand eyebrow="플로머스" title="회사 소개" lead={siteConfig.oneLiner}>
        <Card className="mt-10 h-auto max-w-[720px]">
          <p className="type-caption text-muted-foreground">대표 · 사업과 운영 총괄</p>
          <h2 className="mt-1 type-h4 text-foreground">{siteConfig.representativeName}</h2>
          <p className="mt-2 type-small text-muted-foreground">
            견적, 제안, 운영에서 반복되는 문제를 작게 나누고, 실제 주소와 운영
            기록으로 확인할 수 있을 때까지 직접 정리합니다.
          </p>
        </Card>
      </PageHero>

      <Section tone="elevated">
        <Container>
          <SectionHeader title="일하는 원칙과 경험" />
          <div className="grid gap-6 lg:grid-cols-2">
            {principles.map((principle) => (
              <Card key={principle.title}>
                <h3 className="type-h4 text-foreground">{principle.title}</h3>
                <p className="mt-2 type-small text-muted-foreground">
                  {principle.detail}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader
            title="사업 영역"
            description={`사업자등록증에 적힌 업태 ${typeCount}종, 종목 ${siteConfig.businessCategories.length}종입니다.`}
          />
          <ul className="overflow-hidden rounded-lg border border-border bg-card">
            {siteConfig.businessCategories.map((category) => (
              <li
                key={category.item}
                className="grid gap-1 border-b border-border px-6 py-4 last:border-b-0 md:grid-cols-[1fr_1.4fr_auto] md:items-center md:gap-6"
              >
                <span className="type-caption text-muted-foreground">
                  {category.type}
                </span>
                <span className="type-small font-medium text-foreground">
                  {category.item}
                </span>
                <span className="type-caption tabular-nums text-muted-foreground md:w-28 md:text-right">
                  {category.code}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="elevated">
        <Container>
          <SectionHeader title="연혁" />
          <ol className="max-w-[720px]">
            {history.map((entry) => (
              <li
                key={`${entry.date}-${entry.event}`}
                className="flex flex-col gap-1 border-b border-divider py-4 first:pt-0 last:border-b-0 sm:flex-row sm:gap-6"
              >
                <span className="w-28 shrink-0 type-small tabular-nums text-muted-foreground">
                  {entry.date}
                </span>
                <span className="type-small text-foreground">{entry.event}</span>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <CtaBand
        title="함께 만들 일이 있으신가요"
        description="서비스 구축, 베타 도입, 제휴 제안 모두 환영합니다."
      />
    </>
  );
}
