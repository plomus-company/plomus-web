export type EnglishBlog = {
  slug: string;
  name: string;
  topic: string;
  url: string;
  displayUrl: string;
  summary: string;
};

export const englishBlogsVerifiedAt = "2026-12-23";

export const englishBlogs: EnglishBlog[] = [
  {
    slug: "airfryer",
    name: "Air Fryer Weeknight",
    topic: "음식·레시피",
    url: "https://airfryer-blog.plomus.com/",
    displayUrl: "airfryer-blog.plomus.com",
    summary:
      "에어프라이어 시간·온도표와 오븐 변환표를 제조사·USDA 기준과 함께 정리합니다.",
  },
  {
    slug: "money",
    name: "Steady Dollar",
    topic: "개인금융",
    url: "https://money-blog.plomus.com/",
    displayUrl: "money-blog.plomus.com",
    summary:
      "저축·예산·예금자 보호와 세금·복지 한도 등 미국 생활 금융 정보를 IRS·FDIC·CFPB 같은 공식 자료로 설명합니다.",
  },
  {
    slug: "trip",
    name: "Japan Korea Trip Planner",
    topic: "여행",
    url: "https://trip-blog.plomus.com/",
    displayUrl: "trip-blog.plomus.com",
    summary:
      "일본·한국 여행의 입국 규정, 면세 제도, 일정과 예산을 공식 발표 기준으로 정리합니다.",
  },
  {
    slug: "play",
    name: "Little Hands Play Lab",
    topic: "라이프스타일·육아",
    url: "https://play-blog.plomus.com/",
    displayUrl: "play-blog.plomus.com",
    summary:
      "1~5세 아이와 집에 있는 재료로 하는 놀이를 CDC·AAP·CPSC 자료의 안전 정보와 함께 소개합니다.",
  },
  {
    slug: "crochet",
    name: "Easy Crochet Corner",
    topic: "공예·DIY",
    url: "https://crochet-blog.plomus.com/",
    displayUrl: "crochet-blog.plomus.com",
    summary:
      "코바늘 호수·실 굵기 표, 미국·영국 용어 변환처럼 초보자가 자주 찾는 기준을 정리합니다.",
  },
  {
    slug: "creator",
    name: "Creator Utility Hub",
    topic: "AI·크리에이터 도구",
    url: "https://creator-blog.plomus.com/",
    displayUrl: "creator-blog.plomus.com",
    summary:
      "크리에이터용 AI·SaaS 도구의 요금과 한도를 공식 자료로 비교하고 무료 사용법을 정리합니다. 직접 시험한 결과는 글에 표시합니다.",
  },
];
