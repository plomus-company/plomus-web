import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "문의하기",
  description:
    "웹서비스 구축, AI 발주·제안 자동화, 모바일 커머스 도입과 제휴 문의를 받습니다.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Section className="lg:pt-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-12">
          <div>
            <p className="mb-4 type-caption font-medium text-muted-foreground">문의</p>
            <h1 className="type-h1 text-foreground">
              지금 필요한 디지털 채널을 알려주세요
            </h1>
            <p className="mt-5 type-lead text-muted-foreground">
              현재 상황, 필요한 일정, 참고할 주소를 함께 보내 주세요. 어떻게 작게
              시작할 수 있을지 정리해 답장드립니다.
            </p>
            <dl className="mt-8 grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-2 type-small">
              <dt className="text-muted-foreground">이메일</dt>
              <dd>
                <a
                  className="inline-flex min-h-11 items-center text-foreground underline decoration-border underline-offset-4 hover:text-accent"
                  href={`mailto:${siteConfig.email}`}
                >
                  {siteConfig.email}
                </a>
              </dd>
              <dt className="text-muted-foreground">회신 시간</dt>
              <dd className="text-foreground">{siteConfig.responseWindow}</dd>
              <dt className="text-muted-foreground">주소</dt>
              <dd className="text-foreground">{siteConfig.address}</dd>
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
