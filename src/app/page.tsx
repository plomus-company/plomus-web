import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BulletList, Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import { openPortfolioServices } from "@/data/portfolio";
import { insights } from "@/data/insights";
import { releases } from "@/data/music";

const operatingPrinciples = [
  {
    title: "대표가 직접 맡습니다",
    detail:
      "기획·개발·운영을 대표가 직접 합니다. 외주나 협력사가 필요한 부분은 누가 무엇을 책임지는지 문서로 남깁니다.",
  },
  {
    title: "작게 시작해 운영까지 이어 갑니다",
    detail:
      "필요한 범위부터 구축하고, 월 구독으로 운영을 이어 가며, 반복되는 일은 자동화합니다.",
  },
  {
    title: "확인한 사실만 말합니다",
    detail:
      "가지고 있는 결과만 보여드립니다. 추정이 섞인 수치에는 추정이라고 함께 적습니다.",
  },
];

const companyFacts = [
  { label: "사업자등록번호", value: siteConfig.businessRegistrationNumber },
  { label: "개업일", value: siteConfig.openingDate },
  { label: "소재지", value: "서울 서초구 방배동" },
  { label: "문의 회신", value: siteConfig.responseWindow },
];

const englishGuides = [
  {
    category: "Family activities",
    title: "A five-day dinosaur theme",
    summary: "Count tracks, hide a few and check the answers together on a printable activity sheet.",
    url: "https://play-blog.plomus.com/2026/12/dinosaur-activities-preschoolers.html",
  },
  {
    category: "Personal finance",
    title: "Compare two one-year CDs",
    summary: "See how a fee can change which offer pays more, then run the numbers with your own rates.",
    url: "https://money-blog.plomus.com/2026/12/cd-calculator-fdic-national-rates.html",
  },
  {
    category: "Japan travel",
    title: "Plan two nights in Hokkaido",
    summary: "Find dates when the Sapporo and Otaru festivals overlap and work back from the last train.",
    url: "https://trip-blog.plomus.com/2026/12/japan-snow-festivals-2027-overlap.html",
  },
  {
    category: "Air fryer cooking",
    title: "Time your frozen fries",
    summary: "Match the cut to its package directions and set separate alarms for shaking and checking.",
    url: "https://airfryer-blog.plomus.com/2026/12/frozen-french-fries-air-fryer-times.html",
  },
  {
    category: "Crochet",
    title: "Choose a mitten pattern",
    summary: "Compare six patterns and see how a change in gauge alters the width of a 30-stitch sample.",
    url: "https://crochet-blog.plomus.com/2026/12/crochet-mitten-patterns-compared.html",
  },
  {
    category: "Video production",
    title: "Preview a vertical video crop",
    summary: "Use pixel guides to see where captions will land in square and 4:5 versions of a vertical video.",
    url: "https://creator-blog.plomus.com/2026/12/instagram-reels-size-vs-tiktok.html",
  },
];

const originals = [
  {
    title: "가상 산책과 3D 게임",
    detail: "전국 17개 지역의 풍경을 따라 걷거나 비행과 전략 게임에 도전해 보세요.",
    href: "/projects",
    label: "공개 프로젝트 보기",
    native: false,
  },
  {
    title: "웹소설 서재",
    detail: "플로머스 오리지널 83편을 모았습니다. 작품마다 첫 화를 바로 읽을 수 있습니다.",
    href: "/novels",
    label: "첫 화 읽기",
    native: true,
  },
  {
    title: "웹툰",
    detail: "영어 웹툰 8편, 41화를 WEBTOON에 공개했습니다. 7편은 완결작입니다. AI 도구의 도움을 받아 만들었습니다.",
    href: "/webtoon",
    label: "웹툰 보기",
    native: false,
  },
  {
    title: "캐릭터",
    detail: "지붕뜰의 열 친구와 플로머스가 만든 캐릭터들을 만나 보세요.",
    href: "/characters",
    label: "캐릭터 만나기",
    native: false,
  },
  {
    title: "음악",
    detail: `PLOMUS라는 이름으로 공개한 음반 ${releases.length}장을 모았습니다. 듣고 싶은 곳에서 바로 재생할 수 있습니다.`,
    href: "/music",
    label: "음악 듣기",
    native: false,
  },
  {
    title: "동화책",
    detail: "영어 그림책 Little Fixers를 소개합니다. 글과 그림에 AI를 활용했고, 활동지 19종은 가입 없이 무료로 내려받을 수 있습니다.",
    href: "/storybooks",
    label: "동화책 보기",
    native: false,
  },
];

export default function Home() {
  return (
    <>
      <div className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,hsl(var(--accent)/0.08),transparent_60%)]"
        />
        <PageHero
          display
          beforeBand
          eyebrow="웹서비스 구축과 운영"
          title={
            <>
              개발팀이 없어도,
              <br />
              자기 디지털 채널을 가질 수 있게
            </>
          }
          lead="문의·견적·판매 채널을 작게 시작해 빠르게 만들고, 실제 운영까지 이어지도록 돕습니다. 지금 열려 있는 서비스로 먼저 확인해 보세요."
        >
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" href="/contact">
              도입 문의하기
            </Button>
            <Button size="lg" variant="outline" href="/portfolio">
              운영 포트폴리오 보기
            </Button>
            <Button size="lg" variant="link" href="#english-guides">
              <span lang="en">English guides</span>
            </Button>
          </div>
        </PageHero>
      </div>

      <Section tone="elevated">
        <Container>
          <SectionHeader
            title="견적·제안부터 판매 운영까지 돕는 두 서비스"
            description="도입 전에는 요구와 견적을 정리하고, 도입 후에는 상품·주문·고객 관리를 단순하게 만듭니다."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service) => (
              <Card key={service.slug} as="article">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge tone={service.badgeTone}>{service.badge}</Badge>
                  <span className="type-caption text-muted-foreground">
                    {service.trackLabel}
                  </span>
                </div>
                <h3 className="mt-4 type-h3 text-foreground">{service.title}</h3>
                <p className="mt-2 type-body text-muted-foreground">
                  {service.tagline}
                </p>
                <BulletList items={service.outcomes} className="mt-5 mb-6" />
                <Button
                  variant="outline"
                  href={`/services/${service.slug}`}
                  className="mt-auto self-start"
                  aria-label={`${service.title} 자세히 보기`}
                >
                  자세히 보기
                </Button>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeader
            title="지금 열어 볼 수 있는 서비스"
            description="플로머스가 만들어 공개 중인 서비스입니다. 설명보다 먼저 직접 써 보실 수 있습니다."
          />
          <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {openPortfolioServices.slice(0, 4).map((service) => (
              <Card key={service.slug} as="li">
                <Badge tone={service.tone}>{service.status}</Badge>
                <h3 className="mt-4 type-h4 text-foreground">{service.name}</h3>
                <p className="mt-1 type-caption text-muted-foreground">
                  {service.category}
                </p>
                <p className="mt-3 mb-4 type-small text-muted-foreground">
                  {service.summary}
                </p>
                <TextLink href={service.url} external className="mt-auto">
                  {service.name} 열기
                </TextLink>
              </Card>
            ))}
          </ul>
          <Button href="/portfolio" variant="outline" className="mt-8">
            전체 포트폴리오 보기
          </Button>
        </Container>
      </Section>

      <Section id="novel-link" tone="elevated">
        <Container>
          <SectionHeader
            title="플로머스가 직접 만든 작품"
            description="서비스 개발과 함께 웹소설과 웹툰, 캐릭터, 음악, 동화책을 만들어 공개합니다."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {originals.map((item) => (
              <Card key={item.href}>
                <h3 className="type-h4 text-foreground">{item.title}</h3>
                <p className="mt-2 mb-4 type-small text-muted-foreground">
                  {item.detail}
                </p>
                <TextLink
                  href={item.href}
                  native={item.native}
                  className="mt-auto"
                >
                  {item.label}
                </TextLink>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      <Section id="english-guides" lang="en" aria-labelledby="guides-title" className="scroll-mt-24">
        <Container>
          <SectionHeader
            id="guides-title"
            title="Practical guides in English"
            description="Try a worksheet, compare options or plan a family activity. Each guide includes a worked example and links to its sources."
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {englishGuides.map((guide) => (
              <Card key={guide.url} as="li">
                <p className="type-caption text-muted-foreground">{guide.category}</p>
                <h3 className="mt-2 type-h4">
                  <a
                    className="text-accent underline underline-offset-4 hover:no-underline"
                    href={guide.url}
                    hrefLang="en"
                  >
                    {guide.title}
                  </a>
                </h3>
                <p className="mt-3 type-small text-muted-foreground">{guide.summary}</p>
              </Card>
            ))}
          </ul>
          <p className="mt-6 type-small text-muted-foreground">
            Selected on <time dateTime="2026-12-27">December 27, 2026</time>. Read how we use AI assistance and check sources on the About page of each blog.
          </p>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <SectionHeader
            title="플로머스가 일하는 방식"
            description="대표가 직접 운영하는 회사입니다. 할 수 있는 범위와 책임을 처음부터 분명히 합니다."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {operatingPrinciples.map((principle) => (
              <Card key={principle.title}>
                <h3 className="type-h4 text-foreground">{principle.title}</h3>
                <p className="mt-2 type-small text-muted-foreground">
                  {principle.detail}
                </p>
              </Card>
            ))}
          </div>
          <dl className="mt-8 grid gap-x-6 gap-y-5 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {companyFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="type-caption text-muted-foreground">{fact.label}</dt>
                <dd className="mt-1 type-small font-medium tabular-nums text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section tone="elevated">
        <Container>
          <SectionHeader
            title="운영하면서 배운 것"
            description="직접 운영하며 정리한 기록입니다."
          />
          <ul className="grid gap-6 lg:grid-cols-3">
            {insights.map((insight) => (
              <Card key={insight.slug} as="li">
                <p className="type-caption text-muted-foreground">
                  {insight.category} · {insight.publishedAt}
                </p>
                <h3 className="mt-2 type-h4 text-foreground">{insight.title}</h3>
                <p className="mt-2 mb-4 type-small text-muted-foreground">
                  {insight.summary}
                </p>
                <TextLink
                  href={insight.href}
                  className="mt-auto"
                  aria-label={`${insight.title} 읽기`}
                >
                  글 읽기
                </TextLink>
              </Card>
            ))}
          </ul>
          <Button href="/insights" variant="outline" className="mt-8">
            전체 글 보기
          </Button>
        </Container>
      </Section>

      <CtaBand
        title="지금 상황을 알려 주세요"
        description="기존 웹서비스 개선, 새 서비스 구축, 베타 도입, 제휴 가운데 어디에 가까운지 살펴보고 영업일 기준 24시간 이내에 1차로 회신합니다."
      />
    </>
  );
}
