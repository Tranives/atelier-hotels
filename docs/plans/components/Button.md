---
kind: component
component: Button
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=238-2153&m=dev
scope_nodes: [238:2164, 238:2166, 238:2154, 238:2156, 238:2160, 238:2162, 238:2180, 238:2183, 238:2186, 238:2158]
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

Scope: the Figma set "Primary Buttons" (node 238:2153) is the `variant="primary"` case of the kit's existing `Button`. Only that variant's look and its state rules change. `secondary`, `outline`, `tertiary`, the existing props and their stories stay as they are. The two `State=Loading` variants are excluded through `scope_nodes` (student's choice, Q-04).

## 1. 요청과 적용 규칙

- 요청한 작업: implement the Figma "Primary Buttons" design as the `variant="primary"` appearance of the existing kit `Button` — Default, Hover, Pressed, Focus and Disabled at the two Figma sizes, with the kit-converted gradient tokens.
- 읽은 공통 규칙: `docs/ai/work-card.md` v1 (§§0-7) and `docs/ai-component-workflow.md` v1.0 (§§1-5). Applied rule IDs: R01 (value **and** role for every color, no near colors), R02 (states described by difference and event, no state props for hover/press/focus), R03 (no invented icons), R04 (real button behavior, native disabled, Tab focus), R05 (reuse the existing Button, no copy), R06 (real Storybook render, measured), R08 (no new or duplicate tokens), R09 (reused the hook's cached read; no repeated whole-file dumps). `docs/ai-design-system-spec.md` was **not** read in this session; instead the kit's own enforcement code was read: `scripts/lib/guard.mjs` (G1-G16), `scripts/ai-check.mjs` (px-literal, `ds-*` class, `data-testid`, disabled pass-through, play-name checks), `scripts/lib/token-plan.mjs`, `scripts/lib/component-plan.mjs` (plan readiness, scope_nodes, Nested parts).
- Figma 파일·노드·조회 시점·캐시 여부: file `Ynmq1VOvQbzdeHBGMW0btS`, node `238:2153` ("Primary Buttons", base 520×47), read 2026-11-19 by the prompt hook from Figma Desktop. Facts used: `node_modules/.cache/ds-figma/facts-Ynmq1VOvQbzdeHBGMW0btS-238-2153.md` plus the named per-variant files `-238-2154/-2156/-2158/-2160/-2162/-2166/-2168/-2174/-2180/-2183/-2186.tsx`. `pnpm ds:figma "<node link>"` was run by the AI on 2026-11-19 from that cached read (0 Figma calls): Added `Body Copy/16pt Semibold` and `Body Copy/13pt Semibold`, Changed none, Kept 17, and it converted six gradient fills into `--gradient-primary-buttons-1…6`. The approved color roles were untouched ("Your approved roles stay").
- 대상 코드·토큰 기준 버전: `src/components/Button/{Button.tsx,Button.css,Button.stories.tsx,Button.figma.tsx,index.ts}` as read this session (catalog versions for Button: codeHash `c08f05ff…`, cssHash `d0b00eb6…`, `Status: starter`). Tokens: `src/tokens/tokens.css` after the approved `docs/plans/tokens.md` revision 1 plus the gradient import (primitive 20 · layout 45 · semantic 16).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | `src/docs/CATALOG.md` → Button: "A button that runs the main action. Use only one Primary button per screen."; `Button.tsx` renders a native `<button type="button">` with `data-testid="ds-button"` | The role does not change; this plan changes the primary variant's visual contract only | confirmed (Q-01…Q-05 change no behavior) |
| 누를 수 있는 영역 | 238:2164 (520×47) and 238:2166 (91×48): one root frame with the label centered inside it; no separate hit layer | The whole `<button>` box is the click target, as today | confirmed |
| 클릭/선택/열림 동작 | `Button.tsx` spreads `...rest` onto `<button>`; `type` defaults to `"button"`; the existing `Primary` story asserts `onClick` called once | Click behavior is unchanged. Nothing in this set opens a menu or selects a value, so no such semantics are added | confirmed |
| 키보드·포커스 범위 | 238:2180 wrapper 528×55 = inner button 520×47 + 4px on every side, wrapper background `#222222`, padding 4px, radius 12px; inner Button keeps gradient-5 and adds a 2px `#D3D3D3` border. 238:2183 wrapper 99×56 = inner 91×48 + 4px | Keyboard focus on this single button paints a 4px `--color-text` outline at offset 0 (8px radius + 4px outline = the measured 12px outer radius). The 2px `#D3D3D3` inner border is not built: no semantic token holds that value | confirmed by Q-03 → A |
| disabled 동작 | 238:2186 / 238:2158: same geometry, no gradient, flat `#DDDDDD` root, label still `#FFFFFF` at 16px/590 and 13px/590 | Native `disabled`; no hover/pressed fill, no gradient, label stays `--color-on-primary`, existing `cursor: not-allowed` kept | confirmed by Q-04 → A |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `src/components/Button`, public import `import { Button } from "@/components/Button"` (`src/docs/CATALOG.md`). Consumers searched this session (`from "../Button"`, `@/components/Button`, `ds-button`) across `src/` and `my-website/`: no other part, page or story imports it — only its own files and the generated catalog page mention it.
- 기존 props·stories에서 확인한 지원 범위: `variant?: "primary"|"secondary"|"outline"|"tertiary"` (default `"primary"`), `size?: "l"|"m"|"s"` (default `"m"`), `hasIcon?: boolean` (default `false`), `children`, plus all `ButtonHTMLAttributes<HTMLButtonElement>`; `type` defaults to `"button"`; classes `ds-button`, `ds-button--<variant>`, `ds-button--<size>`, `ds-button--hasicon`. Stories: `Primary` (play → one `onClick` call), `Secondary`, `Outline`, `Tertiary`, `HasIcon`, `Matrix` (4 variants × 3 sizes).
- 기존 원본 수정 또는 새 부품이 필요한 이유: the kit maps this Figma set to `variant="primary"` of the existing `Button`, so the existing part is updated in place. No second button part, no page-local copy, no override CSS from a parent (R05).
- 변경할 파일: `src/components/Button/Button.css` (primary-scoped rules only), `src/components/Button/Button.tsx` (take `disabled` from props and pass it to the native `<button>` — an equivalent internal change, the public API is unchanged), `src/components/Button/Button.stories.tsx` (add one primary disabled story with a non-call assertion). Not changed: `Button.figma.tsx`, `index.ts`, the `secondary`/`outline`/`tertiary` rules, `docs/plans/tokens.md`, anything in `src/tokens/`.
- 승인된 변경에서 영향받는 기존 사용처: none in code (no consumer imports Button). Two recorded consequences: (1) Button stops being an unchanged starter part, so its catalog `Status: starter` becomes stale and later page work needs the student's own `pnpm ds:review Button` scope — not run in this plan; (2) `Button.stories.tsx` is a generated file (its header says `pnpm ds:gen` made it, from the sample source `SAMPLEKEY123`, node `0:4856`), so a hand-added story is reported as a conflict by a future generation run and is not overwritten. It is edited anyway because §10 verification needs a real disabled non-call story and the generated matrix contains no state stories.

## 4. Nested parts

- Confirmed absence of nested instances and evidence: none of the 10 in-scope variants contains a Figma instance of another component. Their facts code holds only a root frame, one text layer (`Button`, 16px or 13px, `#FFFFFF`), and — in the two Focus variants — one extra wrapper frame also named `Button` (238:2181 / 238:2184), which is this same part's focus ring, not a child part. The set's only asset (`imgEllipses`) appears solely in the two Loading variants (238:2168, 238:2174), which are out of scope. The implementation imports no other kit part: the label stays the plain `children` text inside `<button>`, so no `Text` or `Icon` import is added.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2164 State=Default, Size=Full Width, Icon=Off · 520×47 | facts md, base code, details read | none — rest state | root | vertical padding 14px, radius 8px, width 520px, `--gradient-primary-buttons-5`, label "Button" 16px/590 `#FFFFFF`, line-height normal | none | `.ds-button--primary` gradient + 16pt text tokens; `.ds-button--primary.ds-button--l` → `width: 100%`, `padding: calc(var(--spacing) * 3.5) 0` | confirmed |
| 238:2166 State=Default, Size=Small, Icon=Off · 91×48 | facts-…-238-2166.tsx | none — rest state | root | padding 24px horizontal / 16px vertical, radius 8px, hugs its label, `--gradient-primary-buttons-6`, label 13px/590 | none | `.ds-button--primary.ds-button--s` → `padding: calc(var(--spacing) * 4) calc(var(--spacing) * 6)`, gradient-6, 13pt text tokens | confirmed |
| 238:2154 State=Hover, Size=Full Width · 520×47 | facts-…-238-2154.tsx | pointer over the button | root | fill only: `--gradient-primary-buttons-1`; geometry identical to Default | none | `.ds-button--primary:hover:not(:disabled)` → `background-image: var(--gradient-primary-buttons-1)` | confirmed |
| 238:2156 State=Hover, Size=Small · 91×48 | facts-…-238-2156.tsx | pointer over the button | root | fill only: `--gradient-primary-buttons-2` | none | `.ds-button--primary.ds-button--s:hover:not(:disabled)` → gradient-2 | confirmed |
| 238:2160 State=Pressed, Size=Full Width · 488×47 | facts-…-238-2160.tsx | pointer held down | root | fill: `--gradient-primary-buttons-3` (a `linear-gradient(90deg, rgb(235,76,96))` base plus two radial layers, exactly as Figma sent it); the frame measures 32px narrower than Default | none | `.ds-button--primary:active:not(:disabled)` → gradient-3. Width is **not** narrowed (Q-02 → A: the 488px frame is treated as a drawing artifact of the sheet) | confirmed |
| 238:2162 State=Pressed, Size=Small · 91×48 | facts-…-238-2162.tsx | pointer held down | root | fill only: `--gradient-primary-buttons-4`; geometry identical to Default Small | none | `.ds-button--primary.ds-button--s:active:not(:disabled)` → gradient-4 | confirmed |
| 238:2180 State=Focus, Size=Full Width · 528×55 | facts-…-238-2180.tsx | keyboard focus on the button | wrapper around the root | outer wrapper background `#222222`, padding 4px, radius 12px; inner Button 520×47 keeps gradient-5 and shows a 2px `#D3D3D3` border | none | `.ds-button.ds-button--primary:focus-visible` → `outline: calc(var(--border-width-thick) * 2) solid var(--color-text)`, `outline-offset: 0`. The 2px inner border is not built (Q-03 → A) | confirmed |
| 238:2183 State=Focus, Size=Small · 99×56 | facts-…-238-2183.tsx | keyboard focus on the button | wrapper around the root | same treatment at the small geometry: inner 91×48 with gradient-6 plus a 2px `#D3D3D3` border, wrapper `#222222`, padding 4px, radius 12px | none | same rule — the ring is not size-specific | confirmed |
| 238:2186 State=Disabled, Size=Full Width · 520×47 | facts-…-238-2186.tsx | persistent — native `disabled` | root | no gradient; flat `#DDDDDD`; label still `#FFFFFF` 16px/590; geometry unchanged | none | `.ds-button.ds-button--primary:disabled` → `background-image: none`, `background-color: var(--color-border)`, `color: var(--color-on-primary)` | confirmed |
| 238:2158 State=Disabled, Size=Small · 91×48 | facts-…-238-2158.tsx | persistent — native `disabled` | root | same at the small geometry: flat `#DDDDDD`, label `#FFFFFF` 13px/590 | none | same rule, plus the small padding from the size rule | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: the ring surrounds this one button only — each Focus variant contains exactly one button node inside the dark wrapper — so it is `:focus-visible` on the button, not a `:has(:focus-visible)` group rule. Measured proof: 528 = 520 + 4 + 4 and 55 = 47 + 4 + 4 (Full Width); 99 = 91 + 4 + 4 and 56 = 48 + 4 + 4 (Small). The wrapper's 12px radius equals the button's 8px radius plus the 4px ring, which is what a 4px outline at offset 0 produces.
- Figma에 실제로 없는 상태·조합: `Icon=On` does not exist in this set (all 12 variants are `Icon=Off`), so `hasIcon` and `.ds-button--hasicon` stay untouched and no icon is drawn. There is no third Figma size, so `size="m"` keeps the starter geometry and only receives the Full Width gradient family (Q-01 → A, Q-05 → A). `State=Loading` exists (238:2168, 238:2174) but is out of scope by the student's choice and is excluded through `scope_nodes`.
- 미조회/실패/잘린 응답과 필요한 추가 조회: none. All 12 variants of the set were read by the hook; the 10 in-scope ones are listed above with their facts file. The `Gradient 01/02/03` **styles** were not sent by Figma, but that is not a gap here: the kit converted the actual gradient fills of these variants into `--gradient-primary-buttons-1…6`, which are the values this plan uses. No further Figma read is needed.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Label, every in-scope state | `#FFFFFF` alpha 1 (Shade 01) | shade-01 | `--color-on-primary` | `color: var(--color-on-primary)` → `rgb(255,255,255)` | value match, role match (label on the primary fill) | settled by the approved `docs/plans/tokens.md` revision 1 |
| Default + Focus fill, Full Width and size m | radial `rgb(211,55,83)` → `rgb(209,54,96)` → `rgb(199,45,101)`, opaque, viewBox 520×47 | not a color primitive — layout tier | `--gradient-primary-buttons-5` | `background-image: var(--gradient-primary-buttons-5)` | exact Figma value converted by `pnpm ds:figma` | none |
| Hover fill, Full Width and size m | radial `rgb(199,45,101)` → `rgb(210,55,96)` → `rgb(210,55,85)`, opaque | layout tier | `--gradient-primary-buttons-1` | `background-image: var(--gradient-primary-buttons-1)` | exact converted value | none |
| Pressed fill, Full Width and size m | `linear-gradient(90deg, rgb(235,76,96))` plus two radial layers, opaque | layout tier | `--gradient-primary-buttons-3` | `background-image: var(--gradient-primary-buttons-3)` | exact converted value, layer order as Figma sent it | none |
| Default + Focus fill, Small | radial, same stops as -5, viewBox 91×48 | layout tier | `--gradient-primary-buttons-6` | `background-image: var(--gradient-primary-buttons-6)` | exact converted value | none |
| Hover fill, Small | radial, same stops as -1, viewBox 91×48 | layout tier | `--gradient-primary-buttons-2` | `background-image: var(--gradient-primary-buttons-2)` | exact converted value | none |
| Pressed fill, Small | linear plus two radial layers, viewBox 91×48 | layout tier | `--gradient-primary-buttons-4` | `background-image: var(--gradient-primary-buttons-4)` | exact converted value | none |
| Focus ring | `#222222` alpha 1 (Shade 02) | shade-02 | `--color-text` | `outline-color: var(--color-text)` → `rgb(34,34,34)` | value match; the token's role is text and it is used here as the ring color, because the kit's semantic contract has no focus-ring role | AI interpretation confirmed by Q-03 → A. No new token is created and no shared role is repurposed |
| Focus inner border | `#D3D3D3` alpha 1 (Neutral 04) | neutral-04 | no semantic token holds this value | not built | value has no candidate — `--color-border` is `#DDDDDD` and `--color-border-strong` is `#C2C2C2`, both different values | left out by Q-03 → A; substituting a near color is forbidden (R01). Adding it later needs a token-plan revision (border-strong → neutral-04) |
| Disabled fill | `#DDDDDD` alpha 1 (Neutral 03) | neutral-03 | `--color-border` | `background-color: var(--color-border)` → `rgb(221,221,221)` | value match; the token's role name is border while it is used as a fill — component CSS may reference semantic/layout tokens only, and no other token holds this exact value | AI interpretation confirmed by Q-04 → A |
| Disabled label | `#FFFFFF` alpha 1 | shade-01 | `--color-on-primary` | `color: var(--color-on-primary)` | value match, role match | none — the label keeps the same role as in the enabled states |
| Label type, Full Width and size m | Body Copy/16pt Semibold: "SF Pro" Semibold, 16px, weight 590, lineHeight 100%, letterSpacing 0 | imported text style | `--font-type-body-copy-16pt-semibold`, `--text-type-body-copy-16pt-semibold`, `--font-weight-type-body-copy-16pt-semibold` | font-family / `font-size: 16px` / `font-weight: 590`, `line-height: normal` | exact imported style; `line-height: normal` reproduces the measured 19px line box (14 + 19 + 14 = 47) | none. "SF Pro" falls back to `var(--font-sans)` where the font is not installed |
| Label type, Small | Body Copy/13pt Semibold: 13px, weight 590, lineHeight 100% | imported text style | `--font-type-body-copy-13pt-semibold`, `--text-type-body-copy-13pt-semibold`, `--font-weight-type-body-copy-13pt-semibold` | `font-size: 13px` / `font-weight: 590` (16 + 16 + 16 = 48 measured height) | exact imported style | none |
| Corner radius, every state | 8px | layout | `--radius-md` | `border-radius: var(--radius-md)` | exact (already the starter's value) | none |
| Ring width and padding | ring 4px; vertical padding 14px; small padding 24px / 16px | layout | `--border-width-thick` (2px), `--spacing` (4px) | `calc(var(--border-width-thick) * 2)`; `calc(var(--spacing) * 3.5)`; `calc(var(--spacing) * 4)`; `calc(var(--spacing) * 6)` | exact — no px literal is written | none |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: the only `#222222` in this set belongs to the Focus variants' own wrapper (238:2180 / 238:2183), which is the ring — not a page canvas. Every other variant's root carries the button's own fill. No in-scope fill is transparent: the gradient tokens are opaque data-URI SVGs and Disabled paints `#DDDDDD`, so no story needs a painted canvas behind the part and none is added.
- 같은 값의 후보가 여러 개일 때 선택 근거: `#FFFFFF` has three exact-value semantic candidates (`--color-bg`, `--color-surface-raised`, `--color-on-primary`); `--color-on-primary` is chosen because the role here is a label on the primary fill, not a background. `#222222` has exactly one (`--color-text`) and `#DDDDDD` has exactly one (`--color-border`); in both cases the value is exact and the role difference is recorded above and was confirmed in chat.
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: this plan creates no token. The six `--gradient-primary-buttons-*` tokens and the two 16pt / 13pt semibold text tokens were generated by `pnpm ds:figma` from the design; they are used only through `var()` in `Button.css`.
- 토큰 생성 경로·검증 계획: all values come from the generated `src/tokens/tokens.css`; `Button.css` references semantic and layout tokens only (G1, no primitive reference, no hex literal). Verification resolves each `var()` to its computed style and compares it with this table, including the disabled fill and the focus outline color.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgEllipses` · 238:2168, 238:2174 | `http://localhost:3845/assets/aac50ea5f69a7e204abc19c298f98def10992264.svg`, inline copy in the facts file: `viewBox 0 0 36 8`, three circles `r=4` at `cx` 4 / 18 / 32, `cy` 4, fills `#EBEBEB`, `#FFFFFF`, `#FFFFFF` | 36×8, no stroke, no rotation | Loading only — out of scope by Q-04 → A | all 10 in-scope variants | confirmed out of scope — not built, and its `#EBEBEB` has no semantic token, so it would need its own decision if Loading is added later |

- No in-scope variant contains an SVG, an icon instance or an `Icon=On` combination: the hook's per-state asset list is empty for 238:2164, 238:2166, 238:2154, 238:2156, 238:2160, 238:2162, 238:2180, 238:2183, 238:2186 and 238:2158. Therefore no icon is drawn, none is substituted, and `hasIcon` keeps its current behavior (R03).

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `variant="primary"` | `Button.tsx`, CATALOG.md, hook mapping of node 238:2153 | default `"primary"`; values `primary`, `secondary`, `outline`, `tertiary` | selects the gradient fill, the label type and the state rules of this plan; no behavior change | unchanged | confirmed |
| `size` | `Button.tsx`; Figma sizes "Full Width" and "Small" | default `"m"`; values `l`, `m`, `s` | `l` = Figma "Full Width": `width: 100%`, 47px tall, vertical padding 14px, 16px/590 label. `s` = Figma "Small": hugs its label, 48px tall, padding 16px vertical / 24px horizontal, 13px/590 label. `m` = starter geometry (32px min-height, 8px/16px padding) with the Full Width gradient family and the 16px/590 label | unchanged | confirmed by Q-01 → A and Q-05 → A |
| `hasIcon` | `Button.tsx` | default `false` | untouched — every Figma variant here is `Icon=Off` | unchanged | confirmed as out of scope |
| `children` | `Button.tsx` | `ReactNode` | rendered directly inside `<button>` as today; the Figma label copy is "Button" | unchanged | confirmed |
| `onClick` and the other native attributes | `Button.tsx` `...rest`, existing `Primary` story | `ButtonHTMLAttributes<HTMLButtonElement>`, `type` defaults to `"button"` | passed through to the native `<button>`; one click calls the handler once | native Space/Enter activation comes from the real `<button>` | confirmed — unchanged |
| `disabled` | `Button.tsx` `...rest`; Figma 238:2186 / 238:2158 | native boolean | flat `--color-border` fill, no gradient, `--color-on-primary` label, `cursor: not-allowed`, no hover or pressed fill, and the click handler does not fire | taken from props and passed explicitly as `<button disabled={disabled}>`; equivalent internal change, the public API is unchanged | confirmed by Q-04 → A |
| keyboard focus | Figma 238:2180 / 238:2183 | — | `:focus-visible` on the primary variant paints a 4px `var(--color-text)` outline at `outline-offset: 0`; the other three variants keep the starter's 2px `--color-primary` outline at offset 2 | real Tab stop through the native `<button>` | confirmed by Q-03 → A |

No new prop is added — Loading is out of scope — so the public API of `Button` is exactly what it is today.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Figma's set has two sizes ("Full Width" 520×47 and "Small" 91×48) but the kit's Button has three (`l`, `m`, `s`) shared by four variants | A: `l` = Full Width stretching to 100%, `s` = Small, `m` keeps the starter height, all new geometry in primary-only rules. B: same but a literal 520px width. C: `m` = Full Width, `s` = Small, `l` untouched | Q: How should Figma's two sizes map to `size="l"|"m"|"s"`? → A: option A, "l = Full Width (stretch), s = Small", with the new geometry written only in primary-scoped rules so the other three variants keep their current sizes (chosen in chat) | settled |
| Q-02 | Pressed/Full Width measures 488×47 while Default/Full Width measures 520×47; Small is 91×48 in both | A: keep the width, change only the gradient. B: reproduce the 32px narrower pressed width | Q: Reproduce the narrower pressed width? → A: option A, keep the width and change only the fill; the 32px difference is treated as a drawing artifact of the swatch sheet (chosen in chat) | settled |
| Q-03 | Focus = 4px `#222222` ring (outer radius 12px) plus a 2px `#D3D3D3` inner border. `#222222` exists as `--color-text`; no semantic token equals `#D3D3D3`, and near colors are forbidden | A: dark ring only via a 4px outline, inner border left out. B: ring plus inner border, which needs token-plan revision 2 (border-strong → neutral-04) and changes border-strong everywhere. C: leave the focus state out and keep the starter outline | Q: What should the focus state build? → A: option A, `outline: calc(var(--border-width-thick) * 2) solid var(--color-text)` with `outline-offset: 0`, and the 2px `#D3D3D3` inner border is not built (chosen in chat) | settled |
| Q-04 | Disabled and Loading both paint flat `#DDDDDD`, whose only exact-value token is `--color-border`; Loading also needs a new prop and a dot color (`#EBEBEB`) that has no token | A: build Disabled only, leave Loading out. B: build both, adding a `loading` prop and a further token decision. C: leave both out | Q: What goes in scope? → A: option A, Disabled only (flat `var(--color-border)`, white label, native `disabled`), Loading out of scope and excluded through `scope_nodes`, so no prop is added (chosen in chat) | settled |
| Q-05 | `size="m"` has no Figma geometry or fill in this set | A: the Full Width gradient family (`-5` / `-1` / `-3`). B: the Small family (`-6` / `-2` / `-4`). C: keep the solid `--color-primary` | Q: Which fill should the primary button use at `size="m"`? → A: option A, the Full Width gradients, because `m` keeps the 16px/590 label that Figma pairs with them; the height and padding of `m` stay as they are (chosen in chat) | settled |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | primary `l` on the default Storybook canvas: `width: 100%` of its container, 47px tall, `border-radius: 8px`, `background-image` resolving to `--gradient-primary-buttons-5`, label "Button" 16px / 590 / `rgb(255,255,255)`; primary `s`: 48px tall, padding 16px / 24px, 13px / 590, hugs its label | real Storybook iframe + `getComputedStyle` in the preview, compared with §6 | not run yet |
| 모든 상태·크기 | `l`, `m`, `s` × default / hover / pressed / disabled: hover swaps the fill to `-1` (`l`, `m`) and `-2` (`s`); pressed to `-3` and `-4`; disabled paints `rgb(221,221,221)` with `background-image: none`; the pressed width stays equal to the default width | Playwright real pointer hover and mouse-down after transitions (`pnpm ds:verify-interact`) plus `pnpm ai:verify Button` | not run yet |
| 아이콘과 노출 조건 | no `<svg>` is rendered in any in-scope state and `hasIcon={false}` shows no icon slot | DOM inspection of the rendered preview | not run yet |
| 클릭·입력·선택 등 기능 | clicking a primary button calls `onClick` exactly once — the existing `Primary` play test keeps passing | `pnpm ai:verify Button` (story `play` with `fn()`) | not run yet |
| disabled / Tab / Focus | Tab reaches the button and the computed outline is 4px solid `rgb(34,34,34)` with `outline-offset: 0px`; a disabled primary button does not call `onClick` and shows `cursor: not-allowed` | Playwright keyboard navigation plus a story `play` non-call assertion | not run yet |
| Nested parts identity | no nested kit part is used, so no child `data-testid` is expected inside `ds-button` | `pnpm ai:verify Button` DOM check | not run yet |
| Nested part → composite callback | no nested part exists, so there is no child-to-composite callback path to test | story `play` (nothing to assert) | not run yet |
| 공통 규칙 및 기존 사용처 | `secondary`, `outline`, `tertiary` computed styles unchanged (background, color, border-color, min-heights 40 / 32 / 28px); no primitive token and no hex literal in `Button.css`; no new px literal; typecheck clean; guard errors 0 | `pnpm typecheck`, `pnpm ds:guard`, `pnpm ai:check Button`, and a before/after computed-style comparison of the other three variants | not run yet |

필수 명령: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm typecheck`, `pnpm ds:guard`, plus `pnpm ds:verify-interact` for the real pointer and keyboard states. Automatic command checks and visual source comparison are recorded separately; nothing is reported as passed before it actually ran.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01 … Q-05 were asked with `ask_user_question` and answered in chat; the student chose the recommended option in all five cases (§9). No other correction has been made.
- 승인한 revision: none yet — revision 1 waits for the student's "Approve revision 1" choice.
- 구현 전에 남은 조건: that approval choice. After it, the AI writes only the `status: approved` line, then changes `Button.css`, `Button.tsx` and `Button.stories.tsx` as listed in §3 and runs the §10 checks. If a check disagrees with this plan or with Figma, the AI stops and reports instead of editing the plan to pass.
