import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "개인정보처리방침",
  description: "플로머스 개인정보처리방침 (임시 초안).",
  path: "/privacy",
});

const sections = [
  {
    title: "1. 수집하는 개인정보 항목",
    body: "문의 폼을 통해 이름·이메일·소속·문의 유형·메시지를 수집합니다. 등기견적 비교 베타 등 별도 서비스 이용 시 해당 서비스 약관과 처리방침을 별도 고지합니다.",
  },
  {
    title: "2. 수집 목적",
    body: "문의 응대, 베타 신청 처리, 협력·제휴 검토를 위한 연락에 한해 사용합니다. 마케팅·광고 목적의 별도 활용은 사전 동의 시에만 진행합니다.",
  },
  {
    title: "3. 보유 기간",
    body: "문의 응대 완료 후 1년간 보관 후 파기합니다. 베타 도입으로 이어진 경우 별도 계약서에서 정한 기간을 따릅니다.",
  },
  {
    title: "4. 제3자 제공",
    body: "법령에 따른 요청 외에는 제3자에게 제공하지 않습니다. 외부 협력사 위탁이 필요한 경우 사전 고지·동의 절차를 거칩니다.",
  },
  {
    title: "5. 개인정보 보호 책임자",
    body: `대표 ${siteConfig.representativeName} · ${siteConfig.email}`,
  },
];

export default function PrivacyPage() {
  return (
    <Section className="pt-20 pb-20 lg:pt-28">
      <Container size="narrow">
        <Badge tone="muted">초안 · 변호사 자문 전</Badge>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          개인정보처리방침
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
