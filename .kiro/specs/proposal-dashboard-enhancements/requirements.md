# 요구사항 문서

## 소개

롯데백화점 MD 입점 제안 관리 대시보드에 3가지 기능을 추가한다: (1) 제안서의 `category_keyword` 필드를 기반으로 담당팀을 자동 추천하는 키워드 매칭 기능, (2) 카테고리별·주별 접수 현황을 시각화하는 차트 대시보드, (3) `sample_brands.md`에 정의된 30개 브랜드 중 미등록 브랜드를 랜덤으로 추가하는 "샘플 추가" 버튼. 기존 순수 HTML/CSS/JS 아키텍처를 유지하며 프레임워크를 도입하지 않는다.

## 용어 정의

- **Dashboard**: `index.html`, `js/app.js`, `css/style.css`로 구성된 롯데백화점 MD 입점 제안 관리 웹 애플리케이션
- **Matcher**: Dashboard 내에서 `category_keyword` 텍스트와 팀별 매칭 키워드를 비교하여 담당팀을 추천하는 로직 모듈
- **Chart_View**: 카테고리별·주별 접수 현황을 시각적 차트로 표시하는 대시보드 영역
- **Sample_Generator**: `sample_brands.md`에 정의된 브랜드 데이터를 기반으로 가짜 제안서를 생성하여 proposals 배열에 추가하는 기능 모듈
- **proposals**: 메모리 내 제안서 데이터 배열 (Dashboard의 핵심 데이터 저장소)
- **category_keyword**: 제안서 CSV의 브랜드 특징 설명 칼럼 (자유 텍스트 형식)
- **TEAMS**: Dashboard에 정의된 담당팀 상수 배열 (`["미배정", "델리&베이커리팀", "식품MD팀", "레스토랑팀", "영패션팀", "스포츠&골프팀", "여성패션팀"]`)
- **TEAM_KEYWORDS**: 각 팀에 매핑된 매칭 키워드 목록 (`lotte_category_catalog.md` 기반)
- **SAMPLE_BRANDS**: `sample_brands.md`에 정의된 30개 브랜드 데이터 목록

---

## 요구사항

### 요구사항 1: 담당팀 자동 추천 — 키워드 매칭 엔진

**사용자 스토리:** MD 담당자로서, 제안서의 카테고리 키워드를 보고 담당팀을 자동으로 추천받고 싶다. 그래야 수동 배정 시간을 줄이고 정확한 팀에 빠르게 연결할 수 있다.

#### 인수 조건

1. THE Matcher SHALL 각 팀에 대해 `lotte_category_catalog.md`에 정의된 매칭 키워드 목록을 TEAM_KEYWORDS 매핑으로 보유한다.
2. WHEN 제안서의 `category_keyword` 텍스트가 주어지면, THE Matcher SHALL 각 팀의 매칭 키워드가 해당 텍스트에 등장하는 횟수를 계산하여 점수를 산출한다.
3. WHEN 키워드 매칭 점수가 산출되면, THE Matcher SHALL 가장 높은 점수를 받은 팀을 1순위 추천 팀으로 반환한다.
4. WHEN 두 개 이상의 팀이 동일한 최고 점수를 가지면, THE Matcher SHALL 해당 팀 목록을 모두 반환하여 MD가 직접 선택할 수 있도록 한다.
5. WHEN 모든 팀의 매칭 점수가 0점이면, THE Matcher SHALL "매칭 실패 — 직접 지정 필요" 메시지를 반환한다.
6. THE Matcher SHALL 키워드 비교 시 대소문자를 구분하지 않는다.

---

### 요구사항 2: 담당팀 자동 추천 — UI 통합

**사용자 스토리:** MD 담당자로서, 제안서 상세 모달에서 추천 팀을 확인하고 한 번의 클릭으로 배정하고 싶다. 그래야 추천 결과를 즉시 반영할 수 있다.

#### 인수 조건

1. WHEN 제안서 상세 모달이 열리면, THE Dashboard SHALL Matcher를 호출하여 추천 팀 결과를 모달 내 "추천 팀" 영역에 표시한다.
2. WHEN 추천 팀이 1개인 경우, THE Dashboard SHALL 해당 팀명과 매칭 점수를 표시하고 "추천 적용" 버튼을 제공한다.
3. WHEN 추천 팀이 2개 이상인 경우 (동점), THE Dashboard SHALL 모든 후보 팀을 목록으로 표시하고 각 팀 옆에 "선택" 버튼을 제공한다.
4. WHEN 사용자가 "추천 적용" 또는 "선택" 버튼을 클릭하면, THE Dashboard SHALL 해당 제안서의 `assigned_team` 필드를 선택된 팀으로 업데이트하고 카드 목록을 다시 렌더링한다.
5. WHEN Matcher가 "매칭 실패" 결과를 반환하면, THE Dashboard SHALL "자동 매칭 실패 — 담당팀 드롭다운에서 직접 선택해주세요" 안내 메시지를 표시한다.
6. WHILE 제안서의 `assigned_team`이 "미배정"이 아닌 경우, THE Dashboard SHALL 추천 영역에 현재 배정된 팀을 표시하되 "재추천" 버튼을 함께 제공한다.

---

### 요구사항 3: 카테고리별·주별 접수 현황 차트

**사용자 스토리:** MD 담당자로서, 카테고리(담당팀)별·주별 접수 현황을 차트로 한눈에 보고 싶다. 그래야 접수 트렌드를 파악하고 리소스를 효율적으로 배분할 수 있다.

#### 인수 조건

1. THE Dashboard SHALL 카드 그리드 상단에 차트 대시보드 영역(Chart_View)을 배치하고, 토글 버튼으로 표시/숨김을 전환할 수 있도록 한다.
2. WHEN Chart_View가 표시되면, THE Dashboard SHALL proposals 배열의 데이터를 기반으로 담당팀별 제안서 건수를 막대 차트(bar chart)로 렌더링한다.
3. WHEN Chart_View가 표시되면, THE Dashboard SHALL proposals 배열의 `submitted_date`를 주 단위로 그룹화하여 주별 접수 건수를 선형 차트(line chart) 또는 막대 차트로 렌더링한다.
4. WHEN proposals 배열의 데이터가 변경되면 (CSV 업로드, 샘플 추가, 상태 변경 등), THE Chart_View SHALL 차트를 자동으로 다시 렌더링한다.
5. THE Chart_View SHALL 순수 HTML Canvas 또는 경량 차트 라이브러리(예: Chart.js CDN)를 사용하여 구현하며, 빌드 도구 없이 동작한다.
6. WHEN proposals 배열이 비어 있으면, THE Chart_View SHALL "표시할 데이터가 없습니다" 메시지를 차트 영역에 표시한다.

---

### 요구사항 4: 샘플 제안서 추가 버튼

**사용자 스토리:** MD 담당자로서, 테스트 목적으로 가짜 제안서를 빠르게 추가하고 싶다. 그래야 다양한 데이터로 대시보드 기능을 검증할 수 있다.

#### 인수 조건

1. THE Dashboard SHALL 툴바 영역에 "🎲 샘플 추가" 버튼을 배치한다.
2. WHEN 사용자가 "샘플 추가" 버튼을 클릭하면, THE Sample_Generator SHALL SAMPLE_BRANDS 목록에서 현재 proposals 배열에 존재하지 않는 브랜드 1건을 랜덤으로 선택한다.
3. WHEN 랜덤 선택된 브랜드가 있으면, THE Sample_Generator SHALL 해당 브랜드 데이터를 제안서 객체로 변환하여 proposals 배열에 추가하고, 상태를 "접수", 담당팀을 "미배정"으로 설정한다.
4. WHEN 새 제안서가 proposals 배열에 추가되면, THE Dashboard SHALL 카드 목록, 통계 칩, Chart_View를 모두 다시 렌더링한다.
5. WHEN SAMPLE_BRANDS 목록의 모든 브랜드가 이미 proposals 배열에 존재하면, THE Sample_Generator SHALL "추가할 수 있는 샘플이 더 이상 없습니다" 알림을 표시한다.
6. THE Sample_Generator SHALL SAMPLE_BRANDS 데이터를 `js/app.js` 내 상수 배열로 하드코딩하여 외부 파일 로드 없이 동작한다.

---

### 요구사항 5: 기존 기능과의 호환성

**사용자 스토리:** MD 담당자로서, 새 기능이 추가되더라도 기존 CSV 업로드, 검색, 필터, 모달 기능이 정상 동작하길 원한다. 그래야 업무 연속성이 보장된다.

#### 인수 조건

1. THE Dashboard SHALL 기존 CSV 파서, 카드 렌더링, 검색/필터, 상세 모달 기능을 변경 없이 유지한다.
2. THE Dashboard SHALL 기존 TEAMS 상수와 STATUSES 상수를 변경하지 않는다.
3. THE Dashboard SHALL 순수 HTML/CSS/JS 아키텍처를 유지하며, 빌드 도구나 프레임워크를 도입하지 않는다.
4. WHEN 초기화 버튼이 클릭되면, THE Dashboard SHALL proposals 배열을 DEFAULT_DATA로 복원하고 Chart_View도 초기 상태로 다시 렌더링한다.
5. IF 차트 라이브러리 CDN 로드에 실패하면, THEN THE Dashboard SHALL 차트 영역에 "차트를 불러올 수 없습니다" 메시지를 표시하되, 나머지 기능은 정상 동작한다.
