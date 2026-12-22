import Image from "next/image";
import { ArrowRight, Moon, Sun, Sunrise, Sunset } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CharacterExplorer } from "@/components/characters/CharacterExplorer";
import { characters } from "@/data/characters";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "캐릭터 IP",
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

export default function CharactersPage() {
  const featured = characters.filter((c) => c.featured);
  const heroPicks = ["hamu", "ommi", "rollu", "kkambi", "numo", "pugo"]
    .map((slug) => featured.find((c) => c.slug === slug))
    .filter((c): c is (typeof featured)[number] => Boolean(c?.image));

  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", href: "/" },
    { name: "캐릭터 IP", href: "/characters" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbs} id="characters-breadcrumbs" />

      {/* Hero */}
      <Section className="overflow-hidden pt-20 pb-16 lg:pt-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="max-w-xl">
              <Badge tone="accent">Character IP</Badge>
              <h1 className="mt-6 text-4xl font-bold leading-[1.25] text-foreground sm:text-5xl">
                작은 몸짓 하나로
                <br />
                마음을 여는 친구들
              </h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                플로머스가 직접 기르고 있는 캐릭터 {characters.length}종을
                소개합니다. 말 대신 몸짓으로 이야기하는 친구들이라, 짧은 영상과
                스티커, 굿즈 어디에서나 한눈에 마음이 전해집니다.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#world" size="lg" variant="secondary">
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
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] border border-border bg-[hsl(36_30%_90%)]">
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
                  <p className="mt-2 text-center text-sm font-medium text-secondary-foreground">
                    {c.name}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* World */}
      <Section id="world" tone="elevated" className="scroll-mt-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                World
              </p>
              <h2 className="mt-3 text-3xl font-bold text-foreground lg:text-4xl">
                솔바람 지붕뜰
              </h2>
              <p className="mt-5 text-base leading-8 text-secondary-foreground lg:text-lg">
                오래된 도시의 가장 높은 지붕 위, 담쟁이와 화분과 얕은 물웅덩이가
                있는 작은 정원입니다. 낮에는 아홉 친구가 저마다 느긋하게 하루를
                보내고, 해가 지면 정원지기가 보랏빛 선을 그어 뜰을 포근하게
                닫아 줍니다.
              </p>
              <p className="mt-4 text-base leading-8 text-muted-foreground">
                큰 사건 대신 물 한 모금, 이슬 한 방울, 뒤집힌 몸 하나 같은 작은
                일이 이야기의 중심입니다. 누가 이기는 이야기보다 누가 누구를
                조금 도와주는 이야기를 그립니다.
              </p>
              <div className="mt-8 rounded-[14px] border border-border bg-card p-5">
                <p className="text-sm font-semibold text-foreground">뜰의 약속</p>
                <ol className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">
                  {gardenRules.map((r, i) => (
                    <li key={r} className="flex gap-3">
                      <span className="font-mono text-xs leading-6 text-secondary-foreground">
                        0{i + 1}
                      </span>
                      {r}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <ol className="relative space-y-4 border-l border-[hsl(var(--plomus-divider))] pl-6 lg:mt-12">
              {dayFlow.map(({ icon: Icon, time, text }) => (
                <li key={time} className="relative">
                  <span className="absolute -left-[37px] top-4 inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-card text-secondary-foreground">
                    <Icon size={16} strokeWidth={1.5} aria-hidden />
                  </span>
                  <div className="rounded-[14px] border border-border bg-card p-5">
                    <p className="text-sm font-semibold text-foreground">{time}</p>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <header className="mt-20 max-w-2xl">
            <h2 className="text-2xl font-bold text-foreground lg:text-3xl">
              지붕뜰의 열 친구
            </h2>
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              카드를 누르면 성격, 좋아하는 것, 친구 사이와 이야기 씨앗을 볼 수
              있습니다.
            </p>
          </header>

          <CharacterExplorer characters={characters} groups={groups} />
        </Container>
      </Section>

      {/* CTA */}
      <Section>
        <Container>
          <div className="rounded-[20px] border border-border bg-card px-6 py-12 text-center lg:px-16">
            <h2 className="text-2xl font-bold text-foreground lg:text-3xl">
              캐릭터와 함께할 이야기를 기다립니다
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted-foreground">
              굿즈, 스티커, 짧은 영상, 브랜드 협업까지. 캐릭터 활용이나 협업에
              관심이 있다면 편하게 문의해 주세요.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/contact" size="lg">
                협업 문의하기
                <ArrowRight size={18} strokeWidth={1.5} aria-hidden />
              </Button>
            </div>
            <p className="mt-8 text-xs leading-5 text-muted-foreground">
              캐릭터 이름과 설정은 개발 중이며 바뀔 수 있습니다.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
