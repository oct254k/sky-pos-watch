// 인천공항시설관리공단 POS 시스템 - 더미 데이터 및 타입 정의

// ========== 타입 정의 ==========

export type POSType = 'TYPE-A' | 'TYPE-B' | 'TYPE-C'
export type StoreStatus = '입점' | '운영' | '폐점'
export type ContractType = '고정비' | '매출비'
export type JudgmentStatus = '정상' | '의심' | '검토중'
export type AnomalyType = '매출급등' | '매출급락' | '신고불일치' | 'POS미수신'
export type ReconciliationStatus = '완료' | '오차' | '미수신'

export interface Store {
  id: string
  name: string
  businessType: string
  location: string
  contractType: ContractType
  contractRate?: number // 매출비인 경우 요율
  fixedFee?: number // 고정비인 경우 금액
  contractStart: string
  contractEnd: string
  minimumGuarantee: number
  posType: POSType
  status: StoreStatus
  businessNumber: string
  owner: string
  lastPosReceived: string
  posAlarmDays: number
}

export interface SalesReport {
  id: string
  storeId: string
  storeName: string
  date: string
  reportedAmount: number
  vanPgAmount: number
  posAmount: number | null
  difference: number
  differenceRate: number
  judgment: JudgmentStatus
  judgmentReason?: string
}

export interface Anomaly {
  id: string
  storeId: string
  storeName: string
  type: AnomalyType
  detectedAt: string
  difference: number
  differenceRate: number
  status: JudgmentStatus
  memo?: string
}

export interface Reconciliation {
  storeId: string
  storeName: string
  posType: POSType
  date: string
  vanPgAmount: number
  posAmount: number | null
  difference: number | null
  status: ReconciliationStatus
  reason?: string
}

export interface ExternalData {
  date: string
  passengers: number
  passengerChange: number
  weather: string
  cancelledFlights: number
  flights: number
  events: string[]
}

export interface ThresholdSettings {
  surgeThreshold: number
  dropThreshold: number
  discrepancyTolerance: number
  consecutiveAnomalyCount: number
  posAlarmDaysA: number
  posAlarmDaysB: number
  posAlarmDaysC: number
}

// ========== 더미 데이터 ==========

export const stores: Store[] = [
  {
    id: 'S001',
    name: '스카이커피',
    businessType: '카페',
    location: 'T1-2F, A구역',
    contractType: '매출비',
    contractRate: 15,
    contractStart: '2024-01-01',
    contractEnd: '2026-12-31',
    minimumGuarantee: 5000000,
    posType: 'TYPE-A',
    status: '운영',
    businessNumber: '123-45-67890',
    owner: '홍길동',
    lastPosReceived: '2026-03-27',
    posAlarmDays: 2,
  },
  {
    id: 'S002',
    name: '공항서점',
    businessType: '서적',
    location: 'T1-3F, B구역',
    contractType: '고정비',
    fixedFee: 3000000,
    contractStart: '2023-06-01',
    contractEnd: '2026-05-31',
    minimumGuarantee: 0,
    posType: 'TYPE-B',
    status: '운영',
    businessNumber: '234-56-78901',
    owner: '김철수',
    lastPosReceived: '2026-03-27',
    posAlarmDays: 3,
  },
  {
    id: 'S003',
    name: '에어마트',
    businessType: '편의점',
    location: 'T2-1F, C구역',
    contractType: '매출비',
    contractRate: 12,
    contractStart: '2024-03-01',
    contractEnd: '2027-02-28',
    minimumGuarantee: 8000000,
    posType: 'TYPE-A',
    status: '운영',
    businessNumber: '345-67-89012',
    owner: '박영희',
    lastPosReceived: '2026-03-27',
    posAlarmDays: 2,
  },
  {
    id: 'S004',
    name: '클라우드식당',
    businessType: '음식점',
    location: 'T1-4F, D구역',
    contractType: '매출비',
    contractRate: 18,
    contractStart: '2025-01-01',
    contractEnd: '2027-12-31',
    minimumGuarantee: 10000000,
    posType: 'TYPE-C',
    status: '운영',
    businessNumber: '456-78-90123',
    owner: '이민수',
    lastPosReceived: '2026-02-28',
    posAlarmDays: 5,
  },
  {
    id: 'S005',
    name: '제트슈즈',
    businessType: '잡화',
    location: 'T2-2F, E구역',
    contractType: '고정비',
    fixedFee: 2500000,
    contractStart: '2022-07-01',
    contractEnd: '2025-06-30',
    minimumGuarantee: 0,
    posType: 'TYPE-B',
    status: '폐점',
    businessNumber: '567-89-01234',
    owner: '최지훈',
    lastPosReceived: '2025-06-30',
    posAlarmDays: 3,
  },
  {
    id: 'S006',
    name: '플라이트라운지',
    businessType: '카페',
    location: 'T1-3F, F구역',
    contractType: '매출비',
    contractRate: 16,
    contractStart: '2024-06-01',
    contractEnd: '2027-05-31',
    minimumGuarantee: 6000000,
    posType: 'TYPE-A',
    status: '운영',
    businessNumber: '678-90-12345',
    owner: '정수연',
    lastPosReceived: '2026-03-25',
    posAlarmDays: 2,
  },
  {
    id: 'S007',
    name: '스카이패션',
    businessType: '의류',
    location: 'T2-3F, G구역',
    contractType: '매출비',
    contractRate: 20,
    contractStart: '2025-02-01',
    contractEnd: '2028-01-31',
    minimumGuarantee: 15000000,
    posType: 'TYPE-B',
    status: '운영',
    businessNumber: '789-01-23456',
    owner: '강현우',
    lastPosReceived: '2026-03-26',
    posAlarmDays: 3,
  },
  {
    id: 'S008',
    name: '에어포트델리',
    businessType: '음식점',
    location: 'T1-1F, H구역',
    contractType: '매출비',
    contractRate: 17,
    contractStart: '2024-09-01',
    contractEnd: '2027-08-31',
    minimumGuarantee: 7000000,
    posType: 'TYPE-A',
    status: '운영',
    businessNumber: '890-12-34567',
    owner: '윤서준',
    lastPosReceived: '2026-03-27',
    posAlarmDays: 2,
  },
]

export const salesReports: SalesReport[] = [
  // 스카이커피 (정상: POS ≈ 매출신고, VAN/PG ≈ 매출신고의 75%)
  { id: 'SR001', storeId: 'S001', storeName: '스카이커피', date: '2026-03-27', reportedAmount: 1200000, vanPgAmount: 906000, posAmount: 1176000, difference: 294000, differenceRate: 24.5, judgment: '정상' },
  { id: 'SR002', storeId: 'S001', storeName: '스카이커피', date: '2026-03-26', reportedAmount: 1150000, vanPgAmount: 862000, posAmount: 1127000, difference: 288000, differenceRate: 25.0, judgment: '정상' },
  { id: 'SR003', storeId: 'S001', storeName: '스카이커피', date: '2026-03-25', reportedAmount: 850000, vanPgAmount: 1300000, posAmount: 1295000, difference: -450000, differenceRate: -34.6, judgment: '의심', judgmentReason: 'VAN/PG 금액이 매출신고 대비 152.9%로 과다 — 매출 과소 신고 의심' },
  { id: 'SR004', storeId: 'S001', storeName: '스카이커피', date: '2026-03-24', reportedAmount: 1100000, vanPgAmount: 821000, posAmount: 1078000, difference: 279000, differenceRate: 25.4, judgment: '정상' },

  // 에어마트 (정상: POS ≈ 매출신고, VAN/PG ≈ 매출신고의 75%)
  { id: 'SR005', storeId: 'S003', storeName: '에어마트', date: '2026-03-27', reportedAmount: 3500000, vanPgAmount: 2635000, posAmount: 3430000, difference: 865000, differenceRate: 24.7, judgment: '정상' },
  { id: 'SR006', storeId: 'S003', storeName: '에어마트', date: '2026-03-26', reportedAmount: 3200000, vanPgAmount: 2384000, posAmount: 3136000, difference: 816000, differenceRate: 25.5, judgment: '정상' },

  // 클라우드식당 (의심: VAN/PG가 매출신고보다 훨씬 큼 — 매출 과소 신고)
  { id: 'SR007', storeId: 'S004', storeName: '클라우드식당', date: '2026-03-27', reportedAmount: 800000, vanPgAmount: 1125000, posAmount: null, difference: -325000, differenceRate: -40.6, judgment: '의심', judgmentReason: 'VAN/PG(카드 75%)만으로도 매출신고를 초과. 심각한 과소 신고 의심.' },
  { id: 'SR008', storeId: 'S004', storeName: '클라우드식당', date: '2026-03-26', reportedAmount: 900000, vanPgAmount: 1065000, posAmount: null, difference: -165000, differenceRate: -18.3, judgment: '의심' },
  { id: 'SR009', storeId: 'S004', storeName: '클라우드식당', date: '2026-03-25', reportedAmount: 1100000, vanPgAmount: 825000, posAmount: null, difference: 275000, differenceRate: 25.0, judgment: '정상' },
  { id: 'SR010', storeId: 'S004', storeName: '클라우드식당', date: '2026-03-24', reportedAmount: 1050000, vanPgAmount: 791000, posAmount: null, difference: 259000, differenceRate: 24.7, judgment: '정상' },
  { id: 'SR011', storeId: 'S004', storeName: '클라우드식당', date: '2026-03-23', reportedAmount: 950000, vanPgAmount: 1050000, posAmount: null, difference: -100000, differenceRate: -10.5, judgment: '검토중' },

  // 공항서점 (정상: POS ≈ 매출신고, VAN/PG ≈ 매출신고의 75%)
  { id: 'SR012', storeId: 'S002', storeName: '공항서점', date: '2026-03-27', reportedAmount: 2100000, vanPgAmount: 1575000, posAmount: 2058000, difference: 525000, differenceRate: 25.0, judgment: '정상' },
  { id: 'SR013', storeId: 'S002', storeName: '공항서점', date: '2026-03-26', reportedAmount: 1950000, vanPgAmount: 1470000, posAmount: 1911000, difference: 480000, differenceRate: 24.6, judgment: '정상' },

  // 플라이트라운지 (검토중: VAN/PG가 매출신고보다 큼)
  { id: 'SR014', storeId: 'S006', storeName: '플라이트라운지', date: '2026-03-27', reportedAmount: 1000000, vanPgAmount: 1350000, posAmount: null, difference: -350000, differenceRate: -35.0, judgment: '검토중' },

  // 스카이패션 (검토중: 매출신고가 VAN/PG 대비 비정상적으로 높음 — 매출 부풀리기 의심)
  { id: 'SR015', storeId: 'S007', storeName: '스카이패션', date: '2026-03-27', reportedAmount: 2500000, vanPgAmount: 1200000, posAmount: 1580000, difference: 1300000, differenceRate: 52.0, judgment: '검토중' },

  // 에어포트델리 (정상: POS ≈ 매출신고, VAN/PG ≈ 매출신고의 75%)
  { id: 'SR016', storeId: 'S008', storeName: '에어포트델리', date: '2026-03-27', reportedAmount: 1800000, vanPgAmount: 1348000, posAmount: 1764000, difference: 452000, differenceRate: 25.1, judgment: '정상' },
]

export const anomalies: Anomaly[] = [
  { id: 'A001', storeId: 'S004', storeName: '클라우드식당', type: '신고불일치', detectedAt: '2026-03-27 09:15', difference: -325000, differenceRate: -40.6, status: '의심' },
  { id: 'A002', storeId: 'S006', storeName: '플라이트라운지', type: '매출급락', detectedAt: '2026-03-27 09:15', difference: -350000, differenceRate: -35.0, status: '검토중' },
  { id: 'A003', storeId: 'S001', storeName: '스카이커피', type: '매출급락', detectedAt: '2026-03-27 09:00', difference: -450000, differenceRate: -34.6, status: '의심' },
  { id: 'A004', storeId: 'S007', storeName: '스카이패션', type: '매출급등', detectedAt: '2026-03-26 09:20', difference: 1300000, differenceRate: 52.0, status: '검토중' },
  { id: 'A005', storeId: 'S004', storeName: '클라우드식당', type: '신고불일치', detectedAt: '2026-03-26 09:20', difference: -165000, differenceRate: -18.3, status: '의심' },
  { id: 'A006', storeId: 'S006', storeName: '플라이트라운지', type: 'POS미수신', detectedAt: '2026-03-25 09:18', difference: 0, differenceRate: 0, status: '정상', memo: '시스템 점검으로 인한 일시적 미수신' },
  { id: 'A007', storeId: 'S004', storeName: '클라우드식당', type: '신고불일치', detectedAt: '2026-03-23 09:10', difference: -100000, differenceRate: -10.5, status: '검토중' },
]

export const reconciliations: Reconciliation[] = [
  // 2026-03-27
  { storeId: 'S001', storeName: '스카이커피', posType: 'TYPE-A', date: '2026-03-27', vanPgAmount: 906000, posAmount: 1176000, difference: 270000, status: '완료' },
  { storeId: 'S002', storeName: '공항서점', posType: 'TYPE-B', date: '2026-03-27', vanPgAmount: 1575000, posAmount: 2058000, difference: 483000, status: '완료' },
  { storeId: 'S003', storeName: '에어마트', posType: 'TYPE-A', date: '2026-03-27', vanPgAmount: 2635000, posAmount: 3430000, difference: 795000, status: '완료' },
  { storeId: 'S004', storeName: '클라우드식당', posType: 'TYPE-C', date: '2026-03-27', vanPgAmount: 1125000, posAmount: null, difference: null, status: '미수신' },
  { storeId: 'S006', storeName: '플라이트라운지', posType: 'TYPE-A', date: '2026-03-27', vanPgAmount: 1350000, posAmount: null, difference: null, status: '미수신' },
  { storeId: 'S007', storeName: '스카이패션', posType: 'TYPE-B', date: '2026-03-27', vanPgAmount: 1200000, posAmount: 1580000, difference: 380000, status: '완료' },
  { storeId: 'S008', storeName: '에어포트델리', posType: 'TYPE-A', date: '2026-03-27', vanPgAmount: 1348000, posAmount: 1764000, difference: 416000, status: '완료' },
  // 2026-03-26
  { storeId: 'S001', storeName: '스카이커피', posType: 'TYPE-A', date: '2026-03-26', vanPgAmount: 862000, posAmount: 1127000, difference: 265000, status: '완료' },
  { storeId: 'S002', storeName: '공항서점', posType: 'TYPE-B', date: '2026-03-26', vanPgAmount: 1470000, posAmount: 1911000, difference: 441000, status: '완료' },
  { storeId: 'S003', storeName: '에어마트', posType: 'TYPE-A', date: '2026-03-26', vanPgAmount: 2384000, posAmount: 3136000, difference: 752000, status: '완료' },
  { storeId: 'S004', storeName: '클라우드식당', posType: 'TYPE-C', date: '2026-03-26', vanPgAmount: 1065000, posAmount: null, difference: null, status: '미수신' },
  { storeId: 'S006', storeName: '플라이트라운지', posType: 'TYPE-A', date: '2026-03-26', vanPgAmount: 1280000, posAmount: null, difference: null, status: '미수신' },
  { storeId: 'S007', storeName: '스카이패션', posType: 'TYPE-B', date: '2026-03-26', vanPgAmount: 1150000, posAmount: 1520000, difference: 370000, status: '오차', reason: '할인 프로모션 적용 차이' },
  { storeId: 'S008', storeName: '에어포트델리', posType: 'TYPE-A', date: '2026-03-26', vanPgAmount: 1310000, posAmount: 1720000, difference: 410000, status: '완료' },
  // 2026-03-25
  { storeId: 'S001', storeName: '스카이커피', posType: 'TYPE-A', date: '2026-03-25', vanPgAmount: 975000, posAmount: 1295000, difference: 320000, status: '오차', reason: '부분결제(현금+카드) 정산 차이' },
  { storeId: 'S002', storeName: '공항서점', posType: 'TYPE-B', date: '2026-03-25', vanPgAmount: 1520000, posAmount: 1980000, difference: 460000, status: '완료' },
  { storeId: 'S003', storeName: '에어마트', posType: 'TYPE-A', date: '2026-03-25', vanPgAmount: 2510000, posAmount: 3280000, difference: 770000, status: '완료' },
  { storeId: 'S006', storeName: '플라이트라운지', posType: 'TYPE-A', date: '2026-03-25', vanPgAmount: 1200000, posAmount: null, difference: null, status: '미수신' },
  { storeId: 'S007', storeName: '스카이패션', posType: 'TYPE-B', date: '2026-03-25', vanPgAmount: 1180000, posAmount: 1550000, difference: 370000, status: '완료' },
  { storeId: 'S008', storeName: '에어포트델리', posType: 'TYPE-A', date: '2026-03-25', vanPgAmount: 1290000, posAmount: 1695000, difference: 405000, status: '완료' },
  // 2026-03-24
  { storeId: 'S001', storeName: '스카이커피', posType: 'TYPE-A', date: '2026-03-24', vanPgAmount: 821000, posAmount: 1078000, difference: 257000, status: '완료' },
  { storeId: 'S002', storeName: '공항서점', posType: 'TYPE-B', date: '2026-03-24', vanPgAmount: 1490000, posAmount: 1945000, difference: 455000, status: '완료' },
  { storeId: 'S003', storeName: '에어마트', posType: 'TYPE-A', date: '2026-03-24', vanPgAmount: 2450000, posAmount: 3200000, difference: 750000, status: '오차', reason: '달러 결제 환율 차이' },
  { storeId: 'S007', storeName: '스카이패션', posType: 'TYPE-B', date: '2026-03-24', vanPgAmount: 1100000, posAmount: 1480000, difference: 380000, status: '완료' },
  { storeId: 'S008', storeName: '에어포트델리', posType: 'TYPE-A', date: '2026-03-24', vanPgAmount: 1260000, posAmount: 1650000, difference: 390000, status: '완료' },
  // 2026-03-23
  { storeId: 'S001', storeName: '스카이커피', posType: 'TYPE-A', date: '2026-03-23', vanPgAmount: 790000, posAmount: 1040000, difference: 250000, status: '완료' },
  { storeId: 'S002', storeName: '공항서점', posType: 'TYPE-B', date: '2026-03-23', vanPgAmount: 1430000, posAmount: 1870000, difference: 440000, status: '완료' },
  { storeId: 'S003', storeName: '에어마트', posType: 'TYPE-A', date: '2026-03-23', vanPgAmount: 2380000, posAmount: 3100000, difference: 720000, status: '완료' },
  { storeId: 'S004', storeName: '클라우드식당', posType: 'TYPE-C', date: '2026-03-23', vanPgAmount: 1050000, posAmount: null, difference: null, status: '미수신' },
  { storeId: 'S007', storeName: '스카이패션', posType: 'TYPE-B', date: '2026-03-23', vanPgAmount: 1080000, posAmount: 1420000, difference: 340000, status: '오차', reason: '면세 결제 POS 미반영' },
  { storeId: 'S008', storeName: '에어포트델리', posType: 'TYPE-A', date: '2026-03-23', vanPgAmount: 1240000, posAmount: 1620000, difference: 380000, status: '완료' },
]

export const externalData: ExternalData[] = [
  { date: '2026-03-27', passengers: 12340, passengerChange: 8, weather: '맑음', cancelledFlights: 0, flights: 245, events: [] },
  { date: '2026-03-26', passengers: 11420, passengerChange: 5, weather: '맑음', cancelledFlights: 0, flights: 240, events: [] },
  { date: '2026-03-25', passengers: 10850, passengerChange: -3, weather: '흐림', cancelledFlights: 2, flights: 238, events: [] },
  { date: '2026-03-24', passengers: 11200, passengerChange: 2, weather: '맑음', cancelledFlights: 0, flights: 242, events: [] },
  { date: '2026-03-23', passengers: 10980, passengerChange: -1, weather: '비', cancelledFlights: 5, flights: 235, events: [] },
  { date: '2026-03-14', passengers: 6500, passengerChange: -42, weather: '태풍', cancelledFlights: 38, flights: 200, events: ['태풍 경보'] },
  { date: '2026-03-13', passengers: 11200, passengerChange: 0, weather: '흐림', cancelledFlights: 3, flights: 240, events: [] },
]

export const defaultThresholds: ThresholdSettings = {
  surgeThreshold: 30,
  dropThreshold: 30,
  discrepancyTolerance: 5,
  consecutiveAnomalyCount: 3,
  posAlarmDaysA: 2,
  posAlarmDaysB: 3,
  posAlarmDaysC: 5,
}

// ========== 헬퍼 함수 ==========

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ko-KR').format(amount)
}

export function formatDifference(amount: number): string {
  const prefix = amount > 0 ? '+' : ''
  return `${prefix}${formatCurrency(amount)}`
}

export function formatRate(rate: number): string {
  const prefix = rate > 0 ? '+' : ''
  return `${prefix}${rate.toFixed(1)}%`
}

export function getJudgmentColor(judgment: JudgmentStatus): string {
  switch (judgment) {
    case '정상':
      return 'text-emerald-600'
    case '의심':
      return 'text-red-600'
    case '검토중':
      return 'text-amber-600'
    default:
      return 'text-muted-foreground'
  }
}

export function getJudgmentBgColor(judgment: JudgmentStatus): string {
  switch (judgment) {
    case '정상':
      return 'bg-emerald-100 text-emerald-700'
    case '의심':
      return 'bg-red-100 text-red-700'
    case '검토중':
      return 'bg-amber-100 text-amber-700'
    default:
      return 'bg-muted text-muted-foreground'
  }
}

export function getDifferenceColor(difference: number): string {
  return difference >= 0 ? 'text-blue-600' : 'text-red-600'
}

export function getStatusColor(status: StoreStatus): string {
  switch (status) {
    case '운영':
      return 'bg-emerald-100 text-emerald-700'
    case '폐점':
      return 'bg-muted text-muted-foreground'
    case '입점':
      return 'bg-blue-100 text-blue-700'
    default:
      return 'bg-muted text-muted-foreground'
  }
}

export function getPosTypeLabel(posType: POSType): string {
  switch (posType) {
    case 'TYPE-A': return 'TYPE-A (자동전송)'
    case 'TYPE-B': return 'TYPE-B (일수동)'
    case 'TYPE-C': return 'TYPE-C (월일괄)'
  }
}

export function getReconciliationStatusColor(status: ReconciliationStatus): string {
  switch (status) {
    case '완료':
      return 'text-emerald-600'
    case '오차':
      return 'text-amber-600'
    case '미수신':
      return 'text-muted-foreground'
    default:
      return 'text-muted-foreground'
  }
}

// 차트용 데이터 생성 (VAN/PG, POS는 매출신고의 약 75% — 카드결제 비율)
export function generateChartData(storeId?: string, days: number = 30) {
  const data = []
  const baseDate = new Date('2026-03-27')

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(baseDate)
    date.setDate(date.getDate() - i)
    const dateStr = date.toISOString().split('T')[0]

    const baseAmount = storeId === 'S004' ? 1200000 : 1500000
    const variance = Math.random() * 400000 - 200000
    const reportedAmount = Math.round(baseAmount + variance)

    // VAN/PG는 매출신고의 약 75% (카드결제분, 소폭 변동)
    const cardRatio = 0.73 + Math.random() * 0.04 // 73~77%
    let vanPgAmount = Math.round(reportedAmount * cardRatio)

    // 특정 날짜에 이상치: 매출 과소 신고 → VAN/PG가 매출신고를 초과
    if ((i === 2 || i === 1) && storeId === 'S004') {
      vanPgAmount = Math.round(reportedAmount * 1.4) // VAN/PG > 매출신고 (과소 신고)
    }

    data.push({
      date: dateStr,
      displayDate: `${date.getMonth() + 1}/${date.getDate()}`,
      reportedAmount,
      vanPgAmount,
      posAmount: storeId === 'S004' ? null : Math.round(reportedAmount * (0.96 + Math.random() * 0.04)),
    })
  }

  return data
}

// 대시보드 요약 데이터
export function getDashboardSummary() {
  const suspiciousCount = anomalies.filter(a => a.status === '의심').length
  const reviewCount = anomalies.filter(a => a.status === '검토중').length
  const unreconciledCount = reconciliations.filter(r => r.status === '오차' || r.status === '미수신').length
  const posNotReceivedCount = stores.filter(s => {
    const daysSince = Math.floor((new Date('2026-03-27').getTime() - new Date(s.lastPosReceived).getTime()) / (1000 * 60 * 60 * 24))
    return daysSince >= s.posAlarmDays && s.status === '운영'
  }).length
  
  return {
    suspiciousCount,
    reviewCount,
    unreconciledCount,
    posNotReceivedCount,
    suspiciousChange: 1,
    reviewChange: -2,
    unreconciledChange: 0,
    posNotReceivedChange: 1,
  }
}
