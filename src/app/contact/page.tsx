import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "문의하기",
  description:
    "MVP 구축, AI 발주·제안 자동화, 모바일 커머스 운영, 등기견적 안내와 제휴 문의를 접수합니다.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Section className="pt-20 pb-20 lg:pt-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr]">
          <div>
            <Badge tone="accent">Contact</Badge>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              지금 필요한 디지털 채널을 알려주세요
            </h1>
            <p className="mt-6 text-base leading-7 text-muted-foreground">
              현재 상황, 필요한 일정, 참고 URL을 함께 보내주시면 어떤 방식으로
              작게 시작할 수 있을지 영업일 기준 24시간 이내 1차 회신드립니다.
            </p>
            <dl className="mt-10 space-y-4 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  이메일
                </dt>
                <dd className="mt-1">
                  <a
                    className="text-foreground hover:text-accent"
                    href={`mailto:${siteConfig.email}`}
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  주소
                </dt>
                <dd className="mt-1 text-foreground">{siteConfig.address}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  응답 SLA
                </dt>
                <dd className="mt-1 text-foreground">{siteConfig.responseWindow}</dd>
              </div>
            </dl>
          </div>
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </div>
      </Container>
    </Section>
  );
}
