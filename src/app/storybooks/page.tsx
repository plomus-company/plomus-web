import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { storybooks } from "@/data/storybooks";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "동화책",
  description: `플로머스의 영어 그림책 Little Fixers ${storybooks.length}권과 무료 활동지를 모았습니다. 책의 글과 그림에는 AI를 활용했습니다.`,
  path: "/storybooks",
});

export default function StorybooksPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", href: "/" },
    { name: "동화책", href: "/storybooks" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} id="storybooks-breadcrumbs" />
      <PageHero
        beforeBand
        eyebrow="동화책"
        title="작은 문제를 직접 풀어 보는 그림책, Little Fixers"
        lead={`영어 그림책 ${storybooks.length}권을 Amazon에 공개했습니다. 인쇄해 쓰는 활동지는 가입 없이 무료로 내려받을 수 있습니다. 책의 글과 그림, 활동지에는 AI를 활용했습니다.`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" href="/little-fixers/activities.html" native>
            무료 활동지 받기
          </Button>
          <Button
            size="lg"
            variant="outline"
            href="/go/kdp-little-fixers?utm_source=homepage&utm_medium=web&utm_campaign=hp-1223"
            external
          >
            Amazon 시리즈 보기
          </Button>
          <Button size="lg" variant="outline" href="/little-fixers/" native>
            영어 소개 페이지
          </Button>
        </div>
      </PageHero>

      <Section tone="elevated">
        <Container>
          <SectionHeader
            title="책 목록"
            description="책은 영어입니다. 표지 아래에서 Amazon 판매 화면과 활동지를 열 수 있습니다."
          />
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5">
            {storybooks.map((book) => (
              <li key={book.id} className="flex flex-col rounded-lg border border-border bg-card p-3">
                <Image
                  src={`/storybooks/cover-${book.id}.jpg`}
                  alt=""
                  width={360}
                  height={480}
                  unoptimized
                  className="aspect-[3/4] w-full rounded-md object-cover"
                />
                <h3 lang="en" className="mt-3 mb-1 type-small font-semibold text-foreground">{book.title}</h3>
                <div className="mt-auto flex flex-col">
                  <TextLink href={book.amazon} external aria-label={`Amazon에서 보기: ${book.title} (새 창)`}>
                    Amazon에서 보기
                  </TextLink>
                  <TextLink href={`/little-fixers/activities.html#${book.id}`} native aria-label={`무료 활동지: ${book.title}`}>
                    무료 활동지
                  </TextLink>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <CtaBand title="책과 활동지에 대해 궁금한 점을 알려 주세요" />
    </>
  );
}
