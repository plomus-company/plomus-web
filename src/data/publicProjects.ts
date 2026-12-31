// Public visitor destinations only. Keep review builds and internal tools out.
export const projectGroups = {
  trails: "한국의 길",
  walks: "지역 한 바퀴",
  games: "3D 게임",
} as const;

export type ProjectGroup = keyof typeof projectGroups;
const entries: [ProjectGroup, string, string, string][] = [
  ["trails", "plomus-korea-trails-45", "한국의 길", "전국 596개 길의 풍경을 사진으로 둘러보세요."],
  ["walks", "plomus-gangwon-walks", "강원 한 바퀴", "설악의 바위 능선에서 경포의 달빛까지"],
  ["walks", "plomus-gyeonggi-walks", "경기 한 바퀴", "물안개 핀 강가에서 달빛 어린 성문까지"],
  ["walks", "plomus-gyeongnam-walks", "경남 한 바퀴", "남해의 바닷바람에서 남강의 달빛까지"],
  ["walks", "plomus-gyeongbuk-walks", "경북 한 바퀴", "호미곶의 아침 해와 신라의 별빛"],
  ["walks", "plomus-gwangju-walks", "광주 한 바퀴", "무등산 돌기둥에서 옥상 정원까지"],
  ["walks", "plomus-daegu-walks", "대구 한 바퀴", "산사의 아침부터 시장의 불빛까지"],
  ["walks", "plomus-daejeon-walks", "대전 한 바퀴", "들꽃 사이로 걷다가 갑천에 비친 별빛까지"],
  ["walks", "plomus-busan-walks", "부산 한 바퀴", "자갈치의 아침부터 광안리의 밤까지"],
  ["walks", "plomus-seoul-walks", "서울 한 바퀴", "서울의 명소를 1인칭 시점으로 걸어 보세요."],
  ["walks", "plomus-sejong-walks", "세종 한 바퀴", "붓꽃에서 이응다리까지, 세종의 하루"],
  ["walks", "plomus-ulsan-walks", "울산 한 바퀴", "등대에 뜬 해와 대숲에 내린 별"],
  ["walks", "plomus-incheon-walks", "인천 한 바퀴", "물길과 붉은 등불을 따라 걷는 항구 도시"],
  ["walks", "plomus-jeonnam-walks", "전남 한 바퀴", "보성의 찻잎부터 여수의 불빛까지"],
  ["walks", "plomus-jeonbuk-walks", "전북 한 바퀴", "단풍 비친 연못에서 한옥 골목까지"],
  ["walks", "plomus-jeju-walks", "제주 한 바퀴", "일출봉의 첫 햇살부터 우도의 등불까지"],
  ["walks", "plomus-chungnam-walks", "충남 한 바퀴", "백제의 돌탑과 서해의 붉은 노을"],
  ["walks", "plomus-chungbuk-walks", "충북 한 바퀴", "세 봉우리에서 호숫가 별장까지"],
  ["games", "plomus-mountain-wanderer", "산길의 여행자", "산길 탐험과 산행 기록"],
  ["games", "plomus-frontier-settlers", "변경의 개척자", "해안 마을 개척과 자원 경영"],
  ["games", "plomus-mistwood-chronicles", "안개숲의 기록", "안개숲 탐험과 전투"],
  ["games", "plomus-three-seas", "삼해의 군주", "세 세력의 전략과 공성전을 지휘하는 게임"],
  ["games", "plomus-dawn-post", "새벽 우편선", "세 항로에 도전하는 3D 비행 게임"],
];

export const publicProjects = entries.map(([group, slug, name, summary]) => ({
  group, slug, name, summary,
  url: `https://${slug}.just-chord-2350.chatgpt.site/`,
}));
