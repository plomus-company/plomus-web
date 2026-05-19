import Link from "next/link";
import { ArrowRight, Compass, ShoppingBag } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "서비스",
  description:
    "두 축의 서비스 — AI 발주·제안 자동화(트랙 A)와 모바일 커머스 운영 플랫폼(트랙 B).",
  path: "/services",
});

const icons = {
  decisioning: Compass,
  commerce: ShoppingBag,
};

export default function ServicesPage() {
  return (
    <>
      <Section className="pt-20 pb-12 lg:pt-28">
        <Container>
          <div className="max-w-3xl">
            <Badge tone="accent">Services</Badge>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              두 축의 서비스
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground lg:text-xl lg:leading-9">
              구축 의사결정 단계와 채널 운영 단계를 같은 회사 안에서 책임집니다. 두 트랙은 같은 비전의 진입로이며 경쟁하지 않습니다.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {services.map((service) => {
              const Icon = icons[service.slug];
              return (
                <article
                  key={service.slug}
                  className="flex flex-col rounded-xl border border-border bg-card p-8"
                >
                  <div className="flex items-center gap-3">
                    <Badge tone="warning">{service.badge}</Badge>
                    <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                      {service.trackLabel}
                    </span>
                  </div>
                  <h2 className="mt-4 flex items-center gap-3 text-2xl font-bold text-foreground">
                    <Icon size={24} strokeWidth={1.5} className="text-accent" />
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-7 text-muted-foreground">
                    {service.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">
                    <span className="font-medium text-foreground">대상.</span>{" "}
                    {service.audience}
                  </p>
                  <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                    {service.outcomes.map((outcome) => (
                      <li key={outcome} className="flex gap-2">
                        <span
                          aria-hidden
                          className="mt-2 inline-block h-1 w-1 rounded-full bg-accent"
                        />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex gap-3">
                    <Button href={`/services/${service.slug}`}>
                      자세히 보기
                      <ArrowRight size={16} strokeWidth={1.5} />
                    </Button>
                    <Button variant="outline" href="/contact">
                      베타 신청
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section tone="elevated">
        <Container>
          <div className="rounded-xl border border-border bg-card p-8 lg:p-10">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              운영 원칙
            </p>
            <h2 className="mt-3 text-2xl font-bold text-foreground lg:text-3xl">
              SI 공급자측 고객과 외주 대안은 충돌하지 않습니다
            </h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
              트랙 A에서 SI 기업·웹앱 개발사·디지털 에이전시는 영업·제안 생산성을 높이는 공급자측 고객입니다. 트랙 B에서 외주 대비 비교는 전통적인 외주 견적 프로세스를 기준으로 설명합니다. 두 트랙은 같은 회사가 가치사슬의 서로 다른 단계를 다루는 방식입니다.
            </p>
            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
              >
                회사 소개에서 자세히 보기
                <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
