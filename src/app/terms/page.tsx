import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "이용약관",
  description: "플로머스 회사 사이트 이용약관 (임시 초안).",
  path: "/terms",
});

const sections = [
  {
    title: "1. 목적",
    body: "본 약관은 플로머스가 운영하는 회사 사이트의 이용 조건과 절차에 관한 사항을 규정합니다. 개별 서비스(등기견적 비교, AI 발주·제안 베타, 모바일 커머스 베타 등)의 이용 조건은 해당 서비스의 약관을 따릅니다.",
  },
  {
    title: "2. 서비스 범위",
    body: "회사 소개·서비스 안내·라인업·인사이트·문의 폼 등 마케팅·문의 목적의 정적 콘텐츠를 제공합니다. 일부 페이지(/demos/*)는 평가자·심사위원 등을 위한 내부 검토용입니다.",
  },
  {
    title: "3. 책임의 한계",
    body: "사이트의 정보는 정확성·최신성을 유지하기 위해 노력하나, 자동 생성 결과물·초안 산출물 등에는 \"초안\" 또는 그에 상응하는 단서가 포함됩니다. 검토·검증 책임은 사용자에게 있습니다.",
  },
  {
    title: "4. 지적재산권",
    body: "사이트에 게시된 글·이미지·디자인의 저작권은 플로머스 또는 정당한 권리자에게 있습니다. 무단 복제·배포·2차 가공을 금지합니다.",
  },
  {
    title: "5. 문의 및 변경",
    body: `약관 변경이 필요한 경우 본 페이지에 변경 사항을 고지합니다. 문의는 ${siteConfig.email} 로 보내주십시오.`,
  },
];

export default function TermsPage() {
  return (
    <Section className="pt-20 pb-20 lg:pt-28">
      <Container size="narrow">
        <Badge tone="muted">초안 · 변호사 자문 전</Badge>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          이용약관
        </h1>
        <p className="mt-6 text-sm text-muted-foreground">
          최종 갱신: {siteConfig.updatedAt}
        </p>
        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold text-foreground">
                {section.title}
              </h2>
              <p className="mt-3 text-base leading-7 text-muted-foreground">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </Container>
    </Section>
  );
}
