// Canonical source: ../../../modoo-startup/frontend/mocks/operationsBoardScenarios.json
// 이 파일은 Next 컴포넌트(`ModooMvpDemo`)가 직접 import 할 수 있는 형태로
// modoo-startup 패키지의 mock dataset을 1:1 매핑한 thin adapter 입니다.
//
// 동기화 규칙 (`modoo-startup/frontend/web-demo-bridge.md` 참조):
//   - merchant id, label, category: JSON.merchants[*].id / name / category
//   - channels: JSON.merchants[*].channels[*].name
//   - status enum: JSON 상태값(pending/shipped/issue 등) 그대로 한글 매핑 노출
//   - orderTasks/inquiryTasks/settlementTasks: JSON ops 카드 그대로 평탄화
//   - todaySummary, pending: dashboard 집계(buildMerchantSummary) 결과를 그대로 인용
//
// JSON 변경 시 본 파일도 같이 갱신해야 합니다. validator는 핵심 라벨/orderRef를 검사합니다.

export type ModooMerchantCase = {
  id: string
  label: string
  category: string
  channels: string[]
  repeatChecks: string
  todaySummary: {
    orders: number
    inquiries: number
    settlements: number
    pending: number
  }
  beforeAfter: {
    before: string
    after: string
    effect: string
  }
  orderTasks: Array<{
    channel: string
    orderRef: string
    status: string
    note: string
  }>
  inquiryTasks: Array<{
    channel: string
    type: string
    status: string
    note: string
  }>
  settlementTasks: Array<{
    channel: string
    status: string
    note: string
  }>
  productIssues: string[]
  closeout: string
  pilotNote: string
}

export const modooWorkflow = [
  {
    title: '1. 운영 홈 진입',
    summary: '주문, 문의, 정산, 상품 이슈를 오늘 기준으로 한 화면에 모읍니다.',
  },
  {
    title: '2. 주문 확인',
    summary: '채널별 주문 상태와 메모를 우선순위대로 정리합니다.',
  },
  {
    title: '3. 문의 처리',
    summary: '응답 지연 위험이 있는 문의를 먼저 분류합니다.',
  },
  {
    title: '4. 정산 체크',
    summary: '미완료 항목을 남겨 누락 가능성을 줄입니다.',
  },
  {
    title: '5. 마감 기록',
    summary: '하루 처리량과 남은 이슈를 before/after 비교용 로그로 저장합니다.',
  },
] as const

// status enum (JSON) → 화면 표기 라벨. 카드의 "상태:" 표기에 사용.
const ORDER_STATUS_LABEL: Record<string, string> = {
  pending: '확인 대기',
  shipped: '발송 완료',
  issue: '이슈',
  cancelled: '취소',
  completed: '완료',
}

const INQUIRY_STATUS_LABEL: Record<string, string> = {
  waiting: '응답 대기',
  answered: '응답 완료',
  escalated: '전달',
  closed: '종료',
}

const SETTLEMENT_STATUS_LABEL: Record<string, string> = {
  pending: '미완료',
  completed: '완료',
  issue: '이슈',
}

export const modooMerchantCases: ModooMerchantCase[] = [
  {
    // JSON.merchants[0]
    id: 'merchant-001',
    label: '갈무리살림 (생활용품)',
    category: '소규모 생활용품 브랜드',
    channels: ['네이버 스마트스토어', '쿠팡'],
    repeatChecks: '담당자 1명이 하루 종일 탭 전환으로 상태 확인',
    todaySummary: {
      orders: 3,
      inquiries: 2,
      settlements: 2,
      pending: 4,
    },
    beforeAfter: {
      before: '스마트스토어, 쿠팡, 메신저를 동시에 열어 주문/문의/정산 체크',
      after: '운영 홈에서 카드 4종(orders/inquiries/settlements/product_issues)으로 정리',
      effect: '쿠팡 정산 미점검과 주문 이슈 누락을 줄이는 것이 목표',
    },
    orderTasks: [
      {
        channel: '네이버 스마트스토어',
        orderRef: 'SS-2026042601',
        status: ORDER_STATUS_LABEL.pending,
        note: '오전 마감 전 송장 확인',
      },
      {
        channel: '쿠팡',
        orderRef: 'CP-2026042614',
        status: ORDER_STATUS_LABEL.shipped,
        note: '',
      },
      {
        channel: '네이버 스마트스토어',
        orderRef: 'SS-2026042602',
        status: ORDER_STATUS_LABEL.issue,
        note: '주소 오기재 확인 필요',
      },
    ],
    inquiryTasks: [
      {
        channel: '네이버 스마트스토어',
        type: '배송 문의',
        status: INQUIRY_STATUS_LABEL.waiting,
        note: '오전 9시 접수, 답변 템플릿 사용',
      },
      {
        channel: '쿠팡',
        type: '교환 요청',
        status: INQUIRY_STATUS_LABEL.answered,
        note: '재고 확인 후 발송 예정',
      },
    ],
    settlementTasks: [
      {
        channel: '네이버 스마트스토어',
        status: SETTLEMENT_STATUS_LABEL.completed,
        note: '2026-04-25 점검 완료',
      },
      {
        channel: '쿠팡',
        status: SETTLEMENT_STATUS_LABEL.pending,
        note: '정산 명세 확인 필요',
      },
    ],
    productIssues: ['패브릭 정리함 30L — 재고 부족 (다음 입고 5/2 예정)'],
    closeout: '오늘 미완료 4건이 운영 홈 상단에 다시 노출됩니다.',
    pilotNote: '5영업일 운영 로그(`PILOT_DAILY_LOG_TEMPLATE.md`) 기준 1차 확인 후 CSV 업로드 단계로 확장합니다.',
  },
  {
    // JSON.merchants[1]
    id: 'merchant-002',
    label: '맛담반찬 (식품 D2C)',
    category: '정기구매 식품 브랜드',
    channels: ['네이버 스마트스토어', '인스타그램 DM'],
    repeatChecks: '대표가 직접 DM·스마트스토어를 하루 6회 이상 반복 확인',
    todaySummary: {
      orders: 2,
      inquiries: 1,
      settlements: 1,
      pending: 3,
    },
    beforeAfter: {
      before: '스마트스토어 주문/DM 결제 확인을 4개 화면에서 수기 확인',
      after: '운영 홈 1개 화면에서 채널별 주문/문의/정산 카드 우선순위 정렬',
      effect: 'DM 결제 확인과 신메뉴 안내 누락을 줄이는 것이 목표',
    },
    orderTasks: [
      {
        channel: '네이버 스마트스토어',
        orderRef: 'SS-2026042611',
        status: ORDER_STATUS_LABEL.pending,
        note: '당일 배송 마감',
      },
      {
        channel: '인스타그램 DM',
        orderRef: 'IG-2026042603',
        status: ORDER_STATUS_LABEL.pending,
        note: 'DM 결제 확인 후 발송',
      },
    ],
    inquiryTasks: [
      {
        channel: '인스타그램 DM',
        type: '메뉴 문의',
        status: INQUIRY_STATUS_LABEL.waiting,
        note: '신메뉴 출시 안내',
      },
    ],
    settlementTasks: [
      {
        channel: '네이버 스마트스토어',
        status: SETTLEMENT_STATUS_LABEL.completed,
        note: '2026-04-25 점검 완료',
      },
    ],
    productIssues: [],
    closeout: '담당자가 마감 시 처리 건수와 남은 이슈를 일일 로그로 남깁니다.',
    pilotNote: '운영 누락 건수 감소가 보이면 실제 팀 리허설 5영업일로 확장합니다.',
  },
  {
    // JSON.merchants[2]
    id: 'merchant-003',
    label: '솔티드코튼 (패션·뷰티)',
    category: '디자이너 SPA 브랜드',
    channels: ['자사몰 (카페24)', '29CM', '카카오톡 채널'],
    repeatChecks: '대표 + 운영자 2명이 채널별 사이즈 교환·재고 확인',
    todaySummary: { orders: 2, inquiries: 2, settlements: 2, pending: 4 },
    beforeAfter: {
      before: '카페24 어드민·29CM 셀러 백오피스·카카오톡을 동시에 열어 사이즈 교환·재고 확인',
      after: '통합 보드 카드 4종으로 사이즈 문의·재고 부족·부분 발송을 한 화면에서 처리',
      effect: '29CM 부분 발송과 카카오 사이즈 문의 누락을 줄이는 것이 목표',
    },
    orderTasks: [
      { channel: '자사몰 (카페24)', orderRef: 'CF-2026042621', status: ORDER_STATUS_LABEL.pending, note: '사이즈 교환 동봉 요청' },
      { channel: '29CM', orderRef: '29-2026042607', status: ORDER_STATUS_LABEL.issue, note: '재고 부족 — 부분 발송 필요' },
    ],
    inquiryTasks: [
      { channel: '카카오톡 채널', type: '사이즈 문의', status: INQUIRY_STATUS_LABEL.waiting, note: '사이즈 차트 안내' },
      { channel: '29CM', type: '교환 요청', status: INQUIRY_STATUS_LABEL.answered, note: '재고 보유, 익일 발송' },
    ],
    settlementTasks: [
      { channel: '자사몰 (카페24)', status: SETTLEMENT_STATUS_LABEL.pending, note: 'PG사 정산일 확인 필요' },
      { channel: '29CM', status: SETTLEMENT_STATUS_LABEL.completed, note: '2026-04-25 점검 완료' },
    ],
    productIssues: ['오버사이즈 셔츠 M — 재고 부족 (재입고 4/30 예정)'],
    closeout: '카카오 응답 지연·29CM 부분 발송이 마감 카드에서 자동 노출됩니다.',
    pilotNote: '3채널 운영 패션 브랜드 — KPI 응답 지연 축 검증 1순위.',
  },
  {
    // JSON.merchants[3]
    id: 'merchant-004',
    label: '다람쥐공방 (핸드메이드)',
    category: '주문 제작 1인 작가 브랜드',
    channels: ['아이디어스', '인스타그램 DM'],
    repeatChecks: '대표 1명이 주문 제작 시안·DM 응대를 동시에 처리',
    todaySummary: { orders: 1, inquiries: 1, settlements: 1, pending: 2 },
    beforeAfter: {
      before: '아이디어스·인스타그램 DM·결제 확인을 휴대폰 3개 앱으로 반복 확인',
      after: '통합 보드 1개 화면에서 주문 제작·시안·결제 우선순위 정렬',
      effect: 'DM 시안 응답 누락을 줄이고 주문 제작 일정 관리를 단순화',
    },
    orderTasks: [
      { channel: '아이디어스', orderRef: 'ID-2026042618', status: ORDER_STATUS_LABEL.pending, note: '주문 제작 — 3일 소요 안내' },
    ],
    inquiryTasks: [
      { channel: '인스타그램 DM', type: '맞춤 제작', status: INQUIRY_STATUS_LABEL.waiting, note: '각인 디자인 시안 요청' },
    ],
    settlementTasks: [
      { channel: '아이디어스', status: SETTLEMENT_STATUS_LABEL.completed, note: '2026-04-25 점검 완료' },
    ],
    productIssues: [],
    closeout: '시안 발송 후 마감 — 일평균 운영 시간 55분 / 1인 운영 적합.',
    pilotNote: '1인 운영자 페르소나 — 운영 시간 단축률 50% 이상 검증 시나리오.',
  },
  {
    // JSON.merchants[4]
    id: 'merchant-005',
    label: '거제수산 (지역 브랜드)',
    category: '지역 수산물 D2C',
    channels: ['자사몰 (카페24)', '쿠팡', '네이버 스마트스토어', '카카오톡 채널'],
    repeatChecks: '4채널 동시 운영 — 신선도·정산·CS 모두 시간대 민감',
    todaySummary: { orders: 3, inquiries: 2, settlements: 2, pending: 5 },
    beforeAfter: {
      before: '카페24·쿠팡·네이버·카카오 4개 어드민을 새벽부터 마감까지 반복 점검',
      after: '통합 보드 1개 화면에서 4채널 주문·문의·정산 통합 + 에스컬레이션 카드 강조',
      effect: '쿠팡 정산 차감·어획 부족 에스컬레이션·새벽 배송 누락 동시 감소',
    },
    orderTasks: [
      { channel: '쿠팡', orderRef: 'CP-2026042688', status: ORDER_STATUS_LABEL.pending, note: '냉동 새벽 배송' },
      { channel: '네이버 스마트스토어', orderRef: 'SS-2026042691', status: ORDER_STATUS_LABEL.pending, note: '선물세트 포장 요청' },
      { channel: '자사몰 (카페24)', orderRef: 'CF-2026042672', status: ORDER_STATUS_LABEL.issue, note: '수령자 변경 요청' },
    ],
    inquiryTasks: [
      { channel: '카카오톡 채널', type: '원산지 문의', status: INQUIRY_STATUS_LABEL.waiting, note: '원산지 표시 안내' },
      { channel: '네이버 스마트스토어', type: '배송 지연', status: INQUIRY_STATUS_LABEL.escalated, note: '어획량 부족 — 대표 응답 필요' },
    ],
    settlementTasks: [
      { channel: '쿠팡', status: SETTLEMENT_STATUS_LABEL.issue, note: '쿠팡 차감 사유 미확인' },
      { channel: '네이버 스마트스토어', status: SETTLEMENT_STATUS_LABEL.completed, note: '2026-04-25 점검 완료' },
    ],
    productIssues: ['활어 모듬세트 1kg — 어획 부족 (기상 악화 — 4/28 재개)'],
    closeout: '4채널 운영자 페르소나 — 운영 시간 180분/일 → 통합 보드로 단축 시나리오.',
    pilotNote: '4채널 운영 — KPI 누락축 검증 + 에스컬레이션 카드 효과 검증.',
  },
] as const
