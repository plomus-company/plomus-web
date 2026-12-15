import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  FileText,
  Scale,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { products } from "@/data/products";
import { openPortfolioServices } from "@/data/portfolio";
import { insights } from "@/data/insights";

const operatingPrinciples = [
  {
    title: "1인 운영의 투명성",
    detail:
      "대표가 직접 기획·개발·운영을 수행합니다. 필요한 영역은 외주·협력사로 보완하고 책임 경계를 문서로 남깁니다.",
  },
  {
    title: "초기매출 → 반복매출 → 운영 자동화",
    detail:
      "구축형 도입으로 초기매출을 만들고, 월 구독으로 반복매출로 전환한 뒤 운영 자동화와 제휴로 확장합니다.",
  },
  {
    title: "사실 기반 커뮤니케이션",
    detail:
      "보유한 자산만 말합니다. 추정·가설 수치에는 단서를 붙이고, 검증된 결과만 회사 외부 메시지로 사용합니다.",
  },
];

const trustSignals = [
  { label: "사업자등록", value: siteConfig.businessRegistrationNumber },
  { label: "개업일", value: siteConfig.openingDate },
  { label: "소재지", value: "서초구 방배동" },
  { label: "응답 SLA", value: siteConfig.responseWindow },
];

export default function Home() {
  const liveProduct = products.find((p) => p.status === "live");

  return (
    <>
      <Section className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,hsl(var(--accent)/0.08),transparent_60%)]"
        />
        <Container>
          <div className="max-w-3xl">
            <Badge tone="accent">운영 포트폴리오 · 베타 상담</Badge>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              개발팀이 없어도,
              <br />
              자기 디지털 채널을 가질 수 있게.
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground lg:text-xl lg:leading-9">
              운영 URL로 검증된 MVP와 자동화 경험을 바탕으로 문의·견적·판매
              채널을 빠르게 만들고, 실제 운영까지 이어지도록 돕습니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" href="/contact">
                도입 문의하기
                <ArrowRight size={18} strokeWidth={1.5} />
              </Button>
              <Button size="lg" variant="outline" href="/portfolio">
                운영 포트폴리오 보기
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {liveProduct ? (
        <Section className="pt-4 pb-16 lg:pb-20">
          <Container>
            <div className="rounded-xl border border-border bg-card p-6 lg:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <Badge tone="success">{liveProduct.statusLabel}</Badge>
                    <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                      Live Service
                    </span>
                  </div>
                  <h2 className="mt-3 text-2xl font-bold text-foreground lg:text-3xl">
                    <Scale
                      className="mr-2 inline-block align-text-bottom text-accent"
                      size={24}
                      strokeWidth={1.5}
                    />
                    {liveProduct.name}
                  </h2>
                  <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">
                    {liveProduct.description}
                  </p>
                </div>
                {liveProduct.cta ? (
                  <Button
                    size="lg"
                    href={liveProduct.cta.href}
                    external={liveProduct.cta.external}
                  >
                    {liveProduct.cta.label}
                  </Button>
                ) : null}
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      <Section className="pt-0 pb-16 lg:pb-20">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="포트폴리오"
              title="실제로 열리는 서비스로 역량을 증명합니다"
              description="코드와 운영 문서가 남아 있고 대표 도메인으로 접속 가능한 프로젝트만 모았습니다. 말보다 먼저 확인할 수 있는 증거입니다."
            />
            <Button href="/portfolio" variant="outline">
              전체 포트폴리오
              <ArrowRight size={16} strokeWidth={1.5} />
            </Button>
          </div>
          <ul className="mt-10 grid gap-6 lg:grid-cols-4">
            {openPortfolioServices.slice(0, 4).map((service) => (
              <li
                key={service.slug}
                className="flex flex-col rounded-xl border border-border bg-card p-5"
              >
                <Badge tone={service.tone}>{service.status}</Badge>
                <h3 className="mt-4 text-lg font-semibold text-foreground">
                  {service.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                  {service.summary}
                </p>
                <p className="mt-4 text-xs font-medium text-muted-foreground">
                  {service.category}
                </p>
                <a
                  href={service.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                >
                  {service.displayUrl}
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="elevated">
        <Container>
          <SectionHeader
            eyebrow="두 축의 서비스"
            title="견적·제안 병목과 자체 채널 운영을 함께 줄입니다"
            description="도입 전에는 요구와 견적을 구조화하고, 도입 후에는 판매·고객·재구매 운영을 단순하게 만듭니다."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.slug}
                className="flex flex-col rounded-xl border border-border bg-card p-8"
              >
                <div className="flex items-center gap-3">
                  <Badge tone="warning">{service.badge}</Badge>
                  <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {service.trackLabel}
                  </span>
                </div>
                <h3 className="mt-4 flex items-center gap-3 text-2xl font-bold text-foreground">
                  {service.slug === "decisioning" ? (
                    <Compass size={22} strokeWidth={1.5} className="text-accent" />
                  ) : (
                    <ShoppingBag size={22} strokeWidth={1.5} className="text-accent" />
                  )}
                  {service.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-muted-foreground">
                  {service.tagline}
                </p>
                <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-2">
                      <span aria-hidden className="mt-2 inline-block h-1 w-1 rounded-full bg-accent" />
                      {outcome}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button
                    variant="outline"
                    href={`/services/${service.slug}`}
                  >
                    자세히 보기
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader
            eyebrow="어떻게 일하는가"
            title="대표가 직접 운영하는 회사의 약속"
            description="1인 운영의 한계를 숨기지 않고, 운영 가능한 범위와 책임 경계를 분명히 합니다."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {operatingPrinciples.map((principle, index) => (
              <div
                key={principle.title}
                className="rounded-xl border border-border bg-card p-6"
              >
                <span className="text-xs font-medium text-accent">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-foreground">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {principle.detail}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="muted" className="py-12 lg:py-16">
        <Container>
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {trustSignals.map((signal) => (
              <div key={signal.label}>
                <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {signal.label}
                </dt>
                <dd className="mt-2 font-mono text-sm font-medium text-foreground">
                  {signal.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader
            eyebrow="인사이트"
            title="현장 운영에서 정리한 플레이북"
          />
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {insights.map((insight) => (
              <li
                key={insight.slug}
                className="flex flex-col rounded-xl border border-border bg-card p-6"
              >
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <FileText size={14} strokeWidth={1.5} />
                  <span>{insight.category}</span>
                  <span aria-hidden>·</span>
                  <span>{insight.publishedAt}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold text-foreground">
                  {insight.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                  {insight.summary}
                </p>
                <Link
                  href={insight.href}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
                >
                  자세히 보기
                  <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="elevated" className="py-16 lg:py-20">
        <Container>
          <div className="flex flex-col items-start gap-6 rounded-xl border border-border bg-card p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold text-foreground lg:text-3xl">
                지금 상황을 알려주면 적용 가능한 경로를 골라드립니다
              </h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                기존 웹서비스 개선, 신규 MVP, 베타 도입, 제휴 제안 중 어디에 가까운지
                분류해 영업일 24시간 이내 1차 회신을 드립니다.
              </p>
            </div>
            <Button size="lg" href="/contact">
              문의하기
              <ArrowRight size={18} strokeWidth={1.5} />
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
