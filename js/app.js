/* ══════════════════════════════════════════
   데이터 & 상수
   ══════════════════════════════════════════ */

const STATUSES = ["접수", "검토중", "1차승인", "반려"];

// 17개 담당팀 + "미배정" (lotte_category_catalog.md 기반)
const TEAMS = [
  "미배정",
  "해외패션팀", "여성패션팀", "남성패션팀", "New Generation팀", "스포츠팀", "골프팀",
  "리빙팀", "가전팀", "키즈팀",
  "식품팀", "델리&베이커리팀", "레스토랑팀",
  "화장품팀", "잡화팀", "주얼리&워치팀",
  "문화팀", "라이프스타일팀"
];

// 팀별 매칭 키워드 (lotte_category_catalog.md 기반)
const TEAM_KEYWORDS = {
  "해외패션팀": ["럭셔리", "명품", "해외브랜드", "컨템포러리", "디자이너", "수입패션", "프리미엄"],
  "여성패션팀": ["여성복", "여성패션", "정장", "캐주얼", "원피스", "블라우스", "국내브랜드", "오피스룩"],
  "남성패션팀": ["남성복", "남성패션", "정장", "수트", "비즈니스", "셔츠", "타이"],
  "New Generation팀": ["MZ세대", "스트리트", "캐주얼", "힙합", "편집숍", "신진브랜드", "뉴젠", "영패션", "Y2K"],
  "스포츠팀": ["스포츠", "아웃도어", "애슬레저", "운동복", "러닝", "등산", "트레이닝"],
  "골프팀": ["골프", "골프웨어", "골프용품", "골프의류", "필드룩"],
  "리빙팀": ["리빙", "가구", "인테리어", "홈퍼니싱", "침구", "주방", "생활용품"],
  "가전팀": ["가전", "전자제품", "프리미엄가전", "소형가전", "주방가전", "음향"],
  "키즈팀": ["키즈", "아동복", "유아", "아기", "육아용품", "유모차", "장난감"],
  "식품팀": ["식품", "신선식품", "건강식품", "수입식품", "전통식품", "간편식", "유기농", "농산물"],
  "델리&베이커리팀": ["베이커리", "디저트", "카페", "케이크", "빵", "마카롱", "커피", "초콜릿", "도넛", "쿠키"],
  "레스토랑팀": ["레스토랑", "식당", "외식", "다이닝", "푸드코트", "한식", "양식", "일식", "정식"],
  "화장품팀": ["화장품", "코스메틱", "뷰티", "스킨케어", "메이크업", "향수", "더마"],
  "잡화팀": ["가방", "슈즈", "신발", "핸드백", "지갑", "벨트", "액세서리", "잡화"],
  "주얼리&워치팀": ["주얼리", "시계", "워치", "반지", "목걸이", "귀걸이", "다이아몬드", "아이웨어"],
  "문화팀": ["문화", "문화센터", "갤러리", "전시", "클래스", "교육", "서점", "아트", "독립서점", "북토크"],
  "라이프스타일팀": ["라이프스타일", "편집숍", "셀렉트숍", "문구", "디자인소품", "향", "캔들", "플랜테리어", "식물"]
};

// 샘플 브랜드 30개 (sample_brands.md 기반 하드코딩)
const SAMPLE_BRANDS = [
  { id: "proposal-001", brand_name: "도우노트", category_keyword: "용리단길 3대 도넛 맛집, 미국식 진한 도넛, 디저트 카페, 쫀득한 식감", target_customer: "25-35 MZ 핵심 소비층", key_products: "두바이쫀득도넛 5500원 / 오레오도넛 6500원 / 피스타치오크림도넛 7000원", desired_store: "잠실점 월드몰 팝업", desired_format: "팝업(1개월)", submitted_date: "2026-04-03" },
  { id: "proposal-002", brand_name: "크럼블리 서울", category_keyword: "성수동 쿠키 전문, 버터 쿠키, 수제 디저트, 패키지 선물 수요", target_customer: "20-35세 선물용·자체 소비", key_products: "클래식 초코칩 쿠키 4500원 / 미스 크럼블리 세트 28000원 / 시즌 한정 크럼블 18000원", desired_store: "본점 식품관, 잠실점", desired_format: "정규 입점", submitted_date: "2026-04-08" },
  { id: "proposal-003", brand_name: "베이글 팩토리 한남", category_keyword: "베이글, 한남동 맛집, 런던베이글 영향, 아침 브런치", target_customer: "30-45세 직장인·주말 브런치 고객", key_products: "플레인 베이글 3800원 / 살몬 크림치즈 베이글 8500원 / 베이컨 스크램블 베이글 9800원", desired_store: "에비뉴엘 식품관", desired_format: "정규 입점", submitted_date: "2026-04-01" },
  { id: "proposal-004", brand_name: "솔트브레드 연남", category_keyword: "솔트빵, 바이럴 디저트, 연남동 로컬, 캐주얼 베이커리", target_customer: "20-30세 SNS·TikTok 세대", key_products: "클래식 솔트빵 3200원 / 말차 솔트빵 4500원 / 초코 솔트빵 4800원", desired_store: "명동 본점 팝업", desired_format: "팝업(2주)", submitted_date: "2026-04-11" },
  { id: "proposal-005", brand_name: "커피 랩 성수", category_keyword: "스페셜티 커피, 로스팅, 싱글오리진, 성수동 카페 문화", target_customer: "커피 마니아·30-45세 전문직", key_products: "핸드드립 8500원 / 에스프레소 4500원 / 홀빈 패키지 25000원", desired_store: "본점, 분당 서현점", desired_format: "정규 입점", submitted_date: "2026-03-28" },
  { id: "proposal-006", brand_name: "한식도감", category_keyword: "모던 한식, 1인 한식 정식, 프리미엄 다이닝, 한정식 캐주얼화", target_customer: "30-50세 비즈니스 점심·가족 외식", key_products: "시그니처 정식 38000원 / 계절 한상 65000원 / 반주 페어링 12000원", desired_store: "에비뉴엘 레스토랑층, 잠실 월드몰", desired_format: "정규 입점", submitted_date: "2026-04-05" },
  { id: "proposal-007", brand_name: "로우팜", category_keyword: "유기농 채소·과일, 로컬 농산물, 건강식품, 친환경", target_customer: "30-50세 가족 단위 건강·유기농 지향", key_products: "유기농 채소 박스 45000원 / 계절 과일 세트 68000원 / 샐러드 팩 12000원", desired_store: "본점 식품관, 잠실점 식품관", desired_format: "정규 입점", submitted_date: "2026-04-02" },
  { id: "proposal-008", brand_name: "치즈하우스 서울", category_keyword: "수입 치즈, 와인 페어링, 식품관 델리, 프리미엄 식료품", target_customer: "35-55세 고소득 미식 수요층", key_products: "프랑스 수입 치즈 35000원~ / 치즈 플래터 89000원 / 큐레이션 박스 120000원", desired_store: "에비뉴엘 식품관 프리미엄존", desired_format: "정규 입점", submitted_date: "2026-03-25" },
  { id: "proposal-009", brand_name: "언더프레임", category_keyword: "스트리트웨어, 디스이즈네버댓·커버낫과 유사 결, 성수 편집숍, Y2K 감성", target_customer: "20-28 Gen Z 대학생·사회초년생", key_products: "오버사이즈 후드 89000원 / 카고 팬츠 120000원 / 그래픽 티 45000원", desired_store: "잠실점 New Generation존, 명동 본점 팝업", desired_format: "팝업(2개월)", submitted_date: "2026-04-09" },
  { id: "proposal-010", brand_name: "블랭크세컨드", category_keyword: "미니멀 신진 패션, 성수·연남 편집숍 느낌, 기본 아이템 고급화", target_customer: "25-35세 직장인·감도 있는 소비층", key_products: "캐시미어 스웨터 215000원 / 울 코트 485000원 / 실크 블라우스 178000원", desired_store: "본점 4층 영패션존", desired_format: "정규 입점", submitted_date: "2026-04-04" },
  { id: "proposal-011", brand_name: "트릴리온 서울", category_keyword: "스트리트 럭셔리, 빈티지 감성, 힙합 컬처, 모자·액세서리 확장", target_customer: "18-30세 스트리트웨어 매니아", key_products: "볼캡 58000원 / 트럭 재킷 189000원 / 데님 98000원", desired_store: "에비뉴엘 스트리트 편집존 팝업", desired_format: "팝업(1개월)", submitted_date: "2026-04-12" },
  { id: "proposal-012", brand_name: "아우터랩", category_keyword: "프리미엄 아우터 전문, 고어텍스, 테크웨어, 한국형 아크테릭스", target_customer: "30-45세 남성 아웃도어·도시 겸용", key_products: "3L 쉘 재킷 698000원 / 다운 파카 880000원 / 경량 재킷 320000원", desired_store: "본점, 잠실점", desired_format: "정규 입점", submitted_date: "2026-03-30" },
  { id: "proposal-013", brand_name: "마이데일리", category_keyword: "20대 여성 데일리 의류, SNS 브랜드, 가성비 캐주얼", target_customer: "20-27세 여대생·사회초년생", key_products: "데일리 티셔츠 29000원 / 오버사이즈 셔츠 58000원 / 슬랙스 79000원", desired_store: "영등포점 팝업", desired_format: "팝업(3주)", submitted_date: "2026-04-10" },
  { id: "proposal-014", brand_name: "세라프 골프", category_keyword: "MZ 골프웨어, 컬러풀 디자인, 20-30대 신규 골퍼 타깃", target_customer: "25-40세 신규 골프 입문자", key_products: "여성 원피스 198000원 / 남성 폴로 138000원 / 캐디백 320000원", desired_store: "잠실점 골프존", desired_format: "팝업(2개월)", submitted_date: "2026-04-06" },
  { id: "proposal-015", brand_name: "모던앤", category_keyword: "30대 여성 오피스룩, 모던 미니멀, 출퇴근 의류, 국내 디자이너", target_customer: "30-45세 직장인 여성", key_products: "수트 재킷 298000원 / 실크 블라우스 168000원 / 플리츠 스커트 128000원", desired_store: "본점, 잠실점, 영등포점", desired_format: "정규 입점", submitted_date: "2026-03-26" },
  { id: "proposal-016", brand_name: "더 블레이저", category_keyword: "남성 비즈니스 캐주얼, 슈트·셔츠, 이탈리안 패브릭, 40대 직장인", target_customer: "35-55세 남성 직장인", key_products: "수트 2피스 698000원 / 드레스 셔츠 158000원 / 실크 타이 78000원", desired_store: "본점 남성관", desired_format: "정규 입점", submitted_date: "2026-03-29" },
  { id: "proposal-017", brand_name: "마농 파리", category_keyword: "프랑스 여성 컨템포러리, 파리 본사, 한국 정식 런칭, 해외 럭셔리", target_customer: "30-50세 럭셔리 여성 소비자", key_products: "레더 핸드백 1850000원 / 캐시미어 코트 2380000원 / 실크 드레스 1250000원", desired_store: "에비뉴엘, 본점 명품관", desired_format: "정규 입점", submitted_date: "2026-03-22" },
  { id: "proposal-018", brand_name: "런닝크루", category_keyword: "러닝화·애슬레저, On·뉴발란스 러닝 문화, 러닝 커뮤니티 연계", target_customer: "25-45세 러닝·피트니스 애호가", key_products: "러닝화 189000원 / 러닝 탑 68000원 / 러닝 쇼츠 58000원", desired_store: "잠실점 스포츠존", desired_format: "팝업(3주)", submitted_date: "2026-04-07" },
  { id: "proposal-019", brand_name: "오브제 서울", category_keyword: "디자인 가구, 북유럽 감성, 원목 테이블·조명, 인테리어 편집", target_customer: "30-45세 신혼·자가주택 신규 입주자", key_products: "원목 다이닝 테이블 1250000원 / 펜던트 조명 450000원 / 우드 체어 380000원", desired_store: "본점 리빙관", desired_format: "정규 입점", submitted_date: "2026-04-05" },
  { id: "proposal-020", brand_name: "시티플랜트", category_keyword: "실내 식물, 플랜테리어, 원예용품, MZ 홈 가드닝", target_customer: "20-40세 1인가구·신혼부부", key_products: "몬스테라 65000원 / 디자인 화분 38000원 / 식물 케어 키트 28000원", desired_store: "잠실점 월드몰 라이프스타일존", desired_format: "팝업(2개월)", submitted_date: "2026-04-09" },
  { id: "proposal-021", brand_name: "홈브루 키친", category_keyword: "소형 주방가전, 커피머신·믹서, 자체 개발 프리미엄 가전", target_customer: "30-45세 홈카페·홈쿠킹 애호가", key_products: "에스프레소 머신 780000원 / 원두 그라인더 280000원 / 토스터 180000원", desired_store: "본점 가전관", desired_format: "정규 입점", submitted_date: "2026-03-31" },
  { id: "proposal-022", brand_name: "페이퍼리", category_keyword: "문구·디자인 소품, 편집숍 큐레이션, 핫트랙스 대체 감성", target_customer: "20-35세 감성 문구 소비자", key_products: "핸드메이드 노트 18000원 / 디자인 펜 12000원 / 선물 세트 45000원", desired_store: "명동 본점 문화층", desired_format: "팝업(1개월)", submitted_date: "2026-04-11" },
  { id: "proposal-023", brand_name: "바이올렛 스킨", category_keyword: "프리미엄 스킨케어, 클린뷰티, 한방 원료, 탬버린즈·논픽션 결", target_customer: "25-40세 뷰티 마니아·민감성 피부", key_products: "센텔라 세럼 85000원 / 한방 크림 120000원 / 앰플 팩 138000원", desired_store: "에비뉴엘 화장품관", desired_format: "정규 입점", submitted_date: "2026-04-03" },
  { id: "proposal-024", brand_name: "언씬", category_keyword: "니치 향수, 아시아 향료 기반, 한남 조향사, 프리미엄 향", target_customer: "30-50세 향수 마니아, 고소득층", key_products: "시그니처 오드퍼퓸 50ml 285000원 / 디스커버리 세트 168000원", desired_store: "본점, 에비뉴엘", desired_format: "정규 입점", submitted_date: "2026-03-27" },
  { id: "proposal-025", brand_name: "글로우 K-뷰티", category_keyword: "K-뷰티 수출 브랜드, 동남아 인기, 가성비 메이크업", target_customer: "15-28세 MZ·외국인 관광객", key_products: "립틴트 18000원 / 쿠션 파운데이션 28000원 / 마스크팩 5매 15000원", desired_store: "명동 본점", desired_format: "팝업(3개월)", submitted_date: "2026-04-08" },
  { id: "proposal-026", brand_name: "리틀 포레스트", category_keyword: "프리미엄 유아동복, 오가닉 코튼, 유럽 스타일, 출산 선물", target_customer: "30-40세 프리미엄 지향 부모·조부모", key_products: "오가닉 배냇저고리 68000원 / 유아 원피스 128000원 / 선물 세트 198000원", desired_store: "잠실점 키즈관", desired_format: "정규 입점", submitted_date: "2026-04-02" },
  { id: "proposal-027", brand_name: "플레이툰", category_keyword: "아동 교육 장난감, STEAM 교육, 북유럽 디자인, 친환경 원목", target_customer: "3-8세 자녀 부모", key_products: "원목 블록 세트 158000원 / 교육 퍼즐 45000원 / 역할놀이 세트 120000원", desired_store: "잠실점 키즈관 팝업", desired_format: "팝업(1개월)", submitted_date: "2026-04-10" },
  { id: "proposal-028", brand_name: "미너럴", category_keyword: "실버 주얼리, MZ 주얼리, 데일리 링·체인, 가성비 프리미엄", target_customer: "20-35세 자가 구매 여성", key_products: "실버 반지 45000원 / 체인 목걸이 78000원 / 귀걸이 세트 58000원", desired_store: "본점 주얼리존 팝업", desired_format: "팝업(2개월)", submitted_date: "2026-04-06" },
  { id: "proposal-029", brand_name: "북스테이", category_keyword: "독립서점 편집, 북토크 이벤트, 문화 공간, 독서 클럽", target_customer: "30-50세 독서 커뮤니티", key_products: "큐레이션 북 15000~35000원 / 멤버십 월 38000원 / 북토크 티켓 25000원", desired_store: "본점 문화센터 협업", desired_format: "팝업 + 문화 이벤트", submitted_date: "2026-04-04" },
  { id: "proposal-030", brand_name: "넥스트모빌리티", category_keyword: "전기차 브랜드, 시승 체험, 자동차 대관, 친환경 모빌리티", target_customer: "30-55세 차량 구매 예정자", key_products: "신형 전기차 시승 행사 (무료), 브랜드 체험", desired_store: "잠실점 야외 광장 / 본점 1층 이벤트홀", desired_format: "대관(1개월 시승 이벤트)", submitted_date: "2026-04-12" }
];

// 기본 샘플 데이터 (sample_proposals.csv 15건 하드코딩 — file:// CORS 회피)
const DEFAULT_DATA = [
  { id: "proposal-001", brand_name: "도우노트", category_keyword: "용리단길 3대 도넛 맛집, 미국식 진한 도넛, 디저트 카페, 쫀득한 식감", target_customer: "25-35 MZ 핵심 소비층", key_products: "두바이쫀득도넛 5500원 / 오레오도넛 6500원 / 피스타치오크림도넛 7000원", desired_store: "잠실점 월드몰 팝업", desired_format: "팝업(1개월)", submitted_date: "2026-04-03", status: "접수", assigned_team: "미배정" },
  { id: "proposal-002", brand_name: "크럼블리 서울", category_keyword: "성수동 쿠키 전문, 버터 쿠키, 수제 디저트, 패키지 선물 수요", target_customer: "20-35세 선물용·자체 소비", key_products: "클래식 초코칩 쿠키 4500원 / 미스 크럼블리 세트 28000원 / 시즌 한정 크럼블 18000원", desired_store: "본점 식품관, 잠실점", desired_format: "정규 입점", submitted_date: "2026-04-08", status: "접수", assigned_team: "미배정" },
  { id: "proposal-003", brand_name: "베이글 팩토리 한남", category_keyword: "베이글, 한남동 맛집, 런던베이글 영향, 아침 브런치", target_customer: "30-45세 직장인·주말 브런치 고객", key_products: "플레인 베이글 3800원 / 살몬 크림치즈 베이글 8500원 / 베이컨 스크램블 베이글 9800원", desired_store: "에비뉴엘 식품관", desired_format: "정규 입점", submitted_date: "2026-04-01", status: "검토중", assigned_team: "델리&베이커리팀" },
  { id: "proposal-004", brand_name: "솔트브레드 연남", category_keyword: "솔트빵, 바이럴 디저트, 연남동 로컬, 캐주얼 베이커리", target_customer: "20-30세 SNS·TikTok 세대", key_products: "클래식 솔트빵 3200원 / 말차 솔트빵 4500원 / 초코 솔트빵 4800원", desired_store: "명동 본점 팝업", desired_format: "팝업(2주)", submitted_date: "2026-04-11", status: "접수", assigned_team: "미배정" },
  { id: "proposal-005", brand_name: "커피 랩 성수", category_keyword: "스페셜티 커피, 로스팅, 싱글오리진, 성수동 카페 문화", target_customer: "커피 마니아·30-45세 전문직", key_products: "핸드드립 8500원 / 에스프레소 4500원 / 홀빈 패키지 25000원", desired_store: "본점, 분당 서현점", desired_format: "정규 입점", submitted_date: "2026-03-28", status: "1차승인", assigned_team: "식품팀" },
  { id: "proposal-006", brand_name: "한식도감", category_keyword: "모던 한식, 1인 한식 정식, 프리미엄 다이닝, 한정식 캐주얼화", target_customer: "30-50세 비즈니스 점심·가족 외식", key_products: "시그니처 정식 38000원 / 계절 한상 65000원 / 반주 페어링 12000원", desired_store: "에비뉴엘 레스토랑층, 잠실 월드몰", desired_format: "정규 입점", submitted_date: "2026-04-05", status: "접수", assigned_team: "미배정" },
  { id: "proposal-007", brand_name: "로우팜", category_keyword: "유기농 채소·과일, 로컬 농산물, 건강식품, 친환경", target_customer: "30-50세 가족 단위 건강·유기농 지향", key_products: "유기농 채소 박스 45000원 / 계절 과일 세트 68000원 / 샐러드 팩 12000원", desired_store: "본점 식품관, 잠실점 식품관", desired_format: "정규 입점", submitted_date: "2026-04-02", status: "접수", assigned_team: "미배정" },
  { id: "proposal-008", brand_name: "치즈하우스 서울", category_keyword: "수입 치즈, 와인 페어링, 식품관 델리, 프리미엄 식료품", target_customer: "35-55세 고소득 미식 수요층", key_products: "프랑스 수입 치즈 35000원~ / 치즈 플래터 89000원 / 큐레이션 박스 120000원", desired_store: "에비뉴엘 식품관 프리미엄존", desired_format: "정규 입점", submitted_date: "2026-03-25", status: "접수", assigned_team: "미배정" },
  { id: "proposal-009", brand_name: "언더프레임", category_keyword: "스트리트웨어, 디스이즈네버댓·커버낫과 유사 결, 성수 편집숍, Y2K 감성", target_customer: "20-28 Gen Z 대학생·사회초년생", key_products: "오버사이즈 후드 89000원 / 카고 팬츠 120000원 / 그래픽 티 45000원", desired_store: "잠실점 New Generation존, 명동 본점 팝업", desired_format: "팝업(2개월)", submitted_date: "2026-04-09", status: "접수", assigned_team: "미배정" },
  { id: "proposal-010", brand_name: "블랭크세컨드", category_keyword: "미니멀 신진 패션, 성수·연남 편집숍 느낌, 기본 아이템 고급화", target_customer: "25-35세 직장인·감도 있는 소비층", key_products: "캐시미어 스웨터 215000원 / 울 코트 485000원 / 실크 블라우스 178000원", desired_store: "본점 4층 영패션존", desired_format: "정규 입점", submitted_date: "2026-04-04", status: "접수", assigned_team: "미배정" },
  { id: "proposal-011", brand_name: "트릴리온 서울", category_keyword: "스트리트 럭셔리, 빈티지 감성, 힙합 컬처, 모자·액세서리 확장", target_customer: "18-30세 스트리트웨어 매니아", key_products: "볼캡 58000원 / 트럭 재킷 189000원 / 데님 98000원", desired_store: "에비뉴엘 스트리트 편집존 팝업", desired_format: "팝업(1개월)", submitted_date: "2026-04-12", status: "접수", assigned_team: "미배정" },
  { id: "proposal-012", brand_name: "아우터랩", category_keyword: "프리미엄 아우터 전문, 고어텍스, 테크웨어, 한국형 아크테릭스", target_customer: "30-45세 남성 아웃도어·도시 겸용", key_products: "3L 쉘 재킷 698000원 / 다운 파카 880000원 / 경량 재킷 320000원", desired_store: "본점, 잠실점", desired_format: "정규 입점", submitted_date: "2026-03-30", status: "접수", assigned_team: "미배정" },
  { id: "proposal-013", brand_name: "마이데일리", category_keyword: "20대 여성 데일리 의류, SNS 브랜드, 가성비 캐주얼", target_customer: "20-27세 여대생·사회초년생", key_products: "데일리 티셔츠 29000원 / 오버사이즈 셔츠 58000원 / 슬랙스 79000원", desired_store: "영등포점 팝업", desired_format: "팝업(3주)", submitted_date: "2026-04-10", status: "접수", assigned_team: "미배정" },
  { id: "proposal-014", brand_name: "세라프 골프", category_keyword: "MZ 골프웨어, 컬러풀 디자인, 20-30대 신규 골퍼 타깃", target_customer: "25-40세 신규 골프 입문자", key_products: "여성 원피스 198000원 / 남성 폴로 138000원 / 캐디백 320000원", desired_store: "잠실점 골프존", desired_format: "팝업(2개월)", submitted_date: "2026-04-06", status: "접수", assigned_team: "미배정" },
  { id: "proposal-015", brand_name: "모던앤", category_keyword: "30대 여성 오피스룩, 모던 미니멀, 출퇴근 의류, 국내 디자이너", target_customer: "30-45세 직장인 여성", key_products: "수트 재킷 298000원 / 실크 블라우스 168000원 / 플리츠 스커트 128000원", desired_store: "본점, 잠실점, 영등포점", desired_format: "정규 입점", submitted_date: "2026-03-26", status: "접수", assigned_team: "미배정" }
];

let proposals = [];
let currentId = null;
let currentCategory = "전체";
let chartSelectedTeam = null; // 차트 막대 클릭으로 선택된 팀

// 팀 → 카테고리 매핑
const TEAM_CATEGORY = {
  "해외패션팀": "패션", "여성패션팀": "패션", "남성패션팀": "패션",
  "New Generation팀": "패션", "스포츠팀": "패션", "골프팀": "패션",
  "식품팀": "F&B", "델리&베이커리팀": "F&B", "레스토랑팀": "F&B",
  "리빙팀": "리빙", "가전팀": "리빙",
  "잡화팀": "잡화", "주얼리&워치팀": "잡화", "화장품팀": "잡화",
  "키즈팀": "기타", "문화팀": "기타", "라이프스타일팀": "기타", "미배정": "기타"
};

// 카테고리별 색상 CSS 클래스 접미사
const CATEGORY_BADGE_CLASS = {
  "패션": "패션", "F&B": "FB", "리빙": "리빙", "잡화": "잡화", "기타": "기타"
};

/** 제안서의 담당팀 기반으로 카테고리를 반환한다 */
function getCategory(proposal) {
  return TEAM_CATEGORY[proposal.assigned_team] || "기타";
}

/** 카테고리 필터를 설정하고 UI를 갱신한다 */
function setCategoryFilter(cat) {
  currentCategory = cat;
  // 버튼 활성 상태 갱신
  document.querySelectorAll("#categoryBar .cat-btn").forEach(function(btn) {
    if (btn.getAttribute("data-cat") === cat) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  render();
}

/* ══════════════════════════════════════════
   CSV 파서 (따옴표 처리 포함)
   ══════════════════════════════════════════ */

function parseCSV(text) {
  const lines = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') {
      if (inQuotes && text[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "\n" && !inQuotes) {
      lines.push(current);
      current = "";
    } else if (ch === "\r" && !inQuotes) {
      // 무시 (Windows 줄바꿈 처리)
    } else {
      current += ch;
    }
  }
  if (current.trim()) lines.push(current);

  if (lines.length < 2) return [];

  const headers = splitCSVLine(lines[0]);
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const values = splitCSVLine(lines[i]);
    if (values.length < headers.length) continue;
    const obj = {};
    headers.forEach((h, idx) => { obj[h.trim()] = (values[idx] || "").trim(); });
    // 상태·담당팀 기본값 추가
    if (!obj.status) obj.status = "접수";
    if (!obj.assigned_team) obj.assigned_team = "미배정";
    rows.push(obj);
  }
  return rows;
}

function splitCSVLine(line) {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      result.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current);
  return result;
}

/* ══════════════════════════════════════════
   유틸리티
   ══════════════════════════════════════════ */

function esc(str) {
  const div = document.createElement("div");
  div.textContent = str || "";
  return div.innerHTML;
}

/* ══════════════════════════════════════════
   localStorage 저장/로드
   ══════════════════════════════════════════ */

const STORAGE_KEY = "lotte_proposals";
const STORAGE_TIME_KEY = "lotte_proposals_saved_at";

/** proposals 배열을 localStorage에 저장하고 저장 시간을 표시한다 */
function saveToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(proposals));
    const now = new Date();
    const timeStr = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    localStorage.setItem(STORAGE_TIME_KEY, timeStr);
    const el = document.getElementById("saveStatus");
    if (el) el.textContent = "🟢 저장됨 " + timeStr;
  } catch (e) {
    // localStorage 사용 불가 시 무시
  }
}

/** localStorage에서 proposals를 로드한다. 없으면 null 반환 */
function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    const parsed = JSON.parse(data);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch (e) {
    // 파싱 실패 시 무시
  }
  return null;
}

/** 저장 시간을 화면에 복원한다 */
function restoreSaveStatus() {
  try {
    const timeStr = localStorage.getItem(STORAGE_TIME_KEY);
    if (timeStr) {
      const el = document.getElementById("saveStatus");
      if (el) el.textContent = "🟢 저장됨 " + timeStr;
    }
  } catch (e) {
    // 무시
  }
}

/** localStorage를 삭제하고 초기 상태로 복귀한다 */
function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_TIME_KEY);
    const el = document.getElementById("saveStatus");
    if (el) el.textContent = "";
  } catch (e) {
    // 무시
  }
}

/* ══════════════════════════════════════════
   키워드 매칭 엔진 (Matcher)
   ══════════════════════════════════════════ */

/**
 * 제안서의 category_keyword 텍스트를 분석하여 담당팀을 추천한다.
 * - 각 팀 키워드의 등장 횟수를 합산하여 점수 산출
 * - 대소문자 구분 없이 비교
 * @param {string} categoryKeyword - 제안서의 카테고리 키워드 텍스트
 * @returns {{ team: string|null, scores: Array<{team: string, score: number}>, tied: boolean }} 추천 결과 객체
 */
function matchTeam(categoryKeyword) {
  // 빈 값이면 매칭 실패 처리
  if (!categoryKeyword || typeof categoryKeyword !== "string") {
    return { team: null, scores: [], tied: false };
  }

  const text = categoryKeyword.toLowerCase();

  // 각 팀별 점수 및 매칭된 키워드 계산
  const scores = Object.keys(TEAM_KEYWORDS).map(function(teamName) {
    let score = 0;
    const matched = [];
    TEAM_KEYWORDS[teamName].forEach(function(keyword) {
      // 텍스트 내 키워드 등장 횟수를 합산
      const kw = keyword.toLowerCase();
      let idx = 0;
      let count = 0;
      while (true) {
        const found = text.indexOf(kw, idx);
        if (found === -1) break;
        count++;
        idx = found + kw.length;
      }
      if (count > 0) {
        score += count;
        matched.push(keyword);
      }
    });
    return { team: teamName, score: score, matchedKeywords: matched };
  });

  // 점수 내림차순 정렬
  scores.sort(function(a, b) { return b.score - a.score; });

  const maxScore = scores[0].score;

  // 모든 팀 0점이면 매칭 실패
  if (maxScore === 0) {
    return { team: null, scores: scores, tied: false };
  }

  // 최고 점수 팀 목록
  const topTeams = scores.filter(function(s) { return s.score === maxScore; });

  // 동점 여부 판별
  if (topTeams.length > 1) {
    return { team: topTeams[0].team, scores: scores, tied: true };
  }

  return { team: topTeams[0].team, scores: scores, tied: false };
}

/* ══════════════════════════════════════════
   렌더링
   ══════════════════════════════════════════ */

function getFiltered() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const statusF = document.getElementById("statusFilter").value;
  const teamF = document.getElementById("teamFilter").value;

  // 필터링 후 미배정 데이터가 먼저 표시되도록 정렬
  return proposals.filter(p => {
    if (statusF !== "전체" && p.status !== statusF) return false;
    if (teamF !== "전체") {
      if (teamF === "미배정" && p.assigned_team && p.assigned_team !== "미배정") return false;
      if (teamF !== "미배정" && p.assigned_team !== teamF) return false;
    }
    // 카테고리 필터 적용
    if (currentCategory !== "전체" && getCategory(p) !== currentCategory) return false;
    // 차트 클릭 필터 적용
    if (chartSelectedTeam && (p.assigned_team || "미배정") !== chartSelectedTeam) return false;
    if (search) {
      const hay = (p.brand_name + " " + p.category_keyword + " " + p.desired_store).toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  }).sort((a, b) => {
    const aUnassigned = (!a.assigned_team || a.assigned_team === "미배정") ? 0 : 1;
    const bUnassigned = (!b.assigned_team || b.assigned_team === "미배정") ? 0 : 1;
    return aUnassigned - bUnassigned;
  });
}

function renderStats() {
  const bar = document.getElementById("statsBar");
  const counts = {};
  STATUSES.forEach(s => { counts[s] = 0; });
  proposals.forEach(p => { counts[p.status] = (counts[p.status] || 0) + 1; });

  const currentFilter = document.getElementById("statusFilter").value;

  bar.innerHTML = STATUSES.map(s => {
    const active = currentFilter === s ? "active" : "";
    return `<div class="stat-chip ${active}" data-status="${s}" onclick="toggleStatusFilter('${s}')">
      <span class="stat-dot" style="background:var(--color-badge-${s})"></span>
      ${s} <strong>${counts[s]}</strong>건
    </div>`;
  }).join("") +
  `<div class="stat-chip ${currentFilter === '전체' ? 'active' : ''}" onclick="toggleStatusFilter('전체')">
    전체 <strong>${proposals.length}</strong>건
  </div>`;
}

function toggleStatusFilter(status) {
  document.getElementById("statusFilter").value = status;
  render();
}

function renderCards() {
  const grid = document.getElementById("cardGrid");
  const filtered = getFiltered();
  document.getElementById("countLabel").textContent = `${filtered.length}건`;

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state">
      <div class="icon">📋</div>
      <p>표시할 제안서가 없습니다.</p>
      <p style="font-size:13px;margin-top:8px;">필터를 변경하거나 CSV 파일을 불러와주세요.</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const cat = getCategory(p);
    const badgeCls = CATEGORY_BADGE_CLASS[cat] || "기타";
    // 배정된 팀이 있으면 "왜 이 팀?" 링크 표시
    let whyLink = "";
    if (p.assigned_team && p.assigned_team !== "미배정") {
      whyLink = ' <a class="why-team-link" href="javascript:void(0)" onclick="event.stopPropagation();toggleWhyTeam(\'' + p.id + '\')">왜 이 팀?</a>';
    }
    return `
    <article class="card" data-status="${p.status}" onclick="openDetail('${p.id}')" tabindex="0"
             role="button" aria-label="${p.brand_name} 제안서 상세 보기">
      <div class="card-top">
        <span class="card-brand">${esc(p.brand_name)}</span>
        <div style="display:flex;gap:6px;align-items:center;">
          <span class="cat-badge cat-badge-${badgeCls}">${cat}</span>
          <span class="badge badge-${p.status}">${p.status}</span>
        </div>
      </div>
      <div class="card-keyword">${esc(p.category_keyword)}</div>
      <div class="card-meta">
        <span>📍 ${esc(p.desired_store)}</span>
        <span>📅 ${esc(p.submitted_date)}</span>
      </div>
      <div class="card-meta">
        <span>📦 ${esc(p.desired_format)}</span>
        <span>👥 ${p.assigned_team === "미배정" ? "<em>미배정</em>" : esc(p.assigned_team)}${whyLink}</span>
      </div>
      <div class="why-team-box" id="why-${p.id}" style="display:none;"></div>
    </article>
  `}).join("");
}

/** 카드 내 "왜 이 팀?" 매칭 근거를 토글한다 */
function toggleWhyTeam(id) {
  const box = document.getElementById("why-" + id);
  if (!box) return;
  if (box.style.display !== "none") {
    box.style.display = "none";
    return;
  }
  const p = proposals.find(function(x) { return x.id === id; });
  if (!p) return;
  const result = matchTeam(p.category_keyword);
  const entry = result.scores.find(function(s) { return s.team === p.assigned_team; });
  let html = "";
  if (entry && entry.matchedKeywords && entry.matchedKeywords.length > 0) {
    const kwTags = entry.matchedKeywords.map(function(kw) {
      return '<span class="match-kw">' + esc(kw) + '</span>';
    }).join(" ");
    html += '<div class="why-text">브랜드 설명에서 ' + kwTags +
      ' 키워드가 <strong>' + esc(p.assigned_team) + '</strong>의 주요 키워드와 일치했습니다.</div>';
  } else {
    html += '<div class="why-text">자동 매칭 키워드가 발견되지 않았습니다 (수동 배정).</div>';
  }
  // 2순위 팀도 표시
  if (result.scores.length > 1) {
    const topScore = result.scores[0].score;
    const runnerUps = result.scores.filter(function(s) { return s.score > 0 && s.score < topScore; });
    if (runnerUps.length > 0) {
      const second = runnerUps[0];
      html += '<div class="why-runner-up">2순위: ' + esc(second.team) + ' (' + second.score + '점)</div>';
    }
  }
  box.innerHTML = html;
  box.style.display = "block";
}

function render() {
  renderStats();
  renderCards();
  // 차트가 표시 상태이면 갱신
  const chartSection = document.getElementById("chartSection");
  if (chartSection && chartSection.style.display !== "none") {
    renderCharts();
  }
  // 데이터 변경 시 자동 저장
  saveToStorage();
}

/* ══════════════════════════════════════════
   차트 대시보드 (Chart_View)
   ══════════════════════════════════════════ */

// Chart.js 인스턴스 참조
let teamChartInstance = null;
let weeklyChartInstance = null;

/** Chart.js CDN 로드 여부를 확인한다 */
function isChartAvailable() {
  return typeof Chart !== "undefined";
}

/** 기존 차트 인스턴스를 파괴한다 (재렌더링 전 호출) */
function destroyCharts() {
  if (teamChartInstance) {
    teamChartInstance.destroy();
    teamChartInstance = null;
  }
  if (weeklyChartInstance) {
    weeklyChartInstance.destroy();
    weeklyChartInstance = null;
  }
}

/** ISO 주 번호를 계산한다 (YYYY-WXX 형식 반환) */
function getISOWeekLabel(dateStr) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  // ISO 주 번호 계산
  const tmp = new Date(d.getTime());
  tmp.setHours(0, 0, 0, 0);
  tmp.setDate(tmp.getDate() + 3 - ((tmp.getDay() + 6) % 7));
  const week1 = new Date(tmp.getFullYear(), 0, 4);
  const weekNum = 1 + Math.round(((tmp.getTime() - week1.getTime()) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7);
  return tmp.getFullYear() + "-W" + String(weekNum).padStart(2, "0");
}

/** 팀별 Bar chart + 주별 Line chart를 렌더링한다 */
function renderCharts() {
  const chartSection = document.getElementById("chartSection");
  const chartMessage = document.getElementById("chartMessage");
  const chartRow = chartSection.querySelector(".chart-row");

  // CDN 로드 실패 시 메시지 표시
  if (!isChartAvailable()) {
    chartRow.style.display = "none";
    chartMessage.style.display = "block";
    chartMessage.textContent = "차트를 불러올 수 없습니다";
    return;
  }

  // 빈 데이터 시 메시지 표시
  if (proposals.length === 0) {
    chartRow.style.display = "none";
    chartMessage.style.display = "block";
    chartMessage.textContent = "표시할 데이터가 없습니다";
    return;
  }

  // 정상 상태: 차트 영역 표시, 메시지 숨김
  chartRow.style.display = "";
  chartMessage.style.display = "none";

  // 기존 인스턴스 파괴
  destroyCharts();

  // ── 팀별 막대 차트 데이터 집계 ──
  const teamCounts = {};
  TEAMS.forEach(function(t) { teamCounts[t] = 0; });
  proposals.forEach(function(p) {
    const team = p.assigned_team || "미배정";
    if (teamCounts[team] !== undefined) {
      teamCounts[team]++;
    } else {
      teamCounts[team] = 1;
    }
  });

  // 건수가 0인 팀은 제외하여 가독성 향상
  const teamLabels = [];
  const teamData = [];
  TEAMS.forEach(function(t) {
    if (teamCounts[t] > 0) {
      teamLabels.push(t);
      teamData.push(teamCounts[t]);
    }
  });

  // 막대별 배경색 (선택된 팀은 하이라이트)
  const teamBgColors = teamLabels.map(function(t) {
    return t === chartSelectedTeam ? "#9A8B5E" : "rgba(181, 165, 116, 0.7)";
  });
  const teamBorderColors = teamLabels.map(function(t) {
    return t === chartSelectedTeam ? "#7A6D45" : "#B5A574";
  });
  const teamBorderWidths = teamLabels.map(function(t) {
    return t === chartSelectedTeam ? 2 : 1;
  });

  // 팀별 Bar chart 렌더링
  const teamCtx = document.getElementById("teamChart").getContext("2d");
  teamChartInstance = new Chart(teamCtx, {
    type: "bar",
    data: {
      labels: teamLabels,
      datasets: [{
        label: "제안 건수",
        data: teamData,
        backgroundColor: teamBgColors,
        borderColor: teamBorderColors,
        borderWidth: teamBorderWidths
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      onClick: function(evt, elements) {
        if (elements.length > 0) {
          const idx = elements[0].index;
          const clickedTeam = teamLabels[idx];
          // 같은 막대 다시 클릭하면 필터 해제
          if (chartSelectedTeam === clickedTeam) {
            chartSelectedTeam = null;
          } else {
            chartSelectedTeam = clickedTeam;
          }
          // 차트 하이라이트 갱신 (차트 자체는 다시 그리지 않고 색상만 업데이트)
          updateChartHighlight();
          renderCards();
        }
      },
      plugins: {
        title: { display: true, text: "담당팀별 제안 건수 (클릭하여 필터)", font: { size: 14 } },
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 1 } }
      }
    }
  });

  // ── 주별 선형 차트 데이터 집계 ──
  const weekCounts = {};
  proposals.forEach(function(p) {
    const wk = getISOWeekLabel(p.submitted_date);
    if (wk) {
      weekCounts[wk] = (weekCounts[wk] || 0) + 1;
    }
  });

  // 주 라벨을 시간순 정렬
  const weekLabels = Object.keys(weekCounts).sort();
  const weekData = weekLabels.map(function(w) { return weekCounts[w]; });

  // 주별 Line chart 렌더링
  const weeklyCtx = document.getElementById("weeklyChart").getContext("2d");
  weeklyChartInstance = new Chart(weeklyCtx, {
    type: "line",
    data: {
      labels: weekLabels,
      datasets: [{
        label: "주별 접수 건수",
        data: weekData,
        borderColor: "#B5A574",
        backgroundColor: "rgba(181, 165, 116, 0.15)",
        fill: true,
        tension: 0.3,
        pointBackgroundColor: "#B5A574",
        pointRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: { display: true, text: "주별 접수 현황", font: { size: 14 } },
        legend: { display: false }
      },
      scales: {
        y: { beginAtZero: true, ticks: { stepSize: 1 } }
      }
    }
  });
}

/** 차트 막대 하이라이트를 갱신한다 (차트를 다시 그리지 않고 색상만 업데이트) */
function updateChartHighlight() {
  if (!teamChartInstance) return;
  const labels = teamChartInstance.data.labels;
  const ds = teamChartInstance.data.datasets[0];
  ds.backgroundColor = labels.map(function(t) {
    return t === chartSelectedTeam ? "#9A8B5E" : "rgba(181, 165, 116, 0.7)";
  });
  ds.borderColor = labels.map(function(t) {
    return t === chartSelectedTeam ? "#7A6D45" : "#B5A574";
  });
  ds.borderWidth = labels.map(function(t) {
    return t === chartSelectedTeam ? 2 : 1;
  });
  teamChartInstance.update();
  // 전체 보기 버튼 표시/숨김
  const resetBtn = document.getElementById("chartResetBtn");
  if (resetBtn) {
    resetBtn.style.display = chartSelectedTeam ? "inline-block" : "none";
  }
}

/** 차트 필터를 초기화하고 전체 카드를 표시한다 */
function clearChartFilter() {
  chartSelectedTeam = null;
  updateChartHighlight();
  renderCards();
}

/* ══════════════════════════════════════════
   변경 이력 관리
   ══════════════════════════════════════════ */

// 필드명 한국어 매핑
const FIELD_LABELS = {
  "status": "상태",
  "assigned_team": "담당팀"
};

/** 제안서에 변경 이력을 추가한다 */
function addHistory(proposal, field, oldValue, newValue) {
  if (!proposal.history) proposal.history = [];
  proposal.history.push({
    timestamp: new Date().toISOString(),
    field: field,
    from: oldValue,
    to: newValue,
    by: "MD 담당자"
  });
}

/** 날짜 문자열을 읽기 좋은 형식으로 변환한다 */
function formatTimestamp(isoStr) {
  const d = new Date(isoStr);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return d.getFullYear() + "." + mm + "." + dd + " " + hh + ":" + mi;
}

/** 이력 배열을 타임라인 HTML로 변환한다 */
function buildTimelineHTML(proposal) {
  const history = proposal.history || [];
  if (history.length === 0) {
    return '<p class="timeline-empty">변경 이력이 없습니다.</p>';
  }

  // 최신순 정렬
  const sorted = history.slice().reverse();
  let html = '<ul class="timeline">';
  sorted.forEach(function(h) {
    const label = FIELD_LABELS[h.field] || h.field;
    html += '<li class="timeline-item">';
    html += '<div class="timeline-dot"></div>';
    html += '<div class="timeline-content">';
    html += '<div class="timeline-time">' + formatTimestamp(h.timestamp) + '</div>';
    html += '<div class="timeline-desc">';
    html += '<strong>' + esc(label) + '</strong> ';
    html += '<span class="timeline-from">' + esc(h.from) + '</span>';
    html += ' → ';
    html += '<span class="timeline-to">' + esc(h.to) + '</span>';
    html += '</div>';
    html += '<div class="timeline-by">' + esc(h.by) + '</div>';
    html += '</div>';
    html += '</li>';
  });
  html += '</ul>';
  return html;
}

/* ══════════════════════════════════════════
   상세 모달
   ══════════════════════════════════════════ */

/** 매칭 근거 설명 HTML을 생성한다 */
function buildMatchReasonHTML(result, teamName) {
  const entry = result.scores.find(function(s) { return s.team === teamName; });
  if (!entry || !entry.matchedKeywords || entry.matchedKeywords.length === 0) return "";
  const kwTags = entry.matchedKeywords.map(function(kw) {
    return '<span class="match-kw">' + esc(kw) + '</span>';
  }).join(" ");
  return '<div class="match-reason">' +
    '브랜드 설명에서 ' + kwTags +
    ' 키워드가 <strong>' + esc(teamName) + '</strong>의 주요 키워드와 일치했습니다.' +
    '</div>';
}

/** 2순위 추천 팀 HTML을 생성한다 */
function buildRunnerUpHTML(result) {
  // 1순위 점수 이후 0점이 아닌 다음 팀 찾기
  const topScore = result.scores[0].score;
  const runnerUps = result.scores.filter(function(s) {
    return s.score > 0 && s.score < topScore;
  });
  if (runnerUps.length === 0) return "";
  // 2순위 중 최고 점수 팀만
  const secondScore = runnerUps[0].score;
  const seconds = runnerUps.filter(function(s) { return s.score === secondScore; });
  const names = seconds.map(function(s) {
    const kwStr = s.matchedKeywords.length > 0
      ? ' <span class="match-kw-small">' + s.matchedKeywords.join(" · ") + '</span>'
      : "";
    return esc(s.team) + ' (' + s.score + '점)' + kwStr;
  }).join(", ");
  return '<div class="rec-runner-up">2순위: ' + names + '</div>';
}

/** 추천 결과를 HTML로 생성한다 */
function buildRecommendationHTML(proposal) {
  const result = matchTeam(proposal.category_keyword);
  let html = '<div class="recommendation-area">';

  if (proposal.assigned_team !== "미배정") {
    // 이미 배정된 경우: 현재 팀 표시 + 재추천 버튼
    html += '<div class="rec-current">';
    html += '<span class="rec-label">현재 배정:</span> ';
    html += '<strong>' + esc(proposal.assigned_team) + '</strong>';
    html += ' <button class="btn btn-rec" onclick="showReRecommendation(\'' + proposal.id + '\')">재추천</button>';
    html += '</div>';
    // 현재 배정 팀의 매칭 근거도 표시
    html += buildMatchReasonHTML(result, proposal.assigned_team);
  } else if (result.team === null) {
    // 매칭 실패 (모든 팀 0점)
    html += '<div class="rec-fail">';
    html += '⚠️ 자동 매칭 실패 — 담당팀 드롭다운에서 직접 선택해주세요';
    html += '</div>';
  } else if (result.tied) {
    // 동점: 후보 팀 목록 + 각 팀 선택 버튼
    const topScore = result.scores[0].score;
    const topTeams = result.scores.filter(function(s) { return s.score === topScore; });
    html += '<div class="rec-tied">';
    html += '<div class="rec-label">🎯 후보 팀:</div>';
    html += '<ul class="rec-candidates">';
    topTeams.forEach(function(t) {
      html += '<li>';
      html += '<span>' + esc(t.team) + ' (' + t.score + '점)</span>';
      html += ' <button class="btn btn-rec" onclick="applyTeam(\'' + proposal.id + '\', \'' + t.team + '\')">선택</button>';
      html += '</li>';
      // 각 후보 팀의 매칭 근거
      html += '<li class="rec-reason-row">' + buildMatchReasonHTML(result, t.team) + '</li>';
    });
    html += '</ul>';
    html += '</div>';
    html += buildRunnerUpHTML(result);
  } else {
    // 단일 추천 팀
    html += '<div class="rec-single">';
    html += '<span class="rec-label">🎯 추천:</span> ';
    html += '<strong>' + esc(result.team) + '</strong>';
    html += ' <span class="rec-score">(' + result.scores[0].score + '점)</span>';
    html += ' <button class="btn btn-rec" onclick="applyTeam(\'' + proposal.id + '\', \'' + result.team + '\')">추천 적용</button>';
    html += '</div>';
    // 매칭 근거 표시
    html += buildMatchReasonHTML(result, result.team);
    // 2순위 추천 팀 표시
    html += buildRunnerUpHTML(result);
  }

  html += '</div>';
  return html;
}

/** 추천 팀을 제안서에 적용하고 이력을 기록한다 */
function applyTeam(id, teamName) {
  const p = proposals.find(function(x) { return x.id === id; });
  if (!p) return;
  const oldTeam = p.assigned_team;
  p.assigned_team = teamName;
  if (oldTeam !== teamName) {
    addHistory(p, "assigned_team", oldTeam, teamName);
  }
  render();
  // 모달 내용도 갱신
  openDetail(id);
}

/** 이미 배정된 제안서에 대해 재추천 결과를 표시한다 */
function showReRecommendation(id) {
  const p = proposals.find(function(x) { return x.id === id; });
  if (!p) return;
  const result = matchTeam(p.category_keyword);
  const area = document.querySelector('.recommendation-area');
  if (!area) return;

  let html = '';
  if (result.team === null) {
    html += '<div class="rec-fail">';
    html += '⚠️ 자동 매칭 실패 — 담당팀 드롭다운에서 직접 선택해주세요';
    html += '</div>';
  } else if (result.tied) {
    const topScore = result.scores[0].score;
    const topTeams = result.scores.filter(function(s) { return s.score === topScore; });
    html += '<div class="rec-tied">';
    html += '<div class="rec-label">🎯 후보 팀:</div>';
    html += '<ul class="rec-candidates">';
    topTeams.forEach(function(t) {
      html += '<li>';
      html += '<span>' + esc(t.team) + ' (' + t.score + '점)</span>';
      html += ' <button class="btn btn-rec" onclick="applyTeam(\'' + p.id + '\', \'' + t.team + '\')">선택</button>';
      html += '</li>';
    });
    html += '</ul>';
    html += '</div>';
  } else {
    html += '<div class="rec-single">';
    html += '<span class="rec-label">🎯 추천:</span> ';
    html += '<strong>' + esc(result.team) + '</strong>';
    html += ' <span class="rec-score">(' + result.scores[0].score + '점)</span>';
    html += ' <button class="btn btn-rec" onclick="applyTeam(\'' + p.id + '\', \'' + result.team + '\')">추천 적용</button>';
    html += '</div>';
  }

  area.innerHTML = html;
}

/** 제안서 상세 모달을 열고 추천 결과를 표시한다 */
function openDetail(id) {
  const p = proposals.find(x => x.id === id);
  if (!p) return;
  currentId = id;

  document.getElementById("modalTitle").textContent = p.brand_name;

  const fields = [
    ["제안 ID", p.id],
    ["카테고리 키워드", p.category_keyword],
    ["타깃 고객", p.target_customer],
    ["주요 상품", p.key_products],
    ["희망 매장", p.desired_store],
    ["입점 형태", p.desired_format],
    ["제출일", p.submitted_date],
  ];

  // 상세 필드 + 추천 영역
  let bodyHTML = fields.map(([label, value]) => `
    <div class="detail-row">
      <div class="detail-label">${label}</div>
      <div class="detail-value">${esc(value)}</div>
    </div>
  `).join("");

  bodyHTML += buildRecommendationHTML(p);

  // 변경 이력 타임라인
  bodyHTML += '<div class="history-section">';
  bodyHTML += '<div class="history-header">📋 변경 이력</div>';
  bodyHTML += '<div id="historyTimeline">' + buildTimelineHTML(p) + '</div>';
  bodyHTML += '</div>';

  document.getElementById("modalBody").innerHTML = bodyHTML;

  const statusOptions = STATUSES.map(s =>
    `<option value="${s}" ${p.status === s ? "selected" : ""}>${s}</option>`
  ).join("");
  const teamOptions = TEAMS.map(t =>
    `<option value="${t}" ${p.assigned_team === t ? "selected" : ""}>${t}</option>`
  ).join("");

  document.getElementById("modalActions").innerHTML = `
    <label class="modal-actions-label">상태
      <select id="modalStatus" class="modal-actions-select" onchange="updateField('status', this.value)">${statusOptions}</select>
    </label>
    <label class="modal-actions-label">담당팀
      <select id="modalTeam" class="modal-actions-select" onchange="updateField('assigned_team', this.value)">${teamOptions}</select>
    </label>
  `;

  document.getElementById("overlay").classList.add("open");
}

function closeDetail() {
  document.getElementById("overlay").classList.remove("open");
  currentId = null;
}

/** 모달에서 필드 값을 변경하고 시각 피드백을 표시한다 */
function updateField(field, value) {
  const p = proposals.find(x => x.id === currentId);
  if (!p) return;
  const oldValue = p[field];
  // 값이 동일하면 무시
  if (oldValue === value) return;
  p[field] = value;

  // 변경 이력 기록
  addHistory(p, field, oldValue, value);

  render();

  // 변경된 카드에 시각 피드백 애니메이션 적용
  const card = document.querySelector('.card[onclick*="' + currentId + '"]');
  if (card) {
    card.classList.add("card-pulse");
    // 상태 변경 시 뱃지에 팝 효과 추가
    if (field === "status") {
      const badge = card.querySelector(".badge");
      if (badge) badge.classList.add("badge-pop");
    }
    // 애니메이션 종료 후 클래스 제거
    setTimeout(function() {
      card.classList.remove("card-pulse");
      const b = card.querySelector(".badge");
      if (b) b.classList.remove("badge-pop");
    }, 600);
  }

  // 모달 내 타임라인도 갱신
  const timelineEl = document.getElementById("historyTimeline");
  if (timelineEl) {
    timelineEl.innerHTML = buildTimelineHTML(p);
  }
}

/* ══════════════════════════════════════════
   샘플 제안서 추가 (Sample_Generator)
   ══════════════════════════════════════════ */

/** SAMPLE_BRANDS에서 미등록 브랜드 1건을 랜덤으로 proposals에 추가한다 */
function addSampleProposal() {
  // 현재 proposals에 없는 브랜드 필터링 (id 기준)
  const existingIds = new Set(proposals.map(function(p) { return p.id; }));
  const candidates = SAMPLE_BRANDS.filter(function(b) { return !existingIds.has(b.id); });

  // 후보가 없으면 알림 후 종료
  if (candidates.length === 0) {
    alert("추가할 수 있는 샘플이 더 이상 없습니다");
    return;
  }

  // 각 후보의 추천 카테고리(팀)를 미리 계산
  const candidatesWithTeam = candidates.map(function(b) {
    const result = matchTeam(b.category_keyword);
    return { brand: b, team: result.team || "미배정" };
  });

  // 현재 proposals의 카테고리(추천 팀)별 건수 집계
  const teamCounts = {};
  proposals.forEach(function(p) {
    const team = p.assigned_team || "미배정";
    teamCounts[team] = (teamCounts[team] || 0) + 1;
  });

  // 후보들이 속한 카테고리별 현재 건수 확인, 최소 건수 찾기
  let minCount = Infinity;
  candidatesWithTeam.forEach(function(c) {
    const count = teamCounts[c.team] || 0;
    if (count < minCount) minCount = count;
  });

  // 최소 건수 카테고리에 속하는 후보만 필터링
  const priorityCandidates = candidatesWithTeam.filter(function(c) {
    return (teamCounts[c.team] || 0) === minCount;
  });

  // 필터링된 후보 중 랜덤 1건 선택
  const pick = priorityCandidates[Math.floor(Math.random() * priorityCandidates.length)].brand;

  // 제안서 객체 생성 — matchTeam으로 추천된 팀을 자동 배정
  const recommended = matchTeam(pick.category_keyword);
  const assignedTeam = (recommended.team && !recommended.tied) ? recommended.team : "미배정";

  const newProposal = {
    id: pick.id,
    brand_name: pick.brand_name,
    category_keyword: pick.category_keyword,
    target_customer: pick.target_customer,
    key_products: pick.key_products,
    desired_store: pick.desired_store,
    desired_format: pick.desired_format,
    submitted_date: pick.submitted_date,
    status: "접수",
    assigned_team: assignedTeam
  };

  proposals.push(newProposal);
  render();
}

/* ══════════════════════════════════════════
   이벤트 바인딩
   ══════════════════════════════════════════ */

// 검색 & 필터
document.getElementById("searchInput").addEventListener("input", render);
document.getElementById("statusFilter").addEventListener("change", render);
document.getElementById("teamFilter").addEventListener("change", render);

// CSV 불러오기
document.getElementById("csvInput").addEventListener("change", function(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    const rows = parseCSV(ev.target.result);
    if (rows.length === 0) {
      alert("CSV 파일을 파싱할 수 없습니다. 형식을 확인해주세요.");
      return;
    }
    // 기존 ID와 중복되지 않는 항목만 추가
    const existingIds = new Set(proposals.map(p => p.id));
    let added = 0;
    rows.forEach(r => {
      if (!existingIds.has(r.id)) {
        proposals.push(r);
        added++;
      }
    });
    alert(`CSV에서 ${rows.length}건 읽음, ${added}건 새로 추가됨`);
    render();
  };
  reader.readAsText(file, "UTF-8");
  // 같은 파일 다시 선택 가능하도록 초기화
  e.target.value = "";
});

// 차트 토글 버튼 (열림/닫힘 상태 표시)
document.getElementById("chartToggleBtn").addEventListener("click", function() {
  const section = document.getElementById("chartSection");
  const btn = document.getElementById("chartToggleBtn");
  if (section.style.display === "none") {
    section.style.display = "";
    btn.textContent = "📊 차트 닫기";
    btn.classList.add("chart-toggle-active");
    renderCharts();
  } else {
    section.style.display = "none";
    btn.textContent = "📊 차트";
    btn.classList.remove("chart-toggle-active");
    destroyCharts();
  }
});

// 샘플 추가 버튼
document.getElementById("sampleBtn").addEventListener("click", addSampleProposal);

// 엑셀(CSV) 다운로드 — 현재 필터링된 제안서를 BOM 포함 UTF-8 CSV로 내보낸다
document.getElementById("exportBtn").addEventListener("click", function() {
  const filtered = getFiltered();
  if (filtered.length === 0) {
    alert("다운로드할 제안서가 없습니다. 필터를 확인해주세요.");
    return;
  }

  // CSV 헤더
  const headers = ["id", "brand_name", "category_keyword", "target_customer", "key_products", "desired_store", "desired_format", "submitted_date", "status", "assigned_team"];
  const headerLabels = ["제안ID", "브랜드명", "카테고리키워드", "타깃고객", "주요상품", "희망매장", "입점형태", "제출일", "상태", "담당팀"];

  /** CSV 셀 값을 이스케이프한다 (쉼표·줄바꿈·따옴표 포함 시 따옴표로 감싼다) */
  function csvEscape(val) {
    const str = String(val || "");
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  // CSV 본문 생성
  let csv = headerLabels.map(csvEscape).join(",") + "\n";
  filtered.forEach(function(p) {
    const row = headers.map(function(h) { return csvEscape(p[h]); });
    csv += row.join(",") + "\n";
  });

  // BOM 추가 (한글 깨짐 방지)
  const bom = "\uFEFF";
  const blob = new Blob([bom + csv], { type: "text/csv;charset=utf-8;" });

  // 파일명: 롯데_제안서_YYYY-MM-DD.csv
  const now = new Date();
  const dateStr = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, "0") + "-" + String(now.getDate()).padStart(2, "0");
  const filename = "롯데_제안서_" + dateStr + ".csv";

  // 다운로드 트리거
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
});

// 초기화 — localStorage 삭제 + proposals를 DEFAULT_DATA로 복원 (요구사항 5.4)
document.getElementById("resetBtn").addEventListener("click", function() {
  if (confirm("정말 초기화하시겠습니까? 저장된 데이터가 모두 삭제됩니다.")) {
    clearStorage();
    proposals = JSON.parse(JSON.stringify(DEFAULT_DATA));
    document.getElementById("searchInput").value = "";
    document.getElementById("statusFilter").value = "전체";
    document.getElementById("teamFilter").value = "전체";
    // 기존 차트 인스턴스를 파괴하여 초기 상태로 되돌린다
    destroyCharts();
    render();
  }
});

// 모달 닫기
document.getElementById("modalClose").addEventListener("click", closeDetail);
document.getElementById("overlay").addEventListener("click", function(e) {
  if (e.target === this) closeDetail();
});
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") closeDetail();
});

// 카드 키보드 접근성 (Enter로 열기)
document.getElementById("cardGrid").addEventListener("keydown", function(e) {
  if (e.key === "Enter" && e.target.classList.contains("card")) {
    e.target.click();
  }
});

/* ══════════════════════════════════════════
   다크모드 토글
   ══════════════════════════════════════════ */

const THEME_KEY = "lotte_theme";

/** 저장된 테마를 적용하고 버튼 아이콘을 갱신한다 */
function applyTheme(theme) {
  const btn = document.getElementById("themeToggleBtn");
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
    if (btn) btn.textContent = "☀️";
  } else {
    document.documentElement.classList.remove("dark");
    if (btn) btn.textContent = "🌙";
  }
}

// 초기 테마 적용 (localStorage 우선, 없으면 시스템 설정 참조)
(function() {
  const stored = localStorage.getItem(THEME_KEY);
  if (stored) {
    applyTheme(stored);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  }
})();

// 토글 버튼 이벤트
document.getElementById("themeToggleBtn").addEventListener("click", function() {
  const isDark = document.documentElement.classList.contains("dark");
  const next = isDark ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem(THEME_KEY, next);
});

/* ══════════════════════════════════════════
   초기화 — localStorage 우선, 없으면 DEFAULT_DATA
   ══════════════════════════════════════════ */
const saved = loadFromStorage();
if (saved) {
  proposals = saved;
  restoreSaveStatus();
} else {
  proposals = JSON.parse(JSON.stringify(DEFAULT_DATA));
}
render();

/* ══════════════════════════════════════════
   AI 매칭 도우미 (챗봇 UI)
   ══════════════════════════════════════════ */

/** 챗봇 패널 열기/닫기를 토글한다 */
document.getElementById("chatbotToggle").addEventListener("click", function() {
  const body = document.getElementById("chatbotBody");
  const arrow = document.getElementById("chatbotArrow");
  if (body.style.display === "none") {
    body.style.display = "";
    arrow.classList.add("open");
  } else {
    body.style.display = "none";
    arrow.classList.remove("open");
  }
});

/** 입력된 브랜드 설명을 matchTeam()으로 분석하고 결과를 표시한다 */
document.getElementById("chatbotAnalyzeBtn").addEventListener("click", function() {
  const input = document.getElementById("chatbotInput").value.trim();
  const resultEl = document.getElementById("chatbotResult");

  if (!input) {
    resultEl.innerHTML = '<div class="chatbot-result-fail">브랜드 설명을 입력해주세요.</div>';
    return;
  }

  const result = matchTeam(input);

  // 매칭 실패 (모든 팀 0점)
  if (result.team === null) {
    resultEl.innerHTML = '<div class="chatbot-result-fail">⚠️ 매칭 실패 — 입력된 설명에서 매칭 키워드를 찾지 못했습니다.<br>좀 더 구체적인 브랜드 특징을 입력해보세요.</div>';
    return;
  }

  // 최고 점수 팀 목록 (동점 포함)
  const topScore = result.scores[0].score;
  const topTeams = result.scores.filter(function(s) { return s.score === topScore; });

  let html = '';

  if (result.tied) {
    // 동점: 여러 후보 팀 표시
    html += '<div class="chatbot-result-card">';
    html += '<div class="result-team">🎯 후보 팀 (동점 ' + topScore + '점)</div>';
    topTeams.forEach(function(t) {
      html += '<div style="margin-bottom:8px;">';
      html += '<strong>' + esc(t.team) + '</strong>';
      if (t.matchedKeywords && t.matchedKeywords.length > 0) {
        html += '<div class="result-keywords">';
        t.matchedKeywords.forEach(function(kw) {
          html += '<span class="match-kw">' + esc(kw) + '</span>';
        });
        html += '</div>';
      }
      html += '</div>';
    });
    html += '</div>';
  } else {
    // 단일 추천 팀
    const top = result.scores[0];
    html += '<div class="chatbot-result-card">';
    html += '<div class="result-team">🎯 추천 팀: ' + esc(top.team) + '</div>';
    html += '<div class="result-score">매칭 점수: ' + top.score + '점</div>';
    if (top.matchedKeywords && top.matchedKeywords.length > 0) {
      html += '<div class="result-keywords">';
      top.matchedKeywords.forEach(function(kw) {
        html += '<span class="match-kw">' + esc(kw) + '</span>';
      });
      html += '</div>';
    }
    // 2순위 팀 표시
    const runnerUps = result.scores.filter(function(s) { return s.score > 0 && s.score < topScore; });
    if (runnerUps.length > 0) {
      const second = runnerUps[0];
      html += '<div class="result-runner-up">2순위: ' + esc(second.team) + ' (' + second.score + '점)';
      if (second.matchedKeywords && second.matchedKeywords.length > 0) {
        html += ' — ' + second.matchedKeywords.join(', ');
      }
      html += '</div>';
    }
    html += '</div>';
  }

  resultEl.innerHTML = html;
});

/** 챗봇 입력과 결과를 초기화한다 */
document.getElementById("chatbotClearBtn").addEventListener("click", function() {
  document.getElementById("chatbotInput").value = "";
  document.getElementById("chatbotResult").innerHTML = "";
});
