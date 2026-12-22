export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export const primaryNav: NavItem[] = [
  { label: "서비스", href: "/services" },
  { label: "포트폴리오", href: "/portfolio" },
  { label: "캐릭터", href: "/characters" },
  { label: "회사 소개", href: "/about" },
  { label: "문의", href: "/contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "서비스",
    items: [
      { label: "AI 발주·제안 자동화", href: "/services/decisioning" },
      { label: "모바일 커머스 운영", href: "/services/commerce" },
      { label: "외부 배포 포트폴리오", href: "/portfolio" },
      { label: "영어 정보 블로그", href: "/portfolio#english-blogs" },
      { label: "전체 라인업", href: "/products" },
    ],
  },
  {
    title: "회사",
    items: [
      { label: "회사 소개", href: "/about" },
      { label: "캐릭터 IP", href: "/characters" },
      { label: "문의하기", href: "/contact" },
    ],
  },
  {
    title: "정책",
    items: [
      { label: "개인정보처리방침", href: "/privacy" },
      { label: "이용약관", href: "/terms" },
    ],
  },
];
