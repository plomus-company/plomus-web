import { PolicyPage, type PolicySection } from "@/components/ui/PolicyPage";
import { siteConfig } from "@/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "개인정보처리방침",
  description:
    "플로머스 홈페이지가 받는 개인정보와 쓰는 목적, 보관 기간, 맡기는 곳, 삭제를 요청하는 방법을 안내합니다.",
  path: "/privacy",
});

const sections: PolicySection[] = [
  {
    title: "받는 정보와 쓰는 목적",
    paragraphs: ["회원 가입은 없습니다. 문의를 보낼 때 적어 주신 내용과 방문 통계만 다룹니다."],
    rows: [
      { label: "문의 필수 항목", value: "이름, 이메일, 문의 유형, 메시지" },
      { label: "문의 선택 항목", value: "회사·소속" },
      {
        label: "문의와 함께 남는 정보",
        value:
          "접수 시각, 문의 페이지로 들어온 경로 표시(주소에 있을 때만). 반복 접수를 막으려고 IP 주소를 잠시 확인하지만 문의 기록에는 남기지 않습니다.",
      },
      { label: "문의 이용 목적", value: "문의 답변, 베타 신청 처리, 협력·제휴 검토 연락" },
      {
        label: "방문 통계",
        value:
          "방문한 페이지 주소, 접속 시각, 기기·브라우저 종류, 대략적인 지역, 쿠키 식별값. 어떤 페이지가 쓰이는지 파악해 사이트를 고치는 데 씁니다. 외부 링크를 누른 횟수도 셉니다. Google Analytics는 광고 성과 측정과 광고 대상 분류에 쓰는 신호를 쿠키 식별값과 함께 Google 광고 서버로도 보냅니다.",
      },
    ],
  },
  {
    title: "보관 기간과 파기",
    paragraphs: [
      "문의 내용은 응대를 마친 뒤 1년 동안 보관하고 복구할 수 없게 지웁니다. 계약으로 이어지면 계약서와 관련 법령에서 정한 기간을 따릅니다.",
      "방문 통계에서 방문자를 구분하는 기록은 최대 14개월 보관됩니다.",
    ],
  },
  {
    title: "제3자 제공",
    paragraphs: [
      "받은 개인정보를 다른 회사에 팔거나 제공하지 않습니다. 법령에 따라 수사기관 등이 적법하게 요청한 경우만 예외입니다. 광고 메일도 보내지 않습니다.",
    ],
  },
  {
    title: "처리를 맡긴 곳과 국외 이전",
    paragraphs: [
      "문의 접수와 사이트 운영에 필요한 일을 아래 해외 회사에 맡깁니다. 문의를 보내거나 페이지를 열 때마다 암호화된 통신으로 전송되며, 미국을 비롯해 각 회사가 서버를 둔 나라에서 처리될 수 있습니다.",
    ],
    rows: [
      {
        label: "Google LLC",
        value:
          "문의 항목 전체와 방문 통계. 문의 기록 보관(Google Sheets), 메일 수신(Gmail), 방문 통계와 광고 측정 신호(Google Analytics)에 쓰며, 위에 적은 보관 기간을 따릅니다. 연락처 googlekrsupport@google.com",
      },
      {
        label: "Plus Five Five, Inc. (Resend)",
        value:
          "문의 항목 전체. 문의 알림과 접수 확인 메일을 보내는 데 쓰며, 발송 기록은 Resend의 보관 기준에 따라 지워집니다. 연락처 support@resend.com",
      },
      {
        label: "Cloudflare, Inc.",
        value:
          "IP 주소 등 접속 정보와 전송 중인 문의 내용. 홈페이지 운영과 보안에 쓰며, Cloudflare의 보관 기준을 따릅니다. 연락처 privacyquestions@cloudflare.com",
      },
    ],
  },
  {
    title: "거부할 권리",
    paragraphs: [
      `문의 양식에 정보를 적고 싶지 않으면 보내지 않아도 됩니다. 그때는 양식으로 답변을 드리기 어려우니 ${siteConfig.email}으로 필요한 내용만 적어 보내 주세요.`,
      "해외에서 처리되는 것을 원하지 않으면 양식과 이메일(Gmail) 대신 페이지 아래 회사 주소로 우편을 보내 주세요. 답변이 늦어질 수 있습니다.",
      "방문 통계와 광고 측정에 쓰는 쿠키는 브라우저 설정에서 막거나 지울 수 있습니다. 막아도 사이트는 그대로 볼 수 있습니다. Google의 맞춤 광고는 myadcenter.google.com에서 끌 수 있습니다.",
    ],
  },
  {
    title: "열람·정정·삭제 요청",
    paragraphs: [
      `언제든지 내 정보를 보여 달라거나 고치고 지워 달라고, 또는 처리를 멈춰 달라고 요청할 수 있습니다. ${siteConfig.email}으로 보내 주시면 본인인지 확인한 뒤 10일 안에 처리 결과를 알려 드립니다.`,
      "만 14세 미만 어린이의 개인정보는 받지 않습니다. 보호자가 대신 문의해 주세요.",
    ],
  },
  {
    title: "안전하게 지키는 방법",
    paragraphs: [
      "정보는 암호화된 통신(HTTPS)으로 주고받고, 문의 기록은 응대에 필요한 사람만 볼 수 있게 관리합니다.",
    ],
  },
  {
    title: "책임자와 도움받을 곳",
    rows: [
      {
        label: "개인정보 보호책임자",
        value: `대표 ${siteConfig.representativeName} · ${siteConfig.email}`,
      },
      { label: "개인정보침해 신고센터", value: "국번 없이 118 · privacy.kisa.or.kr" },
      { label: "개인정보 분쟁조정위원회", value: "1833-6972 · kopico.go.kr" },
    ],
  },
  {
    title: "바뀔 때 알리는 방법",
    paragraphs: ["내용이 바뀌면 이 페이지에 바뀐 내용과 시행일을 함께 적습니다."],
  },
];

export default function PrivacyPage() {
  return (
    <PolicyPage
      title="개인정보처리방침"
      lead="플로머스 홈페이지(www.plomus.com)가 어떤 정보를 받고 어떻게 쓰는지 적었습니다. 따로 운영하는 서비스는 그 서비스의 처리방침을 따릅니다."
      effectiveAt={siteConfig.policyEffectiveAt}
      sections={sections}
    />
  );
}
