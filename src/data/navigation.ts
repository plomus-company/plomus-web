export type NavItem = {
  label: string;
  href: string;
  /** Next.js 밖에서 만든 정적 페이지라 일반 링크로 연다 */
  native?: boolean;
};

export type NavGroup = {
  label: string;
  /** 눌러서 펼치는 하위 메뉴 */
  children: NavItem[];
};

export const primaryNav: (NavItem | NavGroup)[] = [
  { label: "서비스", href: "/services" },
  { label: "포트폴리오", href: "/portfolio" },
  { label: "프로젝트", href: "/projects" },
  {
    label: "콘텐츠",
    children: [
      { label: "캐릭터", href: "/characters" },
      { label: "웹소설", href: "/novels", native: true },
      { label: "웹툰", href: "/webtoon" },
      { label: "동화책", href: "/storybooks" },
      { label: "게임", href: "/games" },
      { label: "음악", href: "/music" },
    ],
  },
  { label: "회사 소개", href: "/about" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "서비스",
    items: [
      { label: "AI 발주·제안 자동화", href: "/services/decisioning" },
      { label: "모바일 커머스 운영", href: "/services/commerce" },
      { label: "제품 라인업", href: "/products" },
      { label: "운영 포트폴리오", href: "/portfolio" },
      { label: "공개 프로젝트", href: "/projects" },
    ],
  },
  {
    title: "콘텐츠",
    items: [
      { label: "캐릭터", href: "/characters" },
      { label: "웹소설", href: "/novels", native: true },
      { label: "웹툰", href: "/webtoon" },
      { label: "동화책", href: "/storybooks" },
      { label: "게임", href: "/games" },
      { label: "음악", href: "/music" },
      { label: "운영 인사이트", href: "/insights" },
      { label: "영어 정보 블로그", href: "/portfolio#english-blogs" },
    ],
  },
  {
    title: "회사",
    items: [
      { label: "회사 소개", href: "/about" },
      { label: "문의하기", href: "/contact" },
      { label: "개인정보처리방침", href: "/privacy" },
      { label: "이용약관", href: "/terms" },
    ],
  },
];
