// 5종목 분석 데이터 (2026-05-07 기준)
const STOCKS = [
  {
    rank: 1,
    name: "하나금융지주",
    code: "086790",
    sector: "은행/금융지주",
    sectorKey: "bank",
    icon: "🏦",
    color: "#6ad7ff",
    price: 78000,
    target: 102000,
    upside: 30.8,
    dividend: 5.5,
    risk: "보통",
    riskLevel: 2,
    rating: 5,
    per: 5.2,
    pbr: 0.75,
    evEbitda: null,
    roe: 10.9,
    marketCap: "22.7조",
    oneLine: "KB금융 PBR 1배 돌파에 따른 캐치업 1순위",
    overview: "국내 4대 금융지주 중 하나. 하나은행을 중심으로 하나증권, 하나카드, 하나캐피탈 등 비은행 자회사 보유. 1Q26 1.21조 순이익, ROE 10.9%로 분기 최대 실적 경신.",
    points: [
      "KB금융이 2026.02.11 금융지주 최초 PBR 1배 돌파 → 다음 캐치업 후보 1순위",
      "1Q26 분기 최대 순이익 + 자사주 4,000억 소각 가시성 확보",
      "주주환원율 47%, 배당수익률 5.5% — 5종목 중 최고"
    ],
    valuation: {
      models: ["Justified PBR", "DDM(총환원)", "RIM"],
      base: 102000,
      bear: 92000,
      bull: 115000,
      confidence: "높음",
      note: "모델 간 ±8% 분산으로 수렴도 우수"
    },
    fundamental: {
      grade: "A-",
      strengths: ["ROE 9.2→10.9% 3년 연속 개선", "주주환원율 47%", "비은행 다각화 진행"],
      concerns: ["NIM 하락기 진입", "비은행 자회사 약세", "부동산 PF 잔존"]
    },
    risks: [
      { name: "부동산 PF 추가 부실", level: "중", category: "기업" },
      { name: "한은 인하 → NIM 압박", level: "중", category: "매크로" },
      { name: "2026 가계부채 관리방안 → 대출성장 둔화", level: "중", category: "산업" }
    ],
    weightLimit: "7%",
    catalysts: {
      short: "2Q26 실적 + 자사주 소각 발표",
      mid: "PBR 1배 도달 시 디스카운트 해소"
    },
    monitor: "NIM 추이, PF 충당금, 배당 가이던스",
    radar: { 밸류: 9, 펀더: 8, 성장: 6, 환원: 9, 안정: 7 }
  },
  {
    rank: 2,
    name: "기아",
    code: "000270",
    sector: "자동차",
    sectorKey: "auto",
    icon: "🚗",
    color: "#ff7e6a",
    price: 198000,
    target: 248000,
    upside: 25.3,
    dividend: 5.0,
    risk: "보통",
    riskLevel: 2,
    rating: 4,
    per: 4.1,
    pbr: 0.85,
    evEbitda: 2.8,
    roe: 17.5,
    marketCap: "78.5조",
    oneLine: "PER 4배대 역사적 바닥 + 순현금 25조",
    overview: "현대차그룹의 핵심 완성차 브랜드. 2025년 글로벌 판매 320만대, 영업이익률 11%대. 1Q26 매출 29.5조, 영업익 2.21조 — 미국 관세 7,550억 부담에도 매출은 사상 최대.",
    points: [
      "PER 4.1배는 글로벌 완성차 평균(7~9배) 대비 50% 디스카운트",
      "순현금 25조 보유 — 시가총액의 32% — 강력한 다운사이드 보호",
      "EV9·EV3·EV5 라인업으로 전기차 사이클 재가속, 2026 EV 보조금 20% 확대"
    ],
    valuation: {
      models: ["EV/EBITDA", "DCF", "PER"],
      base: 248000,
      bear: 215000,
      bull: 285000,
      confidence: "보통~높음",
      note: "DCF가 강한 우상향 지지, 보수적 가정에도 +15% 이상"
    },
    fundamental: {
      grade: "A-",
      strengths: ["순현금 25조", "ROE 17%대 고수익성", "글로벌 점유율 안정"],
      concerns: ["관세로 OPM 가이던스 11%→8.3% 하향", "EV 캐즘 영향", "북미 판매 의존도"]
    },
    risks: [
      { name: "트럼프 25% 자동차 관세 항구화/격상", level: "상", category: "매크로" },
      { name: "EV 캐즘 장기화", level: "중", category: "산업" },
      { name: "IRA 폐지 → 미국 EV 보조금 소멸", level: "중", category: "매크로" }
    ],
    weightLimit: "7%",
    catalysts: {
      short: "관세 협상 진전, 2Q26 실적",
      mid: "EV9 미국 출시, 인도 신공장 가동"
    },
    monitor: "북미 도매판매, 인센티브 추이, 환율",
    radar: { 밸류: 10, 펀더: 8, 성장: 6, 환원: 7, 안정: 7 }
  },
  {
    rank: 3,
    name: "삼성화재",
    code: "000810",
    sector: "손해보험",
    sectorKey: "insurance",
    icon: "🛡️",
    color: "#7afcb1",
    price: 498000,
    target: 600000,
    upside: 20.5,
    dividend: 4.4,
    risk: "낮음",
    riskLevel: 1,
    rating: 4,
    per: 8.5,
    pbr: 1.04,
    evEbitda: null,
    roe: 11.0,
    marketCap: "23.6조",
    oneLine: "광폭 모이트 + 가장 낮은 리스크 + 환원 가시성",
    overview: "국내 손해보험 1위. 2025년 순이익 2조 클럽 진입. K-ICS 비율 280%+로 자본 견조. 배당성향 50% 확대 약속, 자사주 소각 진행 중.",
    points: [
      "5종목 중 유일한 광폭 모이트 — 자본·CSM·시장점유율 모두 1위",
      "리스크 등급 '낮음' — 권고 비중 한도 가장 높음 (10%)",
      "배당성향 50% 가이던스 + 자사주 소각으로 환원 가시성"
    ],
    valuation: {
      models: ["PBR", "DDM(총환원)", "PER"],
      base: 600000,
      bear: 575000,
      bull: 635000,
      confidence: "높음",
      note: "모델 간 ±4% 분산 — 5종목 중 최고 수렴도"
    },
    fundamental: {
      grade: "A-",
      strengths: ["광폭 모이트 (시장점유율·자본·CSM 1위)", "K-ICS 280%+", "환원 가시성"],
      concerns: ["PBR 1.04배로 캐치업 여력 작음", "자동차보험 손해율 89%대", "금리 하락 시 운용수익 압박"]
    },
    risks: [
      { name: "자동차보험 손해율 86.4% (업계 최고)", level: "중", category: "기업" },
      { name: "IFRS17 가정 변경", level: "중", category: "산업" },
      { name: "자연재해/고액사고 빈도 증가", level: "하", category: "산업" }
    ],
    weightLimit: "10%",
    catalysts: {
      short: "1H26 환원 정책 구체화",
      mid: "자동차보험료 인상 승인 가능성"
    },
    monitor: "손해율, K-ICS, 배당 발표",
    radar: { 밸류: 7, 펀더: 9, 성장: 7, 환원: 9, 안정: 10 }
  },
  {
    rank: 4,
    name: "POSCO홀딩스",
    code: "005490",
    sector: "철강/소재",
    sectorKey: "steel",
    icon: "⚙️",
    color: "#ffd56a",
    price: 380000,
    target: 440000,
    upside: 15.8,
    dividend: 2.6,
    risk: "높음",
    riskLevel: 3,
    rating: 3,
    per: null,
    pbr: 0.55,
    evEbitda: 5.2,
    roe: 2.8,
    marketCap: "32.1조",
    oneLine: "PBR 0.55 자산가치 절반 + 리튬 첫 흑자",
    overview: "포스코그룹 지주사. 철강(POSCO) + 이차전지소재(POSCO퓨처엠) + 리튬·니켈(POSCO필바라리튬) + 인프라. 1Q26 영업이익 +24% 어닝서프라이즈, 리튬 사업부 첫 흑자.",
    points: [
      "PBR 0.55배 — 5종목 중 자산 대비 가장 저렴",
      "1Q26 OP +24% 어닝서프라이즈 + 리튬 첫 흑자 전환",
      "철강·이차전지·인프라 다각화 — 단일 사이클 의존도 완화"
    ],
    valuation: {
      models: ["SOTP", "PBR", "DCF"],
      base: 440000,
      bear: 360000,
      bull: 540000,
      confidence: "보통",
      note: "사이클·리튬가격·SOTP 디스카운트 가정 민감 — 모델 분산 ±20%"
    },
    fundamental: {
      grade: "B+",
      strengths: ["다각화 포트폴리오", "리튬 사업 흑자 전환", "PBR 0.55 절대 저평가"],
      concerns: ["ROE 1~3%대 절대 낮음", "철강+리튬 이중 변동성", "중국 공급과잉"]
    },
    risks: [
      { name: "중국 철강 공급과잉 지속", level: "상", category: "산업" },
      { name: "리튬 가격 변동성 → 손상차손 가능", level: "상", category: "산업" },
      { name: "지주사 NAV 디스카운트 영구화", level: "중", category: "기업" }
    ],
    weightLimit: "5%",
    catalysts: {
      short: "리튬 가격 회복, 2Q 실적",
      mid: "이차전지 소재 수요 회복, AI 인프라 철강 수요"
    },
    monitor: "중국 철강 가격, 탄산리튬 가격, NAV 추이",
    radar: { 밸류: 10, 펀더: 6, 성장: 7, 환원: 5, 안정: 5 }
  },
  {
    rank: 5,
    name: "삼성물산",
    code: "028260",
    sector: "지주/건설",
    sectorKey: "holding",
    icon: "🏛️",
    color: "#c9a8ff",
    price: 301000,
    target: 322000,
    upside: 7.0,
    dividend: 2.5,
    risk: "보통",
    riskLevel: 2,
    rating: 3,
    per: 11.2,
    pbr: 0.78,
    evEbitda: null,
    roe: 5.8,
    marketCap: "53.8조",
    oneLine: "삼성그룹 지배구조 핵심 + 자사주 3조 소각",
    overview: "삼성그룹 사실상 지주사. 건설·상사·패션·리조트·바이오. 삼성바이오로직스 지분 25조원 보유. 자사주 3조원 소각 완료, 차기 환원 정책 발표 임박.",
    points: [
      "삼성그룹 지배구조 핵심 — 광폭 모이트 (대체 불가)",
      "삼성바이오로직스 지분 25조원 + 자사주 3조 소각 완료",
      "NAV 디스카운트 35% → 25%로 축소 시 +21% 잠재 (정부 세제 개편 시)"
    ],
    valuation: {
      models: ["NAV (35% 디스카운트)", "PBR"],
      base: 322000,
      bear: 285000,
      bull: 365000,
      confidence: "보통",
      note: "시장이 이미 NAV 35% 디스카운트 가까이 평가, 추가 축소가 핵심 변수"
    },
    fundamental: {
      grade: "A",
      strengths: ["삼성그룹 핵심 지배구조", "삼성바이오 지분 25조", "자사주 환원 진행"],
      concerns: ["ROE 5.8% 낮음", "지주사 디스카운트 영구화 가능성", "건설업 둔화"]
    },
    risks: [
      { name: "지주사 NAV 디스카운트 영구화 (50%+ 시나리오)", level: "상", category: "기업" },
      { name: "이재용 회장 대법원 판결, 합병무효 소송", level: "중", category: "기업" },
      { name: "건설 PF, 해외 건설 둔화", level: "중", category: "산업" }
    ],
    weightLimit: "7%",
    catalysts: {
      short: "차기 주주환원 정책 발표",
      mid: "정부 지주사 세제 개편, 그룹 지배구조 단순화"
    },
    monitor: "NAV, 자사주 정책, 삼성바이오 주가",
    radar: { 밸류: 8, 펀더: 9, 성장: 5, 환원: 7, 안정: 8 }
  }
];

// 포트폴리오 비중 (3가지 스타일)
const PORTFOLIOS = {
  income: [
    { code: "000810", weight: 30 },
    { code: "086790", weight: 25 },
    { code: "000270", weight: 20 },
    { code: "028260", weight: 15 },
    { code: "005490", weight: 10 }
  ],
  balanced: [
    { code: "086790", weight: 25 },
    { code: "000270", weight: 25 },
    { code: "000810", weight: 25 },
    { code: "028260", weight: 15 },
    { code: "005490", weight: 10 }
  ],
  momentum: [
    { code: "086790", weight: 30 },
    { code: "000270", weight: 30 },
    { code: "000810", weight: 20 },
    { code: "005490", weight: 12 },
    { code: "028260", weight: 8 }
  ]
};
