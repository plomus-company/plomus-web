import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/site";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "회사 소개",
  description:
    "플로머스의 미션·대표 소개·사업 영역·운영 원칙과 공공 부문 경험 요약입니다.",
  path: "/about",
});

const aboutBreadcrumbs = breadcrumbJsonLd([
  { name: "홈", href: "/" },
  { name: "회사 소개", href: "/about" },
]);

const principles = [
  {
    title: "1인 운영, 분명한 책임 경계",
    detail:
      "상담, 범위 정의, 구현, 운영 확인을 대표가 직접 이어받습니다. 외주·협력사가 필요한 영역은 계약 단위로 분리해 책임 경계를 남깁니다.",
  },
  {
    title: "공공과 민간을 같은 운영 원칙으로",
    detail:
      "HIRA 공공 PoC와 민간 사업 라인을 같은 데이터 정합성·검증 스크립트 흐름으로 다룹니다.",
  },
  {
    title: "사이드 라인은 게이트를 통해 본 라인업으로",
    detail:
      "Modelium·GG Copilot·MarketTwin Korea 등 실험 라인은 정해진 게이트를 통과한 시점에만 회사 정체성에 포함합니다.",
  },
];

const history = [
  { date: "2026-04-21", event: "플로머스 사업자 등록 (반포세무서)" },
  { date: "2026-04", event: "마케팅 사이트 v1·내부 데모 4종 구축" },
  { date: "2026-04", event: "혁신창업리그·AI리그 제출 패키지 정리" },
  { date: "2026-05", event: "등기견적 비교 베타 (legal-quote.plomus.com) 운영" },
  { date: "2026-05", event: "회사 홈페이지 신규 스캐폴드 (plomus-web)" },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutBreadcrumbs} id="about-breadcrumbs" />
      <Section className="pt-20 pb-12 lg:pt-28">
        <Container>
          <div className="max-w-3xl">
            <Badge tone="accent">About Plomus</Badge>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              회사 소개
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground lg:text-xl lg:leading-9">
              {siteConfig.oneLiner}
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
            <SectionHeader
              eyebrow="대표"
              title="윤승범, 대표 / 사업·운영 총괄"
              description="디지털 채널을 만들 때 반복되는 견적·제안·운영 병목을 작게 쪼개고, 실제 배포 URL과 운영 원장으로 검증 가능한 형태까지 직접 정리합니다."
            />
        </Container>
      </Section>

      <Section tone="elevated">
        <Container>
          <SectionHeader
            eyebrow="사업 영역"
            title="등록 업태 5종"
            description="사업자등록증 기재 그대로 노출합니다."
          />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  <th className="py-3 pr-4 font-medium">업태</th>
                  <th className="py-3 pr-4 font-medium">종목</th>
                  <th className="py-3 font-medium">KSIC</th>
                </tr>
              </thead>
              <tbody>
                {siteConfig.businessCategories.map((category, index) => (
                  <tr
                    key={`${category.type}-${index}`}
                    className="border-b border-divider/60 last:border-b-0"
                  >
                    <td className="py-3 pr-4 text-foreground">{category.type}</td>
                    <td className="py-3 pr-4 text-foreground">{category.item}</td>
                    <td className="py-3 font-mono text-xs text-muted-foreground">
                      {category.code || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader eyebrow="운영 원칙" title="회사 운영의 약속" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {principles.map((principle) => (
              <div
                key={principle.title}
                className="rounded-xl border border-border bg-card p-6"
              >
                <h3 className="text-lg font-semibold text-foreground">
                  {principle.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="elevated">
        <Container>
          <SectionHeader
            eyebrow="공공 부문 경험"
            title="HIRA 5종 PoC"
            description="의료 보장성 평가·정책·지역 격차·비용 평가·데이터 허브에 걸친 5건의 제안·데모 패키지를 보유합니다. 회사 메인 라인업과 별개로 별도 게이트로 관리합니다."
          />
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader eyebrow="연혁" title="주요 발자취" />
          <ul className="mt-10 space-y-4">
            {history.map((entry) => (
              <li
                key={`${entry.date}-${entry.event}`}
                className="flex items-start gap-4 border-b border-divider/60 pb-4 last:border-b-0"
              >
                <span className="w-28 shrink-0 font-mono text-sm text-accent">
                  {entry.date}
                </span>
                <span className="text-sm leading-6 text-foreground">
                  {entry.event}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
