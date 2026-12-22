import { PolicyPage, type PolicySection } from "@/components/ui/PolicyPage";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "이용약관",
  description: "플로머스 홈페이지를 이용할 때 적용되는 조건과 저작권, 책임 범위를 안내합니다.",
  path: "/terms",
});

const sections: PolicySection[] = [
  {
    title: "적용 범위",
    paragraphs: [
      "이 약관은 플로머스 홈페이지(www.plomus.com)에 적용됩니다. AI 발주·제안 자동화, 모바일 커머스처럼 따로 신청하는 서비스는 해당 서비스의 계약과 약관을 따릅니다.",
    ],
  },
  {
    title: "제공하는 내용",
    paragraphs: [
      "회사와 서비스 소개, 운영 기록, 웹소설 첫 화, 캐릭터와 음악 소개, 문의 접수를 제공합니다. 모두 가입 없이 무료로 볼 수 있습니다.",
      "체험 화면에 나오는 업체와 숫자는 이해를 돕기 위한 예시입니다.",
    ],
  },
  {
    title: "저작권",
    paragraphs: [
      "사이트에 실린 글, 그림, 캐릭터, 음악과 디자인의 권리는 플로머스 또는 정당한 권리자에게 있습니다. 허락 없이 복제하거나 배포하고 고쳐 쓸 수 없습니다. 페이지 주소를 공유하거나 출처를 밝히고 법이 허용하는 범위에서 인용하는 것은 괜찮습니다.",
      "일부 그림과 음악은 AI 도구를 써서 만들었습니다.",
    ],
  },
  {
    title: "하지 말아야 할 일",
    paragraphs: [
      "다른 사람의 정보로 문의를 보내거나, 사이트 운영을 방해하거나, 자동 프로그램으로 콘텐츠를 대량 복제하는 행위는 할 수 없습니다.",
    ],
  },
  {
    title: "책임의 범위",
    paragraphs: [
      "정확한 최신 정보를 싣도록 노력하지만 내용이 달라질 수 있습니다. 계약이나 구매를 결정하기 전에는 문의해서 확인해 주세요.",
      "외부 사이트로 연결되는 링크의 내용과 거래는 그 사이트의 운영자가 책임집니다. 플로머스의 고의나 중대한 과실로 생긴 손해의 책임은 이 약관으로 줄어들지 않습니다.",
    ],
  },
  {
    title: "변경과 문의",
    paragraphs: [
      `약관이 바뀌면 이 페이지에 바뀐 내용과 시행일을 함께 적습니다. 이 약관은 대한민국 법을 따릅니다. 궁금한 점은 ${siteConfig.email}으로 보내 주세요.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <PolicyPage
      title="이용약관"
      lead="플로머스 홈페이지를 볼 때 적용되는 약속입니다."
      effectiveAt={siteConfig.policyEffectiveAt}
      sections={sections}
    />
  );
}
