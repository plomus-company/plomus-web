import {
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  ListChecks,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import {
  portfolioServices,
  portfolioSelectionCriteria,
  portfolioVerifiedAt,
} from "@/data/portfolio";
import { englishBlogs, englishBlogsVerifiedAt } from "@/data/blogs";
import {
  JsonLd,
  breadcrumbJsonLd,
  itemListJsonLd,
} from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "포트폴리오",
  description:
    "등기견적, QR 문의 접점, 고객·파트너 매칭, MVP 운영 템플릿, 합성 시장조사, 공공데이터 AI 데이터허브, 실시간 이벤트 레이어, 모바일 퍼즐 게임, AI 숏폼 제작 OS까지 외부 URL로 직접 확인 가능한 플로머스 운영 서비스 10선.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  const itemList = itemListJsonLd({
    name: "플로머스 외부 배포 포트폴리오",
    url: "/portfolio",
    items: portfolioServices.map((service) => ({
      name: service.name,
      description: `${service.summary} ${service.outcome}`,
      href: service.url,
    })),
  });
  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", href: "/" },
    { name: "포트폴리오", href: "/portfolio" },
  ]);

  return (
    <>
      <JsonLd data={itemList} id="portfolio-itemlist" />
      <JsonLd data={breadcrumbs} id="portfolio-breadcrumbs" />
      <Section className="pt-20 pb-12 lg:pt-28">
        <Container>
          <div className="max-w-3xl">
            <Badge tone="accent">배포 포트폴리오</Badge>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              실제 운영 URL로 확인하는 포트폴리오
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground lg:text-xl lg:leading-9">
              법률 견적, MVP 운영 템플릿, 시장조사 파일럿, 공공데이터 데모까지
              외부 사용자가 직접 열어볼 수 있는 서비스만 모았습니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" size="lg">
                비슷한 MVP 문의하기
              </Button>
              <Button href="/services" variant="outline" size="lg">
                서비스 방향 보기
              </Button>
            </div>
          </div>
          <dl className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border-l border-border pl-4">
              <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                운영 서비스
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-foreground">
                {portfolioServices.length}
              </dd>
            </div>
            <div className="border-l border-border pl-4">
              <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                검증 기준
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-foreground">
                HTTP 200
              </dd>
            </div>
            <div className="border-l border-border pl-4">
              <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                확인일
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-foreground">
                {portfolioVerifiedAt}
              </dd>
            </div>
            <div className="border-l border-border pl-4">
              <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                분류 기준
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-foreground">
                외부 공개 URL
              </dd>
            </div>
          </dl>
        </Container>
      </Section>

      <Section tone="muted" className="py-12 lg:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                선정 기준
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground">
                포트폴리오 포함 기준
              </h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                고객이 확인할 수 없는 내부 실험은 제외하고, 대표 URL·운영 범위·확인
                근거가 남아 있는 서비스만 포트폴리오에 포함했습니다.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {portfolioSelectionCriteria.map((criterion) => (
                <li
                  key={criterion}
                  className="flex items-start gap-3 rounded-lg border border-border bg-background p-4 text-sm leading-6 text-muted-foreground"
                >
                  <ShieldCheck
                    size={16}
                    strokeWidth={1.5}
                    className="mt-1 flex-shrink-0 text-accent"
                    aria-hidden
                  />
                  {criterion}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section className="pt-0 pb-20">
        <Container>
          <SectionHeader
            eyebrow="운영 서비스"
            title="무엇을 만들고 운영했는지 먼저 보여드립니다"
            description="각 카드에는 해결 대상, 운영 범위, 확인 가능한 대표 URL, 검증 근거를 함께 둡니다."
          />
          <ul className="mt-10 grid gap-6 lg:grid-cols-2">
            {portfolioServices.map((service) => (
              <li
                key={service.slug}
                className="flex flex-col rounded-xl border border-border bg-card p-6 lg:p-7"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone={service.tone}>{service.status}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Server size={13} strokeWidth={1.5} aria-hidden />
                    {service.domainKind}
                  </span>
                </div>
                <h2 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
                  {service.name}
                </h2>
                <p className="mt-2 text-sm font-medium text-accent">
                  {service.category}
                </p>
                <p className="mt-3 inline-flex items-start gap-2 text-sm leading-6 text-muted-foreground">
                  <Users
                    size={15}
                    strokeWidth={1.5}
                    className="mt-1 flex-shrink-0 text-accent"
                    aria-hidden
                  />
                  {service.audience}
                </p>
                <p className="mt-4 flex-1 text-base leading-7 text-muted-foreground">
                  {service.summary}
                </p>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {service.outcome}
                </p>
                <dl className="mt-6 grid gap-4 border-t border-border pt-6 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      구성
                    </dt>
                    <dd className="mt-1 text-foreground">{service.platform}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      대표 URL
                    </dt>
                    <dd className="mt-1 inline-flex items-center gap-2 break-all font-mono text-xs text-foreground">
                      <Globe2 size={14} strokeWidth={1.5} aria-hidden />
                      {service.displayUrl}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      확인 결과
                    </dt>
                    <dd className="mt-1 inline-flex items-center gap-2 text-foreground">
                      <CheckCircle2
                        size={14}
                        strokeWidth={1.5}
                        className="text-[hsl(var(--success))]"
                        aria-hidden
                      />
                      {service.verification}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                      작업 폴더
                    </dt>
                    <dd className="mt-1 text-foreground">
                      ../{service.sourceProject}
                    </dd>
                  </div>
                </dl>
                <div className="mt-6 grid gap-6 border-t border-border pt-6 md:grid-cols-2">
                  <div>
                    <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                      <ListChecks size={15} strokeWidth={1.5} aria-hidden />
                      운영 범위
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                      {service.operatingScope.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span
                            aria-hidden
                            className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
                      <CheckCircle2 size={15} strokeWidth={1.5} aria-hidden />
                      확인 근거
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                      {service.evidence.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span
                            aria-hidden
                            className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-7">
                  <Button href={service.url} external>
                    {service.name} 열기
                    <ArrowUpRight size={16} strokeWidth={1.5} />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section
        id="english-blogs"
        tone="muted"
        className="scroll-mt-24 py-16 lg:py-20"
      >
        <Container>
          <SectionHeader
            eyebrow="영어 정보 블로그"
            title="직접 운영하는 영어권 정보 블로그 6곳"
            description={`플로머스 편집팀이 1차 출처를 확인해 쓰는 영어 블로그입니다. 각 블로그의 About·Disclosure 페이지에 편집 절차와 AI 활용 방식을 공개합니다. (주소 확인일 ${englishBlogsVerifiedAt})`}
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {englishBlogs.map((blog) => (
              <li
                key={blog.slug}
                className="flex flex-col rounded-xl border border-border bg-card p-6"
              >
                <p className="text-sm font-medium text-accent">{blog.topic}</p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-foreground">
                  {blog.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                  {blog.summary}
                </p>
                <p className="mt-4 inline-flex items-center gap-2 break-all font-mono text-xs text-foreground">
                  <Globe2 size={14} strokeWidth={1.5} aria-hidden />
                  {blog.displayUrl}
                </p>
                <div className="mt-5">
                  <Button href={blog.url} variant="outline" size="sm" external>
                    {blog.name} 열기
                    <ArrowUpRight size={14} strokeWidth={1.5} />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
