// Canonical source: ../../../plomus-kstartup/frontend/mocks/commerceAdminScenarios.json
// 본 파일은 Next 컴포넌트가 사용하는 presentation-curated 샘플입니다. 동등 정합 매핑은
// `plomus-kstartup/frontend/web-demo-bridge.md` 참조.
//
// 동기화 규칙:
//   - 두 파일 모두 "고객 후보 3건"을 유지(식품 D2C / 생활용품 / 지역 농산물 segment).
//   - 핵심 어휘(`상점·상품·주문·고객·문의·공지`)는 두 파일에서 동일.
//   - 신규 후보 추가는 JSON 먼저 → TS는 narrative-tuned로 작성.
//
// validator는 (1) canonical 헤더, (2) 두 파일 모두 3건 유지, (3) segment 다양성을 검사.

export type CommerceBrandCase = {
  id: string
  label: string
  segment: string
  salesModel: string
  setup: string[]
  dashboard: {
    orders: string
    sales: string
    pending: string
  }
  products: Array<{
    name: string
    status: string
    price: string
  }>
  orders: Array<{
    orderNo: string
    status: string
    note: string
  }>
  customers: Array<{
    name: string
    issue: string
    note: string
  }>
  campaignLogs: string[]
  exclusions: string[]
  pilotNote: string
}

export const commerceFlow = [
  {
    title: 'S1. 상점 세팅',
    summary: '브랜드 정보와 운영 정책을 먼저 입력합니다.',
  },
  {
    title: 'S2. 상품 관리',
    summary: '상품 등록, 상태 변경, 재고 메모를 한 화면에서 처리합니다.',
  },
  {
    title: 'S3. 주문 관리',
    summary: '주문 상태와 고객 요청 메모를 관리자 중심으로 관리합니다.',
  },
  {
    title: 'S4. 관리자 대시보드',
    summary: '일일 주문, 매출, 미처리 건수를 요약해 운영 판단에 씁니다.',
  },
  {
    title: 'S5. 고객/문의',
    summary: '고객 기본 정보와 문의 이력을 한 화면에서 관리합니다.',
  },
  {
    title: 'S6. 공지/프로모션 이력',
    summary: '브랜드 공지와 프로모션 발송 이력을 누적해 보관합니다.',
  },
] as const

export const commerceBrandCases: CommerceBrandCase[] = [
  {
    id: 'brand-food',
    label: '식품 D2C 브랜드',
    segment: '정기 재구매형 식품',
    salesModel: '자사몰 + 재구매 고객 관리',
    setup: ['브랜드 소개 입력', '배송/환불 정책 등록', '대표 상품 3개 등록'],
    dashboard: {
      orders: '오늘 주문 14건',
      sales: '예상 매출 84만 원',
      pending: '미처리 주문 2건',
    },
    products: [
      { name: '정기배송 샐러드 세트', status: '판매 중', price: '39,000원' },
      { name: '단백질 스낵팩', status: '재고 확인', price: '18,000원' },
      { name: '주간 식단 플랜', status: '판매 중', price: '54,000원' },
    ],
    orders: [
      { orderNo: 'FOOD-301', status: '결제 완료', note: '새벽배송 요청' },
      { orderNo: 'FOOD-302', status: '출고 준비', note: '정기배송 첫 회차' },
      { orderNo: 'FOOD-303', status: '확인 필요', note: '주소 변경 문의' },
    ],
    customers: [
      { name: '김OO', issue: '정기배송 변경', note: '다음 회차 수량 조정 요청' },
      { name: '박OO', issue: '배송 문의', note: '송장 안내 필요' },
    ],
    campaignLogs: ['4월 재구매 쿠폰 발송', '신상품 런칭 공지 예약'],
    exclusions: ['복수 브랜드 관리', 'ERP 연동', '고급 추천 엔진'],
    pilotNote: '정기 재구매 고객의 운영 흐름이 반복되므로 단일 상점 템플릿 적합성이 높습니다.',
  },
  {
    id: 'brand-home',
    label: '생활용품 브랜드',
    segment: '중저가 생활용품',
    salesModel: '자사몰 + 프로모션 중심 운영',
    setup: ['브랜드 로고/배너 등록', '기본 카테고리 생성', '프로모션 정책 입력'],
    dashboard: {
      orders: '오늘 주문 21건',
      sales: '예상 매출 126만 원',
      pending: '미처리 문의 3건',
    },
    products: [
      { name: '주방 수납 키트', status: '판매 중', price: '29,000원' },
      { name: '세탁 정리함', status: '판매 중', price: '21,000원' },
      { name: '욕실 정리 트레이', status: '노출 대기', price: '16,000원' },
    ],
    orders: [
      { orderNo: 'HOME-511', status: '출고 완료', note: '리뷰 요청 예정' },
      { orderNo: 'HOME-512', status: '상품 변경 요청', note: '색상 교환 문의' },
      { orderNo: 'HOME-513', status: '결제 확인', note: '무통장 입금 확인 필요' },
    ],
    customers: [
      { name: '이OO', issue: '교환 문의', note: '택배 회수 정책 안내' },
      { name: '정OO', issue: '옵션 문의', note: '재입고 일정 답변 필요' },
    ],
    campaignLogs: ['정리수납 기획전 배너 등록', '주말 쿠폰 발송 이력 저장'],
    exclusions: ['멀티벤더', '복잡한 정산 대사', '마켓플레이스 구조'],
    pilotNote: '프로모션 로그와 주문 상태를 같이 보는 관리자 흐름이 핵심입니다.',
  },
  {
    id: 'brand-local',
    label: '지역 기반 브랜드',
    segment: '오프라인 연계 재구매형',
    salesModel: '지역 고객 반복 주문 + 공지 중심 운영',
    setup: ['지역 배송권역 설정', '오프라인 픽업 문구 입력', '기본 공지 템플릿 생성'],
    dashboard: {
      orders: '오늘 주문 9건',
      sales: '예상 매출 48만 원',
      pending: '미공지 일정 1건',
    },
    products: [
      { name: '로컬 베이커리 세트', status: '판매 중', price: '24,000원' },
      { name: '주말 픽업 박스', status: '예약 판매', price: '31,000원' },
    ],
    orders: [
      { orderNo: 'LOCAL-111', status: '픽업 준비', note: '토요일 오전 수령' },
      { orderNo: 'LOCAL-112', status: '배송 예정', note: '지역 배송 코스 반영' },
    ],
    customers: [
      { name: '최OO', issue: '픽업 시간 변경', note: '공지와 개별 메시지 동시 필요' },
      { name: '임OO', issue: '정기주문 문의', note: '후속 구독형 검토 가능' },
    ],
    campaignLogs: ['주말 수령 공지 발송', '지역 행사 연계 프로모션 초안'],
    exclusions: ['복수 지점 ERP', '고급 멤버십', '실시간 추천'],
    pilotNote: '공지와 주문 운영을 함께 보는 관리자 템플릿 적합성이 높습니다.',
  },
] as const
