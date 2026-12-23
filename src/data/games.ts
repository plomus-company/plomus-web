/** 2026-12-23에 게임 화면과 안내 문구에서 확인한 값. 원본은 games.plomus.com (puzzle-universe만 별도 주소) */
export type Game = { slug: string; name: string; summary: string; url: string };

const hosted = (slug: string, name: string, summary: string): Game => ({
  slug,
  name,
  summary,
  url: `https://games.plomus.com/${slug}/`,
});

export const gameGroups: { id: string; title: string; description: string; games: Game[] }[] = [
  {
    id: "racing",
    title: "레이싱",
    description: "하늘, 바다, 눈길, 산길, 우주를 달리며 기록을 줄입니다.",
    games: [
      hosted("skybreak", "SKYBREAK", "제트기로 섬 사이의 링을 통과하는 3코스 레이스."),
      hosted("tiderun", "TIDERUN", "부표 사이를 달리고 점프대에서 터보를 모으는 제트스키."),
      hosted("frostarc", "FROSTARC", "깃발을 통과하며 점프와 트릭을 하는 스노보드."),
      hosted("ridgeline", "RIDGELINE", "바위와 점프대를 넘는 산악자전거 3코스."),
      hosted("novadrift", "NOVADRIFT", "성운과 소행성대를 지나는 우주선 레이스."),
      hosted("clouddive", "CLOUDDIVE", "고도를 조절하며 관문을 지나는 윙슈트 비행."),
      hosted("frostline-gt", "FROSTLINE GT", "설산 도로에서 시간을 겨루는 자동차 타임어택."),
    ],
  },
  {
    id: "puzzle",
    title: "퍼즐·캐주얼",
    description: "한 손으로 짧게 즐기는 게임입니다.",
    games: [
      hosted("mochi-hop", "모찌 점프", "톡 눌러 뛰어넘으며 별을 모으는 15코스 달리기."),
      hosted("tide-blocks", "파도 블록", "블록을 놓아 가로줄과 세로줄을 지우는 퍼즐."),
      hosted("moon-break", "달빛 궤도", "각도를 겨눠 공을 튕겨 블록을 깨는 게임."),
      hosted("parcel-sorting", "택배 분류소", "두 줄에 나눠 실은 택배를 번호순으로 내보내는 24단계 퍼즐."),
      {
        slug: "puzzle-universe",
        name: "Puzzle Universe",
        summary: "같은 조각 세 개를 맞추는 매치-3 퍼즐. 게임 화면의 글은 주로 영어입니다.",
        url: "https://puzzle-universe.plomus.com",
      },
    ],
  },
  {
    id: "three-kingdoms",
    title: "삼국지 이야기",
    description: "삼국지의 장면을 짧은 게임으로 옮겼습니다.",
    games: [
      hosted("plomus-cheonmyeong", "삼국지 천명패", "장수 패를 뽑고 바꿔 가며 고개를 넘는 원정."),
      hosted("hanjin-last-ferry", "한진의 마지막 배", "때를 맞춰 배를 띄워 사람들을 건네는 24단계."),
      hosted("jangpan-doyun", "장판의 조운", "세 갈래 길을 옮겨 가며 돌파하는 24단계."),
      hosted("redcliff-fire", "적벽의 화공", "길게 눌러 힘을 모았다가 놓아 불을 보내는 24단계."),
    ],
  },
  {
    id: "shop",
    title: "가게와 미니게임",
    description: "냥빵과 편의점을 소재로 한 게임입니다.",
    games: [
      hosted("pawloaf-bakery", "냥빵집", "냥빵을 돌려 주문을 맞추는 퍼즐. 주문 60개와 매일 바뀌는 퍼즐이 있습니다."),
      hosted("pawloaf-pop", "냥빵 놀이터", "톡톡, 받기, 쌓기 세 가지 미니게임."),
      hosted("dot-mart", "도트 편의점 키우기", "같은 상품을 합쳐 주문을 채우며 가게를 키우는 게임."),
    ],
  },
];

export const gameCount = gameGroups.reduce((sum, group) => sum + group.games.length, 0);
