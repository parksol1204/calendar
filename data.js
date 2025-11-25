// 샘플 경제 일정 데이터
const economicEvents = [
    // ===== 이전 주 (11/17 - 11/23) =====
    {
        id: 101,
        date: '2025-11-17',
        time: '08:00',
        title: '무역수지 발표',
        country: '한국',
        importance: 'medium',
        summary: '11월 상반기 무역수지로 수출입 동향과 경상수지 흐름을 파악할 수 있습니다.',
        impact: {
            market: 60,
            realEstate: 40,
            stock: 65
        },
        result: {
            announced: true,
            value: '48억 달러 흑자',
            previous: '42억 달러 흑자',
            analysis: '수출 증가로 무역수지 흑자폭 확대'
        },
        articles: [
            { title: '11월 무역수지 흑자 지속...수출 회복세', url: '#' },
            { title: '반도체 수출 증가로 무역수지 개선', url: '#' }
        ]
    },
    {
        id: 102,
        date: '2025-11-18',
        time: '22:00',
        title: '미국 소매판매 발표',
        country: '미국',
        importance: 'high',
        summary: '미국 소비 동향을 보여주는 핵심 지표로 경기 흐름을 가늠할 수 있습니다.',
        impact: {
            market: 80,
            realEstate: 50,
            stock: 85
        },
        result: {
            announced: true,
            value: '전월 대비 0.7% 증가',
            previous: '0.4% 증가',
            analysis: '예상치 상회하며 소비 회복세 확인'
        },
        articles: [
            { title: '미국 소매판매 증가 전망...소비 회복세', url: '#' },
            { title: '블랙프라이데이 앞두고 소비심리 개선', url: '#' }
        ]
    },
    {
        id: 103,
        date: '2025-11-19',
        time: '09:00',
        title: '실업률 발표',
        country: '한국',
        importance: 'medium',
        summary: '10월 실업률 발표로 고용시장 상황을 확인할 수 있습니다.',
        impact: {
            market: 55,
            realEstate: 60,
            stock: 50
        },
        result: {
            announced: true,
            value: '2.3%',
            previous: '2.5%',
            analysis: '고용시장 개선세 지속'
        },
        articles: [
            { title: '실업률 2.5% 예상...고용시장 안정세', url: '#' }
        ]
    },
    {
        id: 104,
        date: '2025-11-19',
        time: '15:00',
        title: '포스코홀딩스 실적 발표',
        country: '한국',
        importance: 'low',
        summary: '철강 업황과 2차전지 소재 사업 성과를 확인할 수 있는 포스코그룹의 실적 발표입니다.',
        impact: {
            market: 40,
            realEstate: 25,
            stock: 60
        },
        result: {
            announced: true,
            value: '영업이익 8,200억원',
            previous: '7,500억원',
            analysis: '철강 수요 회복으로 실적 개선'
        },
        articles: [
            { title: '포스코, 철강 수요 회복으로 실적 개선', url: '#' },
            { title: '포스코퓨처엠 2차전지 소재 수주 증가', url: '#' }
        ]
    },
    {
        id: 105,
        date: '2025-11-20',
        time: '23:00',
        title: '아마존(Amazon) 실적 발표',
        country: '미국',
        importance: 'high',
        summary: '이커머스와 클라우드 사업 성장으로 호실적이 예상되는 아마존의 분기 실적입니다.',
        impact: {
            market: 70,
            realEstate: 35,
            stock: 90
        },
        result: {
            announced: true,
            value: 'EPS $1.43 (예상 $1.35)',
            previous: 'EPS $0.94',
            analysis: 'AWS 성장과 광고 매출 증가로 시장 예상 상회'
        },
        articles: [
            { title: '아마존 실적 발표...AWS 성장세 지속', url: '#' },
            { title: '아마존 프라임데이 효과로 매출 증가', url: '#' },
            { title: '아마존 주가, 실적 기대감에 상승세', url: '#' }
        ]
    },
    {
        id: 106,
        date: '2025-11-20',
        time: '14:00',
        title: 'KB금융 실적 발표',
        country: '한국',
        importance: 'low',
        summary: '국내 대표 금융지주의 실적으로 금융업 전반의 수익성을 확인할 수 있습니다.',
        impact: {
            market: 45,
            realEstate: 50,
            stock: 65
        },
        result: {
            announced: true,
            value: '순이익 1.8조원',
            previous: '1.6조원',
            analysis: '이자이익 증가로 실적 개선'
        },
        articles: [
            { title: 'KB금융, 이자이익 증가로 실적 개선', url: '#' },
            { title: '금융주 실적 호조...배당 기대감 상승', url: '#' }
        ]
    },
    {
        id: 107,
        date: '2025-11-21',
        time: '10:00',
        title: '주택가격동향 발표',
        country: '한국',
        importance: 'medium',
        summary: '전국 주택 매매 및 전세가격 동향으로 부동산 시장 흐름을 파악할 수 있습니다.',
        impact: {
            market: 50,
            realEstate: 90,
            stock: 45
        },
        result: {
            announced: true,
            value: '서울 아파트 0.15% 상승',
            previous: '0.12% 상승',
            analysis: '강남권 중심 상승세 지속'
        },
        articles: [
            { title: '서울 아파트값 상승세 지속...강남 중심', url: '#' },
            { title: '전세가율 상승으로 갭투자 증가', url: '#' }
        ]
    },
    {
        id: 108,
        date: '2025-11-21',
        time: '22:30',
        title: '구글(Google) 실적 발표',
        country: '미국',
        importance: 'high',
        summary: '광고 시장 회복과 클라우드 성장으로 양호한 실적이 예상되는 구글의 분기 실적입니다.',
        impact: {
            market: 65,
            realEstate: 30,
            stock: 85
        },
        result: {
            announced: true,
            value: 'EPS $1.89 (예상 $1.84)',
            previous: 'EPS $1.55',
            analysis: '광고 매출 회복과 클라우드 성장으로 호실적'
        },
        articles: [
            { title: '구글 실적 발표...광고 매출 회복세', url: '#' },
            { title: '구글 클라우드 성장 가속화', url: '#' }
        ]
    },
    {
        id: 109,
        date: '2025-11-22',
        time: '08:30',
        title: '수출입물가지수 발표',
        country: '한국',
        importance: 'low',
        summary: '수출입 가격 변동으로 환율과 원자재 가격 영향을 확인할 수 있습니다.',
        impact: {
            market: 45,
            realEstate: 35,
            stock: 50
        },
        result: {
            announced: true,
            value: '수입물가 전월 대비 -0.8%',
            previous: '-0.5%',
            analysis: '원자재 가격 하락으로 수입물가 안정'
        },
        articles: [
            { title: '수입물가 하락세...원자재 가격 안정', url: '#' }
        ]
    },
    {
        id: 110,
        date: '2025-11-22',
        time: '16:00',
        title: '기아 실적 발표',
        country: '한국',
        importance: 'medium',
        summary: '현대차그룹 계열사 기아의 실적으로 자동차 업계 전반의 흐름을 파악할 수 있습니다.',
        impact: {
            market: 45,
            realEstate: 25,
            stock: 70
        },
        result: {
            announced: true,
            value: '영업이익 3.2조원',
            previous: '2.9조원',
            analysis: '해외 판매 호조로 실적 개선'
        },
        articles: [
            { title: '기아, 해외 판매 호조로 실적 개선', url: '#' },
            { title: '기아 EV6 판매 증가세 지속', url: '#' }
        ]
    },
    {
        id: 111,
        date: '2025-11-23',
        time: '09:00',
        title: '소비자심리지수 발표',
        country: '한국',
        importance: 'medium',
        summary: '소비자들의 경기 인식과 소비 의향을 나타내는 심리 지표입니다.',
        impact: {
            market: 50,
            realEstate: 55,
            stock: 55
        },
        result: {
            announced: true,
            value: 'CSI 103.5',
            previous: '100.7',
            analysis: '물가 안정으로 소비심리 개선'
        },
        articles: [
            { title: '소비자심리 개선...내수 회복 기대', url: '#' },
            { title: '물가 안정에 소비심리 상승세', url: '#' }
        ]
    },

    // ===== 현재 주 (11/24 - 11/30) =====
    {
        id: 1,
        date: '2025-11-24',
        time: '10:00',
        title: '한국은행 금리 결정',
        country: '한국',
        importance: 'high',
        summary: '한국은행이 기준금리를 결정하는 날로, 금리 인상/인하/동결 여부가 시장에 큰 영향을 미칩니다.',
        impact: {
            market: 90,
            realEstate: 85,
            stock: 80
        },
        result: {
            announced: true,
            value: '기준금리 3.25% 동결',
            previous: '3.25%',
            analysis: '물가 안정세 지속으로 금리 동결 결정'
        },
        articles: [
            { title: '한은 금리 동결 전망 우세...물가 안정세 지속', url: '#' },
            { title: '기준금리 결정 앞두고 시장 긴장감 고조', url: '#' },
            { title: '금리 인하 시기 놓고 전문가 의견 엇갈려', url: '#' }
        ]
    },
    {
        id: 2,
        date: '2025-11-25',
        time: '08:00',
        title: '소비자물가지수(CPI) 발표',
        country: '한국',
        importance: 'high',
        summary: '물가 상승률을 나타내는 지표로, 인플레이션 압력과 향후 금리 정책 방향을 가늠할 수 있습니다.',
        impact: {
            market: 75,
            realEstate: 70,
            stock: 65
        },
        result: {
            announced: true,
            value: '전년 대비 2.3% 상승',
            previous: '2.5% 상승',
            analysis: '물가 상승률 둔화로 안정세 지속'
        },
        articles: [
            { title: '11월 소비자물가 2%대 중반 예상...안정세 지속', url: '#' },
            { title: 'CPI 발표 앞두고 채권시장 관망세', url: '#' }
        ]
    },
    {
        id: 3,
        date: '2025-11-26',
        time: '04:00',
        title: '미국 FOMC 회의록 공개',
        country: '미국',
        importance: 'high',
        summary: '미국 연방준비제도의 통화정책 회의록으로, 향후 금리 정책 방향에 대한 힌트를 제공합니다.',
        impact: {
            market: 85,
            realEstate: 60,
            stock: 90
        },
        articles: [
            { title: 'FOMC 회의록 공개...금리 인하 속도 조절 시사', url: '#' },
            { title: '연준 위원들 "인플레이션 둔화 확인 필요"', url: '#' },
            { title: '미국 금리 정책 변화에 국내 증시 촉각', url: '#' }
        ]
    },
    {
        id: 4,
        date: '2025-11-27',
        time: '09:00',
        title: '3분기 GDP 성장률 발표',
        country: '한국',
        importance: 'high',
        summary: '국내총생산 성장률로 경제 전반의 건강도를 보여주는 핵심 지표입니다.',
        impact: {
            market: 80,
            realEstate: 75,
            stock: 85
        },
        articles: [
            { title: '3분기 GDP 성장률 0.6% 예상...내수 회복 관건', url: '#' },
            { title: '경제성장률 둔화에 정부 대책 마련 시급', url: '#' }
        ]
    },
    {
        id: 5,
        date: '2025-11-27',
        time: '15:00',
        title: '삼성전자 실적 발표',
        country: '한국',
        importance: 'medium',
        summary: '국내 대표 기업의 분기 실적으로 반도체 업황과 국내 증시 방향을 가늠할 수 있습니다.',
        impact: {
            market: 60,
            realEstate: 30,
            stock: 85
        },
        articles: [
            { title: '삼성전자 실적 발표 주목...반도체 업황 회복 기대', url: '#' },
            { title: 'HBM 수요 증가로 메모리 부문 실적 개선 전망', url: '#' },
            { title: '삼성전자 주가, 실적 발표 앞두고 상승세', url: '#' }
        ]
    },
    {
        id: 6,
        date: '2025-11-28',
        time: '23:30',
        title: '미국 PCE 물가지수',
        country: '미국',
        importance: 'high',
        summary: '연준이 가장 중요하게 보는 인플레이션 지표로, 향후 금리 정책에 직접적인 영향을 미칩니다.',
        impact: {
            market: 85,
            realEstate: 55,
            stock: 80
        },
        articles: [
            { title: 'PCE 물가지수 주목...연준 금리 정책 방향 가늠', url: '#' },
            { title: '미국 인플레이션 둔화 지속될까', url: '#' }
        ]
    },
    {
        id: 7,
        date: '2025-11-28',
        time: '10:30',
        title: '산업생산지수 발표',
        country: '한국',
        importance: 'medium',
        summary: '제조업 생산 활동을 나타내는 지표로 경기 흐름을 파악할 수 있습니다.',
        impact: {
            market: 55,
            realEstate: 45,
            stock: 60
        },
        articles: [
            { title: '산업생산 회복세 지속...제조업 경기 개선 기대', url: '#' }
        ]
    },
    {
        id: 8,
        date: '2025-11-29',
        time: '22:30',
        title: '미국 고용지표 발표',
        country: '미국',
        importance: 'high',
        summary: '비농업 고용자수와 실업률로 미국 경제의 건강도를 보여주는 핵심 지표입니다.',
        impact: {
            market: 90,
            realEstate: 65,
            stock: 95
        },
        articles: [
            { title: '미국 고용지표 발표 임박...시장 변동성 확대 전망', url: '#' },
            { title: '비농업 고용자수 20만명 증가 예상', url: '#' },
            { title: '고용시장 강세 지속되면 금리 인하 지연 가능성', url: '#' }
        ]
    },
    {
        id: 9,
        date: '2025-11-24',
        time: '16:00',
        title: 'SK하이닉스 실적 발표',
        country: '한국',
        importance: 'medium',
        summary: 'HBM 수요 증가로 메모리 반도체 업황 회복세가 기대되는 가운데 실적 발표가 주목받고 있습니다.',
        impact: {
            market: 55,
            realEstate: 25,
            stock: 80
        },
        result: {
            announced: true,
            value: '영업이익 7.3조원',
            previous: '3.7조원',
            analysis: 'HBM 수요 급증으로 사상 최대 실적 달성'
        },
        articles: [
            { title: 'SK하이닉스, HBM 호황에 사상 최대 실적 전망', url: '#' },
            { title: 'AI 반도체 수요 급증...SK하이닉스 수혜 기대', url: '#' }
        ]
    },
    {
        id: 10,
        date: '2025-11-25',
        time: '23:00',
        title: '엔비디아(NVIDIA) 실적 발표',
        country: '미국',
        importance: 'high',
        summary: 'AI 반도체 선두주자 엔비디아의 실적 발표로 글로벌 기술주 향방을 가늠할 수 있습니다.',
        impact: {
            market: 70,
            realEstate: 30,
            stock: 95
        },
        result: {
            announced: true,
            value: 'EPS $0.81 (예상 $0.75)',
            previous: 'EPS $0.40',
            analysis: 'AI 칩 수요 폭발로 시장 예상 크게 상회'
        },
        articles: [
            { title: '엔비디아 실적 발표 D-1...AI 수요 지속 여부 관건', url: '#' },
            { title: '엔비디아 주가, 실적 기대감에 사상 최고치 경신', url: '#' },
            { title: '글로벌 기술주 엔비디아 실적에 촉각', url: '#' }
        ]
    },
    {
        id: 11,
        date: '2025-11-26',
        time: '14:00',
        title: '현대차 실적 발표',
        country: '한국',
        importance: 'medium',
        summary: '전기차 판매 증가와 수출 호조로 양호한 실적이 예상되는 현대차그룹의 분기 실적 발표입니다.',
        impact: {
            market: 50,
            realEstate: 30,
            stock: 70
        },
        articles: [
            { title: '현대차, 전기차 판매 증가로 실적 개선 전망', url: '#' },
            { title: '현대차그룹 영업이익 10% 증가 예상', url: '#' }
        ]
    },
    {
        id: 12,
        date: '2025-11-26',
        time: '22:00',
        title: '테슬라(Tesla) 실적 발표',
        country: '미국',
        importance: 'medium',
        summary: '전기차 시장 선두주자 테슬라의 분기 실적으로 전기차 업계 전반의 흐름을 파악할 수 있습니다.',
        impact: {
            market: 60,
            realEstate: 25,
            stock: 85
        },
        articles: [
            { title: '테슬라 실적 발표...사이버트럭 판매 호조 기대', url: '#' },
            { title: '테슬라 중국 판매 증가세 지속될까', url: '#' }
        ]
    },
    {
        id: 13,
        date: '2025-11-27',
        time: '16:30',
        title: 'LG에너지솔루션 실적 발표',
        country: '한국',
        importance: 'medium',
        summary: '전기차 배터리 시장 선두업체의 실적으로 2차전지 업황을 가늠할 수 있습니다.',
        impact: {
            market: 50,
            realEstate: 20,
            stock: 75
        },
        articles: [
            { title: 'LG에너지솔루션, 북미 수주 증가로 실적 개선', url: '#' },
            { title: '배터리 업계 경쟁 심화...수익성 악화 우려', url: '#' }
        ]
    },
    {
        id: 14,
        date: '2025-11-28',
        time: '22:30',
        title: '애플(Apple) 실적 발표',
        country: '미국',
        importance: 'high',
        summary: '아이폰 15 판매 호조와 서비스 부문 성장으로 양호한 실적이 예상되는 애플의 분기 실적입니다.',
        impact: {
            market: 75,
            realEstate: 35,
            stock: 90
        },
        articles: [
            { title: '애플 실적 발표...아이폰15 판매 호조 지속', url: '#' },
            { title: '애플 서비스 부문 매출 사상 최대 전망', url: '#' },
            { title: '애플 주가, 실적 기대감에 52주 신고가 경신', url: '#' }
        ]
    },
    {
        id: 15,
        date: '2025-11-28',
        time: '15:00',
        title: '네이버 실적 발표',
        country: '한국',
        importance: 'low',
        summary: '국내 대표 IT 기업 네이버의 분기 실적으로 광고 시장과 커머스 부문 성장세를 확인할 수 있습니다.',
        impact: {
            market: 40,
            realEstate: 20,
            stock: 65
        },
        articles: [
            { title: '네이버, 쇼핑 부문 성장으로 실적 개선 기대', url: '#' },
            { title: '네이버 AI 검색 도입...광고 매출 증가 전망', url: '#' }
        ]
    },
    {
        id: 16,
        date: '2025-11-29',
        time: '23:00',
        title: '마이크로소프트(Microsoft) 실적 발표',
        country: '미국',
        importance: 'high',
        summary: '클라우드와 AI 사업 성장으로 호실적이 예상되는 마이크로소프트의 분기 실적 발표입니다.',
        impact: {
            market: 70,
            realEstate: 30,
            stock: 90
        },
        articles: [
            { title: 'MS 실적 발표...Azure 클라우드 성장세 주목', url: '#' },
            { title: '마이크로소프트 AI 투자 확대...실적 개선 기대', url: '#' },
            { title: 'MS, 오픈AI 협력으로 AI 시장 선점', url: '#' }
        ]
    },
    {
        id: 17,
        date: '2025-11-29',
        time: '14:00',
        title: '카카오 실적 발표',
        country: '한국',
        importance: 'low',
        summary: '국내 모바일 플랫폼 선두주자 카카오의 분기 실적으로 광고와 콘텐츠 부문 성과를 확인할 수 있습니다.',
        impact: {
            market: 35,
            realEstate: 20,
            stock: 60
        },
        articles: [
            { title: '카카오, 광고 매출 회복세...실적 개선 기대', url: '#' },
            { title: '카카오톡 선물하기 성장세 지속', url: '#' }
        ]
    },
    {
        id: 18,
        date: '2025-11-30',
        time: '09:00',
        title: '광공업생산지수 발표',
        country: '한국',
        importance: 'medium',
        summary: '제조업과 광업 생산 활동을 나타내는 지표로 산업 경기를 파악할 수 있습니다.',
        impact: {
            market: 55,
            realEstate: 40,
            stock: 60
        },
        articles: [
            { title: '광공업생산 증가세...제조업 회복 신호', url: '#' }
        ]
    },

    // ===== 다음 주 (12/1 - 12/7) =====
    {
        id: 201,
        date: '2025-12-01',
        time: '08:00',
        title: '수출입동향 발표',
        country: '한국',
        importance: 'high',
        summary: '11월 수출입 실적으로 무역 동향과 경제 회복세를 확인할 수 있습니다.',
        impact: {
            market: 70,
            realEstate: 45,
            stock: 75
        },
        articles: [
            { title: '11월 수출 500억달러 돌파 전망', url: '#' },
            { title: '반도체·자동차 수출 호조 지속', url: '#' }
        ]
    },
    {
        id: 202,
        date: '2025-12-01',
        time: '15:00',
        title: 'LG전자 실적 발표',
        country: '한국',
        importance: 'medium',
        summary: '가전과 전장 사업 성과를 확인할 수 있는 LG전자의 분기 실적 발표입니다.',
        impact: {
            market: 45,
            realEstate: 25,
            stock: 70
        },
        articles: [
            { title: 'LG전자, 프리미엄 가전 판매 호조', url: '#' },
            { title: 'LG전자 전장사업 성장세 지속', url: '#' }
        ]
    },
    {
        id: 203,
        date: '2025-12-02',
        time: '22:00',
        title: '미국 ISM 제조업지수',
        country: '미국',
        importance: 'high',
        summary: '미국 제조업 경기를 나타내는 선행지표로 경기 흐름을 예측할 수 있습니다.',
        impact: {
            market: 75,
            realEstate: 50,
            stock: 80
        },
        articles: [
            { title: 'ISM 제조업지수 상승 전망...경기 회복 기대', url: '#' },
            { title: '미국 제조업 경기 개선세 지속', url: '#' }
        ]
    },
    {
        id: 204,
        date: '2025-12-02',
        time: '14:00',
        title: '신한지주 실적 발표',
        country: '한국',
        importance: 'low',
        summary: '국내 주요 금융지주의 실적으로 은행업 수익성을 확인할 수 있습니다.',
        impact: {
            market: 40,
            realEstate: 45,
            stock: 60
        },
        articles: [
            { title: '신한지주, 순이익 증가 전망', url: '#' }
        ]
    },
    {
        id: 205,
        date: '2025-12-03',
        time: '10:00',
        title: '국제수지 발표',
        country: '한국',
        importance: 'medium',
        summary: '경상수지와 자본수지로 대외 거래 흐름을 파악할 수 있습니다.',
        impact: {
            market: 60,
            realEstate: 40,
            stock: 55
        },
        articles: [
            { title: '경상수지 흑자 확대...수출 호조 영향', url: '#' },
            { title: '서비스수지 적자 축소 전망', url: '#' }
        ]
    },
    {
        id: 206,
        date: '2025-12-03',
        time: '23:00',
        title: '메타(Meta) 실적 발표',
        country: '미국',
        importance: 'high',
        summary: '광고 시장 회복과 메타버스 투자로 주목받는 메타의 분기 실적입니다.',
        impact: {
            market: 65,
            realEstate: 30,
            stock: 85
        },
        articles: [
            { title: '메타 실적 발표...광고 매출 증가 전망', url: '#' },
            { title: '메타 AI 투자 확대...실적 개선 기대', url: '#' }
        ]
    },
    {
        id: 207,
        date: '2025-12-04',
        time: '08:00',
        title: '소비자물가지수(CPI) 발표',
        country: '한국',
        importance: 'high',
        summary: '12월 물가 동향으로 인플레이션 압력과 금리 정책 방향을 가늠할 수 있습니다.',
        impact: {
            market: 80,
            realEstate: 75,
            stock: 70
        },
        articles: [
            { title: '12월 CPI 2%대 초반 예상...물가 안정', url: '#' },
            { title: '농산물 가격 하락으로 물가 안정세', url: '#' }
        ]
    },
    {
        id: 208,
        date: '2025-12-04',
        time: '16:00',
        title: '셀트리온 실적 발표',
        country: '한국',
        importance: 'medium',
        summary: '바이오시밀러 시장 선두주자 셀트리온의 실적으로 바이오 업계 동향을 확인할 수 있습니다.',
        impact: {
            market: 45,
            realEstate: 20,
            stock: 75
        },
        articles: [
            { title: '셀트리온, 바이오시밀러 판매 증가', url: '#' },
            { title: '셀트리온 신약 개발 성과 주목', url: '#' }
        ]
    },
    {
        id: 209,
        date: '2025-12-05',
        time: '04:00',
        title: '미국 FOMC 금리 결정',
        country: '미국',
        importance: 'high',
        summary: '연준의 기준금리 결정으로 글로벌 금융시장에 큰 영향을 미칩니다.',
        impact: {
            market: 95,
            realEstate: 70,
            stock: 90
        },
        articles: [
            { title: 'FOMC 금리 동결 전망 우세', url: '#' },
            { title: '연준 금리 인하 시기 주목', url: '#' },
            { title: 'FOMC 결정 앞두고 글로벌 증시 긴장', url: '#' }
        ]
    },
    {
        id: 210,
        date: '2025-12-05',
        time: '15:00',
        title: '두산에너빌리티 실적 발표',
        country: '한국',
        importance: 'low',
        summary: '발전설비 및 원전 사업 성과를 확인할 수 있는 두산에너빌리티의 실적입니다.',
        impact: {
            market: 40,
            realEstate: 25,
            stock: 65
        },
        articles: [
            { title: '두산에너빌리티, 원전 수주 증가 기대', url: '#' }
        ]
    },
    {
        id: 211,
        date: '2025-12-06',
        time: '22:30',
        title: '미국 고용지표 발표',
        country: '미국',
        importance: 'high',
        summary: '12월 비농업 고용자수와 실업률로 미국 노동시장 상황을 확인할 수 있습니다.',
        impact: {
            market: 90,
            realEstate: 60,
            stock: 95
        },
        articles: [
            { title: '미국 고용 증가세 지속 전망', url: '#' },
            { title: '실업률 3%대 유지 예상', url: '#' }
        ]
    },
    {
        id: 212,
        date: '2025-12-06',
        time: '14:00',
        title: '크래프톤 실적 발표',
        country: '한국',
        importance: 'low',
        summary: '배틀그라운드 개발사 크래프톤의 실적으로 게임 업계 동향을 파악할 수 있습니다.',
        impact: {
            market: 35,
            realEstate: 20,
            stock: 60
        },
        articles: [
            { title: '크래프톤, 신작 출시로 실적 개선 기대', url: '#' }
        ]
    },
    {
        id: 213,
        date: '2025-12-07',
        time: '09:00',
        title: '외환보유액 발표',
        country: '한국',
        importance: 'medium',
        summary: '11월 말 외환보유액으로 대외 지급능력과 환율 안정성을 확인할 수 있습니다.',
        impact: {
            market: 55,
            realEstate: 35,
            stock: 50
        },
        articles: [
            { title: '외환보유액 4,200억달러 수준 유지', url: '#' }
        ]
    }
];
