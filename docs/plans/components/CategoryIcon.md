---
kind: component
component: CategoryIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=452-5934
facts_complete: true
open_questions: 0
---

# CategoryIcon 컴포넌트 구현 계획

## 1. 요청과 적용 규칙

- 요청: Figma "Icon sets" (452:5934)의 10개 카테고리 아이콘을 `my-assets/icons/`의 SVG 파일에서 구현. 기존 Icon 컴포넌트(add/close/search)와 6개의 Button Icon 자산은 변경하지 않음.
- Figma 파일·노드·조회 시점: Ynmq1VOvQbzdeHBGMW0btS / 452:5934 / 2026-11-28 pre-analysis / cached
- facts 파일: `node_modules/.cache/ds-figma/facts-Ynmq1VOvQbzdeHBGMW0btS-452-5934.md`
- 기준: `src/components/Icon/` (기존 Icon), `src/tokens/tokens.css`

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma "Icon sets" — 10 accommodation category variants | 카테고리 선택 시각 아이콘. 기존 Icon(유틸리티)과 분리 | 확정 — CategoryIcon으로 별도 컴포넌트 |
| 누를 수 있는 영역 | Figma에 클릭 동작 지정 없음 | Icon 자체는 버튼이 아님. 클릭은 부모가 소유 | 확정 — 카테고리 필터 시각, 부모가 인터랙션 소유 |
| 클릭/선택/열림 동작 | 없음 | 없음. 부모 컨테이너가 선택/필터링 소유 | 확정 — 동작 없음 |
| 키보드·포커스 범위 | 없음 | SVG에 focusable=false, tabIndex 없음. 장식은 aria-hidden | 확정 — focusable=false, tabIndex 없음 |
| disabled 동작 | 없음 | disabled prop 없음. 부모가 상태 소유 | 확정 — disabled prop 없음 |

## 3. 기존 부품과 변경 범위

- 기존 `src/components/Icon/`은 3개 utility 아이콘(add/close/search), viewBox 0 0 16 16 고정. name/size/tone/decorative/label API 보유.
- 새 카테고리 아이콘은 viewBox가 27×32 ~ 39×39로 다양하고 path 구조가 복잡함. 같은 컴포넌트에 병합하면 Icon의 viewBox 고정 계약이 깨짐.
- **별도 컴포넌트 `CategoryIcon`** 생성. 기존 Icon은 변경하지 않음.
- 변경할 파일:
  - (신규) `src/components/CategoryIcon/CategoryIcon.tsx`
  - (신규) `src/components/CategoryIcon/CategoryIcon.css`
  - (신규) `src/components/CategoryIcon/CategoryIcon.stories.tsx`
  - (신규) `src/components/CategoryIcon/index.ts`

## 4. Nested parts

- Nested instances 없음. Figma pre-analysis에서 각 variant는 독립 SVG paths로 구성.
- imgGroup1 (36×36 circle with plus sign, "All" variant의 배경 요소)은 각 variant에 공통으로 등장하지만 student SVG에 직접 포함되어 있음. 별도 kit 부품으로 import하지 않음.
- Confirmed absence of nested instances: 각 variant의 SVG는 student asset 파일에서 전체 geometry로 제공.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 크기 | 읽기 근거 | 적용 영역 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|
| 477:12051 Service icon=city | 39×39 | facts file read | root SVG | city paths | name="city" | 사실 확인 |
| 452:5931 Service icon=New Hotel | 24.37×30 | facts file read | root SVG | new-hotel paths | name="new-hotel" | 사실 확인 |
| 452:5930 Service icon=Beach | 39×39 | facts file read | root SVG | beach paths | name="beach" | 사실 확인 |
| 452:5932 Service icon=Mountain | 32.5×29.25 | facts file read | root SVG | mountain paths | name="mountain" | 사실 확인 |
| 452:5933 Service icon=Family Friendly | 32.5×30.875 | facts file read | root SVG | family-friendly paths | name="family-friendly" | 사실 확인 |
| 477:12019 Service icon=pet | 39×39 | facts file read | root SVG | pet paths | name="pet" | 사실 확인 |
| 477:12032 Service icon=country side | 39×39 | facts file read | root SVG | country-side paths | name="country-side" | 사실 확인 |
| 477:12042 Service icon=historical | 39×39 | facts file read | root SVG | historical paths | name="historical" | 사실 확인 |
| 477:12059 Service icon=artistic | 39×39 | facts file read | root SVG | artistic paths | name="artistic" | 사실 확인 |
| 452:5929 Service icon=All | 36×36 | facts file read | root SVG | all paths | name="all" | 사실 확인 |

- Focus 링: 없음 (아이콘 자체). 부모가 소유.
- Figma에 없는 상태: hover/active/disabled — 없음. 정적 시각 요소.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값 | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 |
|---|---|---|---|---|---|
| stroke (all variants) | black (RGB 0,0,0), alpha 1 | shade-02 | --color-text (추천) | currentColor → 부모 색 상속 | AI 제안 — 확인 필요 |
| stroke-width | 2 | 해당 없음 | --border-width-thick (2px) | 2 (viewBox units) | Figma 값과 일치 |
| stroke-linecap | round | 해당 없음 | 해당 없음 | round | Figma 값 보존 |
| stroke-linejoin | round | 해당 없음 | 해당 없음 | round | Figma 값 보존 |
| fill | none | 해당 없음 | 해당 없음 | none | Figma 값 보존 |

- 모든 variant가 동일한 stroke 값(black, width 2, round). 색 차이는 없음.
- AI 제안: stroke를 `currentColor`로 설정. 기존 Icon 패턴과 동일. 기본 톤은 `inherit`(부모 색 상속).

## 7. 원본 아이콘·asset

| asset / 파일 | 원본 경로 | viewBox | paths | stroke | 나타나는 상태 | 확인 여부 |
|---|---|---|---|---|---|---|
| city | my-assets/icons/Service icon=city.svg | 0 0 39 39 | 5 | black/2/round | city | 확인 |
| new-hotel | my-assets/icons/Service icon=New Hotel.svg | 0 0 27 32 | 10 | black/2/round | new-hotel | 확인 |
| beach | my-assets/icons/Service icon=Beach.svg | 0 0 39 39 | 3 | black/2/round | beach | 확인 |
| mountain | my-assets/icons/Service icon=Mountain.svg | 0 0 35 32 | 1 | black/2/round | mountain | 확인 |
| family-friendly | my-assets/icons/Service icon=Family Friendly.svg | 0 0 35 33 | 6 | black/2/round | family-friendly | 확인 |
| pet | my-assets/icons/Service icon=pet.svg | 0 0 39 39 | 4 | black/2/round | pet | 확인 |
| country-side | my-assets/icons/Service icon=country side.svg | 0 0 39 39 | 9 | black/2/round | country-side | 확인 |
| historical | my-assets/icons/Service icon=historical.svg | 0 0 39 39 | 6 | black/2/round | historical | 확인 |
| artistic | my-assets/icons/Service icon=artistic.svg | 0 0 39 39 | 4 | black/2/round | artistic | 확인 |
| all | my-assets/icons/Service icon=All.svg | 0 0 36 36 | 4 | black/2/round | all | 확인 |

- 모든 SVG: fill="none", xmlns 포함. `stroke="black"` → `stroke="currentColor"`로 변환 예정 (AI 제안, 확인 필요).
- geometry 변환 없음: 원본 path d, 좌표, viewBox 그대로 사용.

## 8. 공개 API와 실제 기능

| prop | 근거 | 기본값·허용값 | 실제 동작 | 사용자 확정 |
|---|---|---|---|---|
| name | Figma variant 10개 | 필수; 10개 카테고리 | 해당 SVG 렌더 | 확정 — CategoryIcon, native viewBox, currentColor, category filter, no visible label |
| size | Figma base 39×39 | md (39px) | CSS width/height | 확정 |
| className | Figma 클래스 전달 | optional | root className | 확정 |
| decorative | 기존 Icon 패턴 | true | aria-hidden 처리 | 확정 |
| label | decorative=false 시 | optional | aria-label | 확정 — visible label 없음, aria-label만 |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목 | 선택지 / 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 컴포넌트 이름 | `CategoryIcon`(추천) / `ServiceIcon` / `IconCategory` | CategoryIcon (chosen in chat) | 해결 |
| Q-02 | SVG viewBox 처리 | 네이티브 viewBox 유지 (추천) / 39×39 정규화 | Keep native viewBox (chosen in chat) | 해결 |
| Q-03 | stroke 색상 | `currentColor` (추천) / `"black"` 고정 | currentColor (chosen in chat) | 해결 |
| Q-04 | 용도 | 카테고리 필터 (추천) / 단순 데코레이션 | Category filter (chosen in chat) | 해결 |
| Q-05 | label 표시 | visible label 없음 (추천) / 텍스트 label 포함 | No visible label (chosen in chat) | 해결 |

## 10. 검증 계획

| 확인 대상 | 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태 | 10개 아이콘 모두 정확한 geometry로 렌더 | computed style, DOM inspection | 미실행 |
| 모든 variant | name별 정확한 SVG paths | DOM path count/d 확인 | 미실행 |
| 크기 | CSS size prop 적용 확인 | computed width/height | 미실행 |
| 색 | currentColor 상속 확인 | computed color 비교 | 미실행 |
| 접근성 | decorative aria-hidden, meaningful label | aria attributes 확인 | 미실행 |
| 기존 Icon 무관 | 기존 Icon 3개 변경 없음 | file content 확인 | 미실행 |
| Button Icon 무관 | 6개 Button Icon 변경 없음 | file content 확인 | 미실행 |

필수 명령: `pnpm ai:check CategoryIcon`, `pnpm ai:verify CategoryIcon`, `pnpm typecheck`, `pnpm ds:guard`

## 11. 사용자 검토

- 계획 revision 1, 사용자 승인 대기
- 5개 질문 모두 open
