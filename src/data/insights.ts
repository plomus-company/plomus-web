export type InsightSection =
  | { kind: "heading"; text: string }
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "table"; columns: string[]; rows: string[][] };

export type InsightReference = {
  label: string;
  href: string;
};

export type Insight = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  reviewedAt?: string;
  href: string;
  source: string;
  body: InsightSection[];
  references?: InsightReference[];
};

export const insights: Insight[] = [
  {
    slug: "digital-content",
    title: "디지털 콘텐츠 사업 1주차 실험 노트",
    summary:
      "운영 ledger 9건, KPI 9건으로 30일 실험을 어떻게 측정 가능한 형태로 잘게 쪼개는지 정리했습니다.",
    category: "운영",
    publishedAt: "2026-05",
    reviewedAt: "2026-05-18",
    href: "/insights/digital-content",
    source: "digital-content-business-playbook · 첫 30일 실행 계획",
    body: [
      {
        kind: "paragraph",
        text: "첫 30일은 매출 극대화가 아니라 어떤 콘텐츠와 어떤 훅이 실제 반응을 만드는지 빠르게 찾는 데 집중합니다. 그래서 한 주에 핵심 라인은 2~3개만 잡고, 무료 샘플과 유료 후보를 같은 주에 동시에 만들며, 모든 실험은 실험 ID를 먼저 발급해 ledger에 기록합니다.",
      },
      {
        kind: "heading",
        text: "주차별 목표와 산출물",
      },
      {
        kind: "table",
        columns: ["주차", "목표", "핵심 산출물"],
        rows: [
          [
            "1주차",
            "초기 라인 확정 · 샘플 제작 방식 통일 · 실험 기록 체계 시작",
            "상품 브리프 3개 · 샘플팩 3개 · 숏폼/포스트 4건 이상",
          ],
          [
            "2주차",
            "클릭·저장·다운로드 반응 비교 · 썸네일/CTA 첫 실험",
            "변형안 2~3건 · CTA 실험 2건 · 주간 리뷰 1회",
          ],
          [
            "3주차",
            "유료 전환 가능성 점검 · 업종/타깃 세분화",
            "업종 분화안 2건 · 입문형 유료 후보 1건 이상 · 승리/보류/폐기 판정",
          ],
          [
            "4주차",
            "반복 가능한 패턴 추출 · 다음 30일 계획 확정",
            "승리 패턴 요약 1건 · 다음 달 우선순위 백로그 · 입문팩 후보 리스트",
          ],
        ],
      },
      {
        kind: "heading",
        text: "주간 운영 루틴",
      },
      {
        kind: "list",
        items: [
          "월요일 — 백로그 점검과 이번 주 실험 우선순위 결정",
          "수요일 — 샘플과 미리보기 제작 완료, 채널 업로드 큐 준비",
          "금요일 — KPI 입력, 판정 (승리/보류/폐기), 다음 액션 한 줄 기록",
        ],
      },
      {
        kind: "heading",
        text: "성공 기준은 결과가 아닌 기록의 무결성",
      },
      {
        kind: "paragraph",
        text: "30일이 끝났을 때 'CTR이 몇 %였는가'보다 'ledger에서 실험 ID가 누락되지 않았는가'를 먼저 봅니다. ID가 끊기지 않으면 어떤 가설이 왜 죽었는지 다음 30일이 추적 가능하지만, ID가 비면 같은 실수를 반복합니다. 1인 운영에서 신뢰성을 만드는 가장 저렴한 장치가 이 규칙입니다.",
      },
      {
        kind: "paragraph",
        text: "이 절차는 플로머스가 운영하는 모든 콘텐츠·디지털 채널 라인에 동일하게 적용합니다. 콘텐츠 1주차 ledger 양식은 사내 표준이며, 베타 고객사 도입 시에도 같은 골격을 권장합니다.",
      },
    ],
  },
  {
    slug: "3d-printing",
    title: "3D 프린팅 출력처 활용 플레이북",
    summary:
      "메이크올·3D상상포털·GBSA·마포 3D-FAB·인천TP를 자산 단계별로 선택하는 의사결정 매트릭스.",
    category: "플레이북",
    publishedAt: "2026-04",
    reviewedAt: "2026-05-18",
    href: "/insights/3d-printing",
    source: "PLOMUS_3D_PRINTING_PLAYBOOK.md · 2026-04-26 갱신",
    body: [
      {
        kind: "paragraph",
        text: "대한민국에서 3D 프린터를 정부지원으로 활용하는 경로는 크게 네 가지입니다 — 현장 장비예약, 출력대행, 시제품 제작지원, 교육·안전교육. 가정 대여는 거의 없고, 메이커스페이스·3D프린팅센터·테크노파크·공공도서관 메이커실을 예약 사용하거나 파일을 제출하고 출력물을 받는 방식이 표준입니다.",
      },
      {
        kind: "heading",
        text: "6대 공식 루트",
      },
      {
        kind: "table",
        columns: ["루트", "핵심 검색지", "무엇을 얻나"],
        rows: [
          ["메이크올 / 메이커스페이스", "makeall.com", "전국 메이커스페이스, 3D 프린터·레이저커터 예약"],
          ["K-Startup / 창업진흥원", "k-startup.go.kr", "메이커스페이스, 제조창업, 시설·공간·보육 공고"],
          ["공공데이터포털", "data.go.kr", "메이커스페이스·장비·공간 원천 CSV (장비 918행)"],
          ["3D상상포털", "3dimagine.kr", "3D프린팅 지역센터, ICT 디바이스랩, GBSA, 메이커스페이스, 출력소"],
          ["지자체·테크노파크", "각 시·도", "시제품 제작비, 3D프린팅 공동활용, 출력대행"],
          ["도서관·청년공간", "지역 도서관", "무료/저가 교육, 3D 프린터 체험·간단 출력"],
        ],
      },
      {
        kind: "heading",
        text: "거점별 1차 후보",
      },
      {
        kind: "list",
        items: [
          "서울 · 마포 3D-FAB — 프론트원 6층, 기술지원 신청형. 3D 모델링·출력·후가공·제품화 통합. 무료 개방형 아님.",
          "경기 · GBSA 3D프린팅 통합센터 — 수원·광교·의정부 등 다거점. FDM/SLS/SLA/MJP/PolyJet 운영. SLA 정밀 출력 적합.",
          "인천 · 인천테크노파크 디자인지원센터 — Stratasys J55P 컬러, Markforged X7 연속섬유복합재 보유. 출력대행형 (직접 조작 불가).",
          "전국 · 제조전문형 메이커스페이스 — 2026년 중기부 도입, 13개 거점. 시제품 → 초도양산 검증까지 확장.",
        ],
      },
      {
        kind: "heading",
        text: "의사결정 매트릭스",
      },
      {
        kind: "table",
        columns: ["조건", "권장 루트"],
        rows: [
          ["7일 내 손에 잡혀야 하는 FDM 시제품", "메이크올 인근 메이커스페이스"],
          ["정밀 SLA, 12cm 스태츄급 출력", "GBSA 광교, 마포 3D-FAB"],
          ["풀컬러 시제품 (전시·발표용)", "인천TP J55P 또는 GBSA MJP 3600"],
          ["강도 PoC, 연속섬유복합재", "인천TP Markforged X7"],
          ["저비용 도색용 더미", "메이커스페이스 FDM + 자체 도색"],
        ],
      },
      {
        kind: "paragraph",
        text: "출력처는 'modelium 1차 SKU 3종 → SI PoC → IoT 디바이스 케이스 → 통신판매 샘플' 순서로 다단 적용합니다. 무료 출력을 끝까지 찾기보다 1주일 안에 만질 수 있는 형태가 나오는 곳을 선택하는 것이 SI 제안의 신뢰 형성에 더 결정적입니다.",
      },
    ],
    references: [
      { label: "메이크올 (전국 메이커스페이스 예약)", href: "https://www.makeall.com" },
      { label: "3D상상포털", href: "https://3dimagine.kr" },
      { label: "공공데이터포털 (장비/공간 원천 CSV)", href: "https://www.data.go.kr" },
      { label: "GBSA 3D프린팅 통합센터 (경기도경제과학진흥원)", href: "https://www.gbsa.or.kr" },
      { label: "인천테크노파크 디자인지원센터", href: "https://www.itp.or.kr" },
      { label: "K-Startup (메이커스페이스 공고)", href: "https://www.k-startup.go.kr" },
    ],
  },
  {
    slug: "si-3d-synergy",
    title: "SI 제안서에 3D 자산을 끼우는 10가지 시나리오",
    summary:
      "RFP → 자산 결정 → 발주 → 검수 → 제안서 통합 → 본 계약까지 6단계 흐름과 비용 회수 모델.",
    category: "플레이북",
    publishedAt: "2026-04",
    reviewedAt: "2026-05-18",
    href: "/insights/si-3d-synergy",
    source: "modelium-smartstore/docs/24_si_poc_3d_playbook.md",
    body: [
      {
        kind: "paragraph",
        text: "3D 자산은 SI 제안에서 '화면+텍스트'보다 신뢰를 빠르게 만듭니다. 의사결정자가 비기술 직군이거나 현장 시연이 포함된 RFP, 경쟁사 대비 즉시 차별화가 필요한 상황에서 만져지는 물건은 의사결정 속도를 끌어올립니다. 단, modelium 자체 IP는 SI/앱유통 제안에 직접 사용하지 않습니다 (브랜드 혼선).",
      },
      {
        kind: "heading",
        text: "사업 시나리오 × 자산 형태 매트릭스",
      },
      {
        kind: "table",
        columns: ["사업 시나리오", "3D 자산 형태", "우선 출력처", "산출 기간", "비용대"],
        rows: [
          ["키오스크/대시보드 PoC", "FDM 거치대 + 디지털 mockup", "메이크올 메이커스페이스", "3~7일", "5~15만"],
          ["IoT 센서/디바이스 PoC", "SLA 정밀 케이스 + 배터리 컴파트먼트", "GBSA 광교, 마포 3D-FAB", "5~10일", "10~25만"],
          ["앱 데모 거치대", "FDM 스마트폰/태블릿 거치대", "메이커스페이스", "2~4일", "2~5만"],
          ["전시·발표용 컬러 시제품", "MJP 또는 J55P 컬러 출력", "인천TP 디자인지원센터", "7~14일", "30~80만"],
          ["강도 PoC 부품", "Markforged X7 연속섬유복합재", "인천TP 디자인지원센터", "7~14일", "30~120만"],
          ["통신판매 상품 더미 (촬영용)", "FDM 도색 더미", "메이커스페이스 + 자체 도색", "3~7일", "3~8만"],
          ["AR Quick Look 상품 미리보기", "USDZ (Reality Composer / Blender)", "자체 제작", "1~3일", "자체 인건비"],
          ["제안서 첨부 3D 일러스트", "마켓 자산 구매 + 변형", "자체 + 마켓", "1~2일", "5~30만"],
          ["UI 3D 아이콘 팩", "자체 GLB", "자체", "2~5일", "자체 인건비"],
          ["게임/시뮬레이션 PoC 캐릭터", "FBX/GLB + 리그", "ArtStation/Cubebrush + 자체 변형", "5~10일", "10~50만"],
        ],
      },
      {
        kind: "heading",
        text: "6단계 운영 흐름",
      },
      {
        kind: "list",
        items: [
          "1. RFP 도착 — 도메인을 파악하고 3D 자산이 의사결정자에게 추가 신뢰를 줄지 판정 (비기술 결정자 / 현장 시연 / 즉시 차별화 / 임원 발표 중 하나라도 해당하면 적용).",
          "2. 자산 결정 — 만져지는 물건 필요 여부, 일정 7일 이내, 색상·강도 중요도, 고객사 IP 사용 여부로 인쇄/디지털과 출력 방식을 분기.",
          "3. 발주 — 메이크올로 후보 3곳 추출, 고비용·정밀은 GBSA/마포 3D-FAB. 디지털 자산은 RF 라이선스 사전 확인 후 구매.",
          "4. 자산 검수 — 인쇄물은 표준 검수, 디지털은 메시 매니폴드·텍스처 해상도·라이선스·폴리 카운트 점검. AR Quick Look은 iOS·Android 양쪽에서 실측·로딩 사전 검수.",
          "5. 제안서·시연 통합 — PDF에 정적 렌더 1장 + AR 진입 QR + 실제 시제품 사진 1장. 발표 30분 전 충전·패킹 표준화.",
          "6. 본 계약 후 — 사용 자산을 사내 라이브러리로 정리, 동일 도메인 후속 제안에 재사용 (Per-Project 라이선스라면 추가 구매).",
        ],
      },
      {
        kind: "paragraph",
        text: "이 흐름은 modelium 단독 사업이 아닌 플로머스 본업 시너지를 다룹니다. SI 제안의 신뢰 생성을 자산 단가가 아니라 발주 일정과 검수 무결성에서 끌어내는 것이 핵심입니다.",
      },
    ],
    references: [
      { label: "메이크올 (출력 발주 1차 후보 탐색)", href: "https://www.makeall.com" },
      { label: "GBSA (정밀 SLA/MJP 출력)", href: "https://www.gbsa.or.kr" },
      { label: "인천테크노파크 디자인지원센터 (J55P 컬러·Markforged X7)", href: "https://www.itp.or.kr" },
      { label: "Apple AR Quick Look (USDZ)", href: "https://developer.apple.com/augmented-reality/quick-look/" },
    ],
  },
];
