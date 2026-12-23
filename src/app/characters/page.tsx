import Image from "next/image";
import { Moon, Sun, Sunrise, Sunset } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TextLink } from "@/components/ui/TextLink";
import { CtaBand } from "@/components/ui/CtaBand";
import { CharacterExplorer } from "@/components/characters/CharacterExplorer";
import { characters } from "@/data/characters";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "캐릭터",
  description:
    "플로머스가 기르는 자체 캐릭터들을 소개합니다. 지붕 위 작은 정원 '솔바람 지붕뜰'의 열 친구와 동물·사물·사람 캐릭터의 성격과 이야기를 만나 보세요.",
  path: "/characters",
});

const groups = ["동물 친구들", "사물·로봇·식물", "사람 캐릭터"];

const dayFlow = [
  {
    icon: Sunrise,
    time: "아침",
    text: "옴미가 화분 골목을 돌며 물을 나누고, 꽃이 열리면 나즌이 날아옵니다.",
  },
  {
    icon: Sun,
    time: "한낮",
    text: "해바닥이 따뜻해지면 하무는 낮잠을, 루파는 귀 정리를 시작합니다.",
  },
  {
    icon: Sunset,
    time: "오후·해질녘",
    text: "롤루가 조약돌 길에서 뒤집히고, 다이벳이 덩굴 틈에서 빼꼼 하루를 살핍니다.",
  },
  {
    icon: Moon,
    time: "밤",
    text: "정원지기 베시가 보랏빛 선을 그어 뜰을 닫고, 깜비의 배가 은은하게 켜집니다.",
  },
];

const gardenRules = [
  "물은 나눠 씁니다.",
  "뒤집힌 친구 곁에서는 함께 기다려 줍니다.",
  "해바닥은 모두의 자리입니다.",
  "말 대신 몸짓으로 마음을 전합니다.",
];

const sticker = (id: string) => `https://store.line.me/stickershop/product/${id}/ko`;

const linePicks = [
  {
    id: "37099275",
    name: "호리 호랑이 - 반가운 소식",
    detail: "호랑이 호리와 작은 까치가 전하는 한글 스티커 8종",
    alt: "반가워! 인사하는 호랑이 호리",
    url: sticker("37099275"),
  },
  {
    id: "37100217",
    name: "도담과 라온 - 서울 연애",
    detail: "아침 인사부터 굿나잇까지, 연인의 하루를 담은 한글 스티커 40종",
    alt: "손 흔들며 안녕 하는 안경 쓴 도담",
    url: sticker("37100217"),
  },
  {
    id: "36219258",
    name: "보리 병아리 — 부담 없는 안부",
    detail: "재촉하지 않고 다정하게 안부를 묻는 스티커 16종",
    alt: "천천히 해 라고 말하는 보리 병아리",
    url: sticker("36219258"),
  },
  {
    id: "36218896",
    name: "빵이 곰 — 곁에 있기",
    detail: "힘든 순간 곁에서 다독이고 응원하는 스티커 8종",
    alt: "그럴 수 있죠 라고 말하는 빵이 곰",
    url: sticker("36218896"),
  },
  {
    id: "37234071",
    name: "모리의 또렷한 하루 연락",
    detail: "읽었다는 답부터 시간 약속까지 전하는 토끼 모리 스티커",
    alt: "내용 읽었어요 라고 말하는 토끼 모리",
    url: sticker("37234071"),
  },
  {
    id: "6ac30e9c351ef75626dbb30e",
    name: "보듬 해치의 다정한 이모지",
    detail: "초록 갈기의 해치 보듬이 전하는 표정 이모지",
    alt: "여러 표정의 해치 보듬",
    url: "https://store.line.me/emojishop/product/6ac30e9c351ef75626dbb30e/ko",
  },
];

export default function CharactersPage() {
  const featured = characters.filter((c) => c.featured);
  const heroPicks = ["hamu", "ommi", "rollu", "kkambi", "numo", "pugo"]
    .map((slug) => featured.find((c) => c.slug === slug))
    .filter((c): c is (typeof featured)[number] => Boolean(c?.image));

  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", href: "/" },
    { name: "캐릭터", href: "/characters" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} id="characters-breadcrumbs" />

      {/* Hero */}
      <Section className="overflow-hidden pb-16 lg:pt-20 lg:pb-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="max-w-xl">
              <p className="mb-4 type-caption font-medium text-muted-foreground">캐릭터</p>
              <h1 className="type-h1 text-foreground">
                작은 몸짓 하나로
                <br />
                마음을 여는 친구들
              </h1>
              <p className="mt-5 type-lead text-muted-foreground">
                플로머스가 직접 기르고 있는 캐릭터 {characters.length}종을
                소개합니다. 말 대신 몸짓으로 이야기하는 친구들입니다.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#world" size="lg" variant="outline">
                  솔바람 지붕뜰 둘러보기
                </Button>
                <Button href="#lineup" size="lg" variant="outline">
                  전체 캐릭터 보기
                </Button>
              </div>
            </div>

            <ul
              className="grid grid-cols-3 gap-3 sm:gap-4"
              aria-label="대표 캐릭터"
            >
              {heroPicks.map((c, i) => (
                <li
                  key={c.slug}
                  className={
                    i % 3 === 1 ? "translate-y-6 sm:translate-y-10" : undefined
                  }
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border bg-[hsl(36_30%_90%)]">
                    <Image
                      src={c.image as string}
                      alt={`${c.name} · ${c.concept}`}
                      fill
                      priority
                      sizes="(min-width: 1024px) 180px, 30vw"
                      style={{ objectPosition: c.focus }}
                      className="object-cover"
                    />
                  </div>
                  <p className="mt-2 text-center type-small font-medium text-secondary-foreground">
                    {c.name}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* LINE 스티커 */}
      <Section id="line" className="scroll-mt-16">
        <Container>
          <SectionHeader
            title="LINE에서 만나는 플로머스 스티커"
            description="플로머스 캐릭터 스티커와 이모지를 LINE STORE에서 판매하고 있습니다. 한글 인사부터 표정 이모지까지, 대표작을 먼저 살펴보세요."
          />
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {linePicks.map((item) => (
              <Card key={item.id} as="li">
                <div className="flex justify-center rounded-md bg-foreground p-3">
                  <Image
                    src={`/line/${item.id}.png`}
                    alt={item.alt}
                    width={240}
                    height={240}
                    unoptimized
                    loading="lazy"
                    className="size-40 object-contain"
                  />
                </div>
                <h3 className="mt-4 type-h4 text-foreground">{item.name}</h3>
                <p className="mt-2 mb-4 type-small text-muted-foreground">{item.detail}</p>
                <TextLink
                  href={item.url}
                  external
                  className="mt-auto"
                  aria-label={`${item.name} 상점에서 보기 (새 창)`}
                >
                  상점에서 보기
                </TextLink>
              </Card>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/go/line-stickers" variant="outline" external>
              LINE 스티커 전체 보기
            </Button>
            <Button href="/go/line-emoji" variant="outline" external>
              LINE 이모지 전체 보기
            </Button>
          </div>
        </Container>
      </Section>

      {/* World */}
      <Section id="world" tone="elevated">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <h2 className="type-h2 text-foreground">
                솔바람 지붕뜰
              </h2>
              <p className="mt-4 type-body text-secondary-foreground">
                오래된 도시의 가장 높은 지붕 위, 담쟁이와 화분과 얕은 물웅덩이가
                있는 작은 정원입니다. 낮에는 아홉 친구가 저마다 느긋하게 하루를
                보내고, 해가 지면 정원지기가 보랏빛 선을 그어 뜰을 포근하게
                닫아 줍니다.
              </p>
              <p className="mt-4 type-body text-muted-foreground">
                큰 사건 대신 물 한 모금, 이슬 한 방울, 뒤집힌 몸 하나 같은 작은
                일이 이야기의 중심입니다. 누가 이기는 이야기보다 누가 누구를
                조금 도와주는 이야기를 그립니다.
              </p>
              <div className="mt-8 rounded-lg border border-border bg-card p-5">
                <h3 className="type-h4 text-foreground">뜰의 약속</h3>
                <ol className="mt-3 space-y-2 type-small text-muted-foreground">
                  {gardenRules.map((r, i) => (
                    <li key={r} className="flex gap-3">
                      <span className="tabular-nums text-secondary-foreground">
                        {i + 1}
                      </span>
                      {r}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <ol className="relative space-y-4 self-start border-l border-[hsl(var(--plomus-divider))] pl-6">
              {dayFlow.map(({ icon: Icon, time, text }) => (
                <li key={time} className="relative">
                  <span className="absolute -left-[37px] top-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card text-secondary-foreground">
                    <Icon size={16} strokeWidth={1.5} aria-hidden />
                  </span>
                  <div className="rounded-lg border border-border bg-card p-5">
                    <p className="type-small font-semibold text-foreground">{time}</p>
                    <p className="mt-1 type-small text-muted-foreground">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-16 lg:mt-20">
            <SectionHeader
              title="지붕뜰의 열 친구"
              description="카드를 누르면 성격, 좋아하는 것, 친구 사이와 이야기 씨앗을 볼 수 있습니다."
            />
          </div>

          <CharacterExplorer characters={characters} groups={groups} />
        </Container>
      </Section>

      <CtaBand
        title="캐릭터 이야기를 들려주세요"
        description="궁금한 점이나 함께 해 보고 싶은 이야기를 보내 주세요. 캐릭터 이름과 설정, 그림은 개발 중이며 바뀔 수 있습니다. 캐릭터 80종 소개는 사용 허락이나 상품 판매 안내가 아닙니다."
        href="/contact?topic=partnership"
        label="문의하기"
      />
    </>
  );
}
