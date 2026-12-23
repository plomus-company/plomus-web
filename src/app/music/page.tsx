import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { musicVerifiedAt, releases, type Release } from "@/data/music";
import { goLinks } from "@/lib/goLinks";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

const trackCount = releases.reduce((sum, release) => sum + release.tracks.length, 0);

export const metadata = createPageMetadata({
  title: "음악",
  description: `플로머스가 공개한 음반 ${releases.length}장, ${trackCount}곡을 모았습니다. 피아노 중심의 뉴에이지부터 일렉트로니카, 팝, 하우스까지 SoundCloud를 비롯해 음반에 따라 Spotify·Apple Music·Deezer에서도 들을 수 있습니다.`,
  path: "/music",
});

const albums = releases.filter((release) => release.type === "정규 앨범");
const others = releases.filter((release) => release.type !== "정규 앨범");

const shelves: { id: string; title: string; description: string; genres: Release["genre"][] }[] = [
  {
    id: "calm",
    title: "뉴에이지·피아노·재즈",
    description: "책을 읽거나 하루를 정리할 때 어울리는 조용한 음악입니다.",
    genres: ["뉴에이지", "앰비언트", "모던 피아노", "재즈"],
  },
  {
    id: "electronica",
    title: "일렉트로니카",
    description: "일하는 동안 틀어 두기 좋은 전자음악입니다.",
    genres: ["일렉트로니카", "다운템포", "로파이", "신스웨이브"],
  },
  {
    id: "upbeat",
    title: "팝·댄스·록",
    description: "박자가 또렷하고 기분이 가벼워지는 곡들입니다.",
    genres: ["팝", "알앤비", "인디 팝록", "팝 훵크", "누디스코", "댄스", "록", "하우스"],
  },
];

const stores = [
  { key: "soundcloud", label: "SoundCloud" },
  { key: "apple", label: "Apple Music" },
  { key: "deezer", label: "Deezer" },
] as const;

const picks = [
  { title: "Windowlight", album: "Small Motion", genre: "일렉트로니카", soundcloud: "windowlight-1", youtube: "QbOOvHJf72o" },
  { title: "Cup and Corner", album: "Between Corners", genre: "일렉트로니카", soundcloud: "cup-and-corner-2", youtube: "_qERFIavDlw" },
  { title: "River Lamps, Returning", album: "Homeward Light", genre: "뉴에이지", soundcloud: "river-lamps-returning-3", youtube: "3TgQp25EEoE" },
  { title: "Quiet Crossing", album: "Small Motion", genre: "일렉트로니카", soundcloud: "quiet-crossing-3", youtube: "VjshLLkD5yo" },
  { title: "Seven Step Kite", album: "Uneven Shapes", genre: "팝", soundcloud: "seven-step-kite-3", youtube: "KcNbavL5lvA" },
];

function ReleaseCard({ release, large = false }: { release: Release; large?: boolean }) {
  const { title, tracks } = release;
  return (
    <li className="flex h-full flex-col rounded-lg border border-border bg-card p-4 lg:p-5" data-testid="release">
      <div className="flex gap-4">
        <Image
          src={`/music/${release.slug}.webp`}
          alt=""
          width={480}
          height={480}
          unoptimized
          loading={large ? "eager" : "lazy"}
          className={cn("shrink-0 self-start rounded-md", large ? "size-28 sm:size-40" : "size-24")}
        />
        <div className="min-w-0">
          <h3 lang="en" className="type-h4 text-foreground">{title}</h3>
          <p className="mt-1.5 type-caption text-muted-foreground">
            {release.type} · {release.genre} · {tracks.length}곡 · {release.minutes}분
          </p>
          <p className="type-caption tabular-nums text-muted-foreground">
            {release.date.replaceAll("-", ".")} {release.apple || release.deezer ? "발매" : "공개"}
          </p>
        </div>
      </div>
      <p className="mt-4 mb-2 type-caption text-muted-foreground">
        <span className="sr-only">수록곡: </span>
        <span lang="en">{tracks.join(" · ")}</span>
      </p>
      <ul className="mt-auto flex flex-wrap gap-x-5">
        {stores.map(({ key, label }) =>
          release[key] ? (
            <li key={key}>
              <a
                href={release[key]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center type-small font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {label}
                <span className="sr-only">에서 {title} 듣기 (새 창)</span>
              </a>
            </li>
          ) : null,
        )}
      </ul>
    </li>
  );
}

export default function MusicPage() {
  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", href: "/" },
    { name: "음악", href: "/music" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} id="music-breadcrumbs" />
      <PageHero
        beforeBand
        eyebrow="음악"
        title="일상 곁에 틀어 두는 플로머스의 음악"
        lead={`PLOMUS라는 이름으로 공개한 음반 ${releases.length}장, ${trackCount}곡을 모았습니다. 음반마다 들을 수 있는 곳을 바로 연결해 두었습니다.`}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" href={goLinks.spotify} external>
            Spotify에서 듣기
          </Button>
          <Button size="lg" variant="outline" href="https://soundcloud.com/plomus" external>
            SoundCloud에서 듣기
          </Button>
          <Button size="lg" variant="outline" href="https://www.youtube.com/@plomusmusic" external>
            YouTube에서 보기
          </Button>
        </div>
      </PageHero>

      <Section tone="elevated">
        <Container>
          <SectionHeader
            title="처음이라면 이 5곡부터"
            description="일렉트로니카, 뉴에이지, 팝 음반에서 5곡을 골랐습니다. SoundCloud에서 듣고, YouTube에서는 영상으로 볼 수 있습니다."
          />
          <ul className="mb-12 divide-y divide-border rounded-lg border border-border bg-card px-4 lg:mb-16 lg:px-5">
            {picks.map((pick) => (
              <li
                key={pick.title}
                className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <div className="min-w-0">
                  <h3 lang="en" className="type-h4 text-foreground">{pick.title}</h3>
                  <p className="type-caption text-muted-foreground">
                    <span lang="en">{pick.album}</span> · {pick.genre}
                  </p>
                </div>
                <div className="flex flex-wrap gap-x-3 sm:gap-x-5">
                  <TextLink
                    href={`https://soundcloud.com/plomus/${pick.soundcloud}`}
                    external
                    aria-label={`SoundCloud에서 듣기: ${pick.title} (새 창)`}
                  >
                    SoundCloud에서 듣기
                  </TextLink>
                  <TextLink
                    href={`https://www.youtube.com/watch?v=${pick.youtube}`}
                    external
                    aria-label={`YouTube에서 보기: ${pick.title} (새 창)`}
                  >
                    YouTube에서 보기
                  </TextLink>
                </div>
              </li>
            ))}
          </ul>
          <SectionHeader title="정규 앨범" />
          <ul className="grid gap-6 lg:grid-cols-2">
            {albums.map((release) => (
              <ReleaseCard key={release.slug} release={release} large />
            ))}
          </ul>
        </Container>
      </Section>

      {shelves.map((shelf, index) => (
        <Section key={shelf.id} id={shelf.id} tone={index % 2 ? "elevated" : "default"}>
          <Container>
            <SectionHeader title={shelf.title} description={shelf.description} />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {others
                .filter((release) => shelf.genres.includes(release.genre))
                .map((release) => (
                  <ReleaseCard key={release.slug} release={release} />
                ))}
            </ul>
          </Container>
        </Section>
      ))}

      <Section tone="elevated">
        <Container>
          <h2 className="type-h4 text-foreground">음악을 만드는 방법</h2>
          <p className="mt-2 max-w-[640px] type-small text-muted-foreground">
            곡은 AI 음악 생성 도구나 AI의 도움을 받아 짠 코드로 만들고, 플로머스가 골라 공개합니다.
            들을 수 있는 곳은 {musicVerifiedAt.replaceAll("-", ".")}에 확인했으며, 음원사
            사정에 따라 달라질 수 있습니다.
          </p>
        </Container>
      </Section>

      <CtaBand
        title="음악을 쓰고 싶다면 먼저 알려 주세요"
        description="영상이나 매장, 행사에 쓰려면 곡 제목과 쓰실 곳을 적어 보내 주세요. 가능한 범위를 확인해 답장드립니다."
        href="/contact?topic=partnership"
        label="음악 사용 문의하기"
      />
    </>
  );
}
