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
    "등기견적 안내·AI 발주·제안 베타·커머스 베타·협력 제안 등 문의 유형을 선택해 연락 주세요.",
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
              문의하기
            </h1>
            <p className="mt-6 text-base leading-7 text-muted-foreground">
              문의 유형을 선택하면 담당 흐름으로 분류합니다. 평일 기준 24시간 이내 1차 회신을 드립니다.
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
