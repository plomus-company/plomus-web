import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BulletList, Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import {
  closedPortfolioServices,
  openPortfolioServices,
  portfolioSelectionCriteria,
  portfolioVerifiedAt,
  type PortfolioService,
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
    "문의·견적 접수 웹서비스, 가상 산책, 실시간 알림, 모바일 퍼즐 게임까지 직접 열어 볼 수 있는 플로머스 서비스와 운영을 중지하거나 마친 서비스의 기록입니다.",
  path: "/portfolio",
});

const shortcuts = [
  { href: "#open", label: "공개 중인 서비스", count: openPortfolioServices.length },
  { href: "#english-blogs", label: "영어 정보 블로그", count: englishBlogs.length },
  { href: "#closed", label: "운영을 중지하거나 마친 서비스", count: closedPortfolioServices.length },
];

export default function PortfolioPage() {
  const itemList = itemListJsonLd({
    name: "플로머스 외부 배포 포트폴리오",
    url: "/portfolio",
    items: openPortfolioServices.map((service) => ({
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
      <PageHero
        beforeBand
        eyebrow="포트폴리오"
        title="직접 열어 볼 수 있는 운영 포트폴리오"
        lead="지금 바로 열어 볼 수 있는 서비스와, 운영을 중지하거나 마친 서비스의 기록을 함께 모았습니다."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/contact" size="lg">
            비슷한 서비스 문의하기
          </Button>
          <Button href="/services" variant="outline" size="lg">
            제공 서비스 보기
          </Button>
          <Button href="/projects" variant="link" size="lg">가상 산책과 3D 게임 보기</Button>
        </div>
        <nav aria-label="포트폴리오 바로 가기" className="mt-10">
          <ul className="grid gap-4 sm:grid-cols-3">
            {shortcuts.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center justify-between gap-4 rounded-lg border border-border bg-card px-5 py-4 transition-colors hover:border-muted-foreground"
                >
                  <span className="type-small font-medium text-foreground">
                    {item.label}
                  </span>
                  <span className="type-h4 tabular-nums text-foreground">
                    {item.count}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Section id="open" tone="elevated" className="scroll-mt-16">
        <Container>
          <SectionHeader
            title="무엇을 만들고 운영했는지 먼저 보여드립니다"
            description={`공개 중인 서비스 ${openPortfolioServices.length}개입니다. 버튼을 누르면 실제 화면이 열립니다. (접속 확인일 ${portfolioVerifiedAt})`}
          />
          <ul className="grid gap-6 lg:grid-cols-2">
            {openPortfolioServices.map((service) => (
              <Card key={service.slug} as="li">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone={service.tone}>{service.status}</Badge>
                  <span className="type-caption text-muted-foreground">
                    {service.category}
                  </span>
                </div>
                <h3 className="mt-4 type-h3 text-foreground">{service.name}</h3>
                <p className="mt-2 type-body text-muted-foreground">
                  {service.summary}
                </p>
                <dl className="mt-5 space-y-3 border-t border-border pt-5 type-small">
                  <Fact label="이용 대상">{service.audience}</Fact>
                  <Fact label="주소">{service.displayUrl}</Fact>
                  <Fact label="확인 결과">{service.verification}</Fact>
                </dl>
                <ServiceDetails service={service} />
                <Button
                  href={service.url}
                  variant="outline"
                  external
                  className="mt-auto self-start"
                >
                  {service.name} 열기
                </Button>
              </Card>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="english-blogs" className="scroll-mt-16">
        <Container>
          <SectionHeader
            title="직접 운영하는 영어권 정보 블로그 6곳"
            description={`공식 자료를 바탕으로 AI 도움을 받아 쓰는 영어 블로그입니다. 편집 절차와 AI 활용 방식은 각 블로그의 About 페이지에 공개합니다. (주소 확인일 ${englishBlogsVerifiedAt})`}
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {englishBlogs.map((blog) => (
              <Card key={blog.slug} as="li">
                <p className="type-caption text-muted-foreground">{blog.topic}</p>
                <h3 className="mt-1 type-h4 text-foreground">{blog.name}</h3>
                <p className="mt-2 mb-4 type-small text-muted-foreground">
                  {blog.summary}
                </p>
                <TextLink href={blog.url} external className="mt-auto">
                  {blog.name} 열기
                </TextLink>
              </Card>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="closed" tone="elevated" className="scroll-mt-16">
        <Container>
          <SectionHeader
            title="운영을 중지하거나 마친 서비스"
            description="지금은 이용할 수 없지만, 무엇을 만들었는지 기록으로 남깁니다."
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {closedPortfolioServices.map((service) => (
              <Card key={service.slug} as="li">
                <Badge tone="muted">{service.status}</Badge>
                <h3 className="mt-4 type-h4 text-foreground">{service.name}</h3>
                <p className="mt-1 type-caption text-muted-foreground">
                  {service.category}
                </p>
                <p className="mt-3 type-small text-muted-foreground">
                  {service.summary}
                </p>
                <ServiceDetails service={service} />
                <p className="mt-auto type-caption tabular-nums text-muted-foreground">
                  {service.verification}
                </p>
              </Card>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader title="포트폴리오에 싣는 기준" />
          <BulletList items={portfolioSelectionCriteria} className="max-w-[640px]" />
        </Container>
      </Section>
    </>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
      <dt className="shrink-0 text-muted-foreground sm:w-20">{label}</dt>
      <dd className="min-w-0 text-foreground">{children}</dd>
    </div>
  );
}

function ServiceDetails({ service }: { service: PortfolioService }) {
  return (
    <details className="group mt-3 mb-6">
      <summary className="flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 type-small font-medium text-foreground hover:text-accent [&::-webkit-details-marker]:hidden">
        운영 범위와 확인 근거
        <span className="sr-only">({service.name})</span>
        <ChevronDown
          aria-hidden="true"
          size={16}
          strokeWidth={1.5}
          className="transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="mt-2 space-y-5">
        <p className="type-small text-muted-foreground">
          {service.outcome}
        </p>
        <div>
          <h4 className="type-small font-semibold text-foreground">
            운영 범위
          </h4>
          <BulletList items={service.operatingScope} className="mt-2" />
        </div>
        <div>
          <h4 className="type-small font-semibold text-foreground">
            확인 근거
          </h4>
          <BulletList items={service.evidence} className="mt-2" />
        </div>
        <div>
          <h4 className="type-small font-semibold text-foreground">
            사용 기술
          </h4>
          <p className="mt-2 type-small text-muted-foreground">
            {service.platform}
          </p>
        </div>
        {service.closed ? (
          <div>
            <h4 className="type-small font-semibold text-foreground">
              이전 주소
            </h4>
            <p className="mt-2 break-all type-small text-muted-foreground">
              {service.displayUrl}
            </p>
          </div>
        ) : null}
      </div>
    </details>
  );
}
