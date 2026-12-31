import { GameClicks } from "./GameClicks";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { gameCount, gameGroups } from "@/data/games";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "게임",
  description: `설치 없이 브라우저에서 바로 하는 플로머스 게임 ${gameCount}종을 모았습니다. 게임의 코드와 그림에는 AI를 활용했습니다.`,
  path: "/games",
});

export default function GamesPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", href: "/" },
    { name: "게임", href: "/games" },
  ]);

  return (
    <>
      <GameClicks />
      <JsonLd data={breadcrumbs} id="games-breadcrumbs" />
      <PageHero
        beforeBand
        eyebrow="게임"
        title="설치 없이 바로 하는 브라우저 게임"
        lead={`플로머스가 만든 게임 ${gameCount}종입니다. 휴대폰이나 컴퓨터에서 로그인 없이 새 창으로 열립니다. 게임의 코드와 그림에는 AI를 활용했습니다.`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="outline" href="/projects#games">3D 게임 더 보기</Button>
          {gameGroups.map((group) => (
            <Button key={group.id} variant="outline" href={`#${group.id}`} native>
              {group.title} {group.games.length}
            </Button>
          ))}
        </div>
      </PageHero>

      {gameGroups.map((group, index) => (
        <Section key={group.id} id={group.id} tone={index % 2 === 0 ? "elevated" : "default"} className="scroll-mt-16">
          <Container>
            <SectionHeader title={group.title} description={group.description} />
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5">
              {group.games.map((game) => (
                <li key={game.slug} className="flex flex-col rounded-lg border border-border bg-card p-3">
                  <Image
                    src={`/games/${game.slug}.jpg`}
                    alt=""
                    width={480}
                    height={720}
                    unoptimized
                    className="aspect-[2/3] w-full rounded-md object-cover"
                  />
                  <h3 className="mt-3 mb-1 type-small font-semibold text-foreground">{game.name}</h3>
                  <p className="mb-2 type-small text-muted-foreground">{game.summary}</p>
                  <div className="mt-auto">
                    <TextLink href={["pawloaf-pop", "skybreak", "puzzle-universe"].includes(game.slug) ? game.url + "?ref=plomus" : game.url} external aria-label={`플레이하기: ${game.name} (새 창)`}>
                      플레이하기
                    </TextLink>
                  </div>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ))}

      <Section flush>
        <Container>
          <p className="type-small text-muted-foreground">
            Puzzle Universe를 뺀 게임의 기록은 게임을 한 브라우저에만 저장됩니다. 브라우저 데이터를 지우면 기록도 지워집니다.
          </p>
        </Container>
      </Section>

      <CtaBand title="게임에서 불편한 점이 있으면 알려 주세요" />
    </>
  );
}
