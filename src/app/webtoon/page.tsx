import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { webtoonAuthorUrl, webtoons } from "@/data/webtoons";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

const episodeCount = webtoons.reduce((sum, work) => sum + work.episodes, 0);
const completedCount = webtoons.filter((work) => work.completed).length;

export const metadata = createPageMetadata({
  title: "웹툰",
  description: `플로머스가 WEBTOON에 공개한 영어 웹툰 ${webtoons.length}편, ${episodeCount}화를 모았습니다. AI 도구의 도움을 받아 만들었습니다.`,
  path: "/webtoon",
});

export default function WebtoonPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", href: "/" },
    { name: "웹툰", href: "/webtoon" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} id="webtoon-breadcrumbs" />
      <PageHero
        beforeBand
        eyebrow="웹툰"
        title="짧게 읽는 플로머스의 영어 웹툰"
        lead={`영어 웹툰 ${webtoons.length}편, ${episodeCount}화를 WEBTOON에 공개했습니다. ${completedCount}편은 완결작입니다. AI 도구의 도움을 받아 만들었습니다.`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" href={webtoonAuthorUrl} external>
            WEBTOON에서 모두 보기
          </Button>
        </div>
      </PageHero>

      <Section tone="elevated">
        <Container>
          <SectionHeader
            title="작품 목록"
            description="제목과 본문은 영어입니다. 작품마다 WEBTOON의 회차 목록으로 연결합니다."
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:gap-6">
            {webtoons.map((work) => (
              <Card key={work.url} as="li">
                <p className="type-caption text-muted-foreground">
                  {work.genre} · {work.episodes}화{work.completed ? " · 완결" : ""}
                </p>
                <h3 lang="en" className="mt-2 type-h4 text-foreground">{work.title}</h3>
                <p className="mt-2 mb-4 type-small text-muted-foreground">{work.summary}</p>
                <TextLink
                  href={work.url}
                  external
                  className="mt-auto"
                  aria-label={`WEBTOON에서 읽기: ${work.title} (새 창)`}
                >
                  WEBTOON에서 읽기
                </TextLink>
              </Card>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand title="웹툰에 대해 궁금한 점을 알려 주세요" />
    </>
  );
}
