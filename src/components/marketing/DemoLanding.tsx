import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { BulletList } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import type { Demo } from "@/data/demos";

/** 데모 상단: 뒤로 가기, 상태, 제목, 설명 */
export function DemoHeader({ demo }: { demo: Demo }) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <TextLink href="/products" back>
          라인업으로 돌아가기
        </TextLink>
        <Badge tone="muted">내부 데모 · 검색에 나오지 않음</Badge>
      </div>
      <p className="mt-6 type-caption font-medium text-muted-foreground">
        {demo.eyebrow}
      </p>
      <h1 className="mt-3 max-w-[720px] type-h1 text-foreground">{demo.title}</h1>
      <p className="mt-5 max-w-[640px] type-lead text-muted-foreground">
        {demo.description}
      </p>
      <p className="mt-3 type-caption text-muted-foreground">
        대상: {demo.audience} · {demo.status}
      </p>
    </>
  );
}

export function DemoLanding({ demo }: { demo: Demo }) {
  const contactHref = `/contact?topic=${encodeURIComponent(demo.contactTopic)}&ref=demo-${demo.slug}`;
  return (
    <Section className="lg:pt-20">
      <Container>
        <DemoHeader demo={demo} />

        <dl className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {demo.stats.map((stat) => (
            <div key={stat.label} className="bg-card p-5">
              <dt className="type-caption text-muted-foreground">{stat.label}</dt>
              <dd className="mt-1 type-small font-medium text-foreground">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <section className="rounded-lg border border-border bg-card p-6">
            <h2 className="type-h4 text-foreground">데모 범위</h2>
            <BulletList items={demo.scope} className="mt-3" />
          </section>
          <section className="rounded-lg border border-border bg-card p-6">
            <h2 className="type-h4 text-foreground">설명을 들으며 보고 싶으신가요</h2>
            <p className="mt-3 mb-5 type-small text-muted-foreground">
              예시 화면은 아래에서 바로 눌러 볼 수 있습니다. 자세한 시연이 필요하면
              신청해 주세요. 영업일 기준 24시간 이내 1차 회신을 드립니다.
            </p>
            <Button href={contactHref}>시연 신청하기</Button>
          </section>
        </div>
      </Container>
    </Section>
  );
}
