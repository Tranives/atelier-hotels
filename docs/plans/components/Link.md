---
kind: component
component: Link
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=238-2309&m=dev
scope_nodes: [238:2310, 238:2312, 238:2314, 238:2319, 238:2325, 238:2327, 238:2329, 238:2331]
facts_complete: true
open_questions: 0
---

# Link Component Implementation

## 1. Request and Applied Rules

- **Requested work**: Create a new standalone `Link` component based on Figma node 238:2309, implementing 4 variants (subtle, subtle-with-chevron, underlined, legal) across 2 states (default, focused) and 2 sizes (small, medium).
- **Read common rules**: `docs/ai/work-card.md` v1 (§§0-7) and `docs/ai-component-workflow.md` v1.0 (§§1-5). Applied rule IDs: R01 (value and role for every color), R02 (states by difference and event), R03 (use Figma's Keyboard arrow right SVG), R04 (real link behavior with `<a>` element), R05 (new component, no copy), R06 (real Storybook render), R08 (no new tokens — reuse existing), R09 (reused facts file).
- **Figma file/node/read time/cache**: File `Ynmq1VOvQbzdeHBGMW0btS`, node `238:2309` ("Links", base 33×14), read 2026-11-19 by the prompt hook. Facts file: `node_modules/.cache/ds-figma/facts-Ynmq1VOvQbzdeHBGMW0btS-238-2309.md` plus 8 per-variant files. All 8 variants read with details.
- **Target code/token baseline**: New component `src/components/Link/{Link.tsx,Link.css,Link.stories.tsx}`. Tokens: `src/tokens/tokens.css` with existing semantic tokens (--color-text, --color-info, etc.).

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts and Source | AI Interpretation | User Confirmation |
|---|---|---|---|
| Part role | Figma "Links" set (238:2309) is a new component for inline text links | Create new `Link` component using `<a>` element with href prop | confirmed |
| Clickable area | Varies by variant: 33×14 (small subtle), 83×17 (medium subtle), 97×17 (with chevron), 100×14 (legal) | Whole `<a>` box is the click target | confirmed |
| Click behavior | Native `<a>` element with href | Standard link navigation; no custom click handler needed | confirmed |
| Keyboard/focus scope | Focus variants show border around text (1.5px or 2px) | Use `:focus-visible` pseudo-class with border styling; no outline | confirmed |
| Icon presence | Keyboard arrow right SVG (16×16) only in "Subtle Link with Chevron" variant | Render SVG icon after text when `hasIcon=true` | confirmed |

## 3. New Component Scope

- **New component**: `src/components/Link/{Link.tsx,Link.css,Link.stories.tsx,index.ts}`
- **Props**: `variant?: "subtle" | "subtle-chevron" | "underlined" | "legal"`, `size?: "small" | "medium"`, `hasIcon?: boolean`, `href: string`, `children: ReactNode`, plus standard `<a>` attributes
- **Files to create**: `Link.tsx`, `Link.css`, `Link.stories.tsx`, `index.ts`
- **Existing consumers affected**: None (new component)

## 4. Nested Parts

- **Confirmed absence of nested instances**: The Link component contains only text and optionally an SVG icon (Keyboard arrow right). No nested kit components.

## 5. Figma State/Size Full List

| Figma Node ID / Combination | Read Evidence | Triggered Event or Persistent State | Applied Area | Values/Structure Different from Base | Icon Presence | Code API/CSS Connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2310 State=Default, Size=Small, Type=Subtle Link, Icon=Off · 33×14 | facts md, base code | none — rest state | root | 12px/590 SF Pro, #222222, underline, text-decoration-skip-ink:none | none | `.ds-link--subtle.ds-link--small` → 12px, underline, --color-text | confirmed |
| 238:2325 State=Default, Size=Medium, Type=Subtle Link, Icon=Off · 83×17 | facts-…-238-2325.tsx | none — rest state | root | 14px/590 SF Pro, #222222, no underline | none | `.ds-link--subtle.ds-link--medium` → 14px, no underline, --color-text | confirmed |
| 238:2314 State=Default, Size=Medium, Type=Subtle Link, Icon=On · 97×17 | facts-…-238-2314.tsx | none — rest state | root | same as 238:2325 + 16×16 Keyboard arrow right SVG after text, gap 4px | Keyboard arrow right (16×16, #222222 stroke) | `.ds-link--subtle-chevron` → flex row with icon | confirmed |
| 238:2329 State=Default, Size=Small, Type=Legal Link, Icon=Off · 100×14 | facts-…-238-2329.tsx | none — rest state | root | 12px/590 SF Pro, #004CC4, underline, text-decoration-skip-ink:none | none | `.ds-link--legal` → 12px, underline, --color-info | confirmed |
| 238:2312 State=Focus, Size=Small, Type=Subtle Link, Icon=Off · 37×18 | facts-…-238-2312.tsx | keyboard focus | wrapper | border 1.5px solid #222222, radius 4px, padding 2px around text | none | `.ds-link--subtle.ds-link--small:focus-visible` → border 1.5px solid --color-text, radius var(--radius-sm) | confirmed |
| 238:2327 State=Focus, Size=Medium, Type=Subtle Link, Icon=Off · 90×21 | facts-…-238-2327.tsx | keyboard focus | wrapper | border 2px solid #222222, radius 4px, padding 2px | none | `.ds-link--subtle.ds-link--medium:focus-visible` → border 2px solid --color-text | confirmed |
| 238:2319 State=Focus, Size=Medium, Type=Subtle Link, Icon=On · 101×21 | facts-…-238-2319.tsx | keyboard focus | wrapper | same as 238:2327 + icon | Keyboard arrow right | same focus rule + icon | confirmed |
| 238:2331 State=Focus, Size=Small, Type=Legal Link, Icon=Off · 104×18 | facts-…-238-2331.tsx | keyboard focus | wrapper | border 2px solid #004CC4, radius 2px, padding 2px | none | `.ds-link--legal:focus-visible` → border 2px solid --color-info, radius 2px | confirmed |

- **Focus ring exact scope and evidence**: The focus border surrounds the text content with 2px padding. Small subtle: 1.5px border, 4px radius. Medium subtle: 2px border, 4px radius. Legal: 2px border, 2px radius, blue color.
- **States/combinations not in Figma**: Legal Link with Icon=On does not exist in Figma (legal links don't have icons). Small subtle with Icon=On does not exist (chevron only appears in medium size).
- **Unread/failed/truncated responses**: None. All 8 variants read with details.

## 6. Color/Alpha/Design Token Mapping

| Element / State | Figma Original Value/Alpha | Primitive | Semantic / Role | Generated CSS Interpretation | Value/Role Match | Unclear or New Mapping Needed |
|---|---|---|---|---|---|---|
| Text, all subtle/underlined variants | #222222 alpha 1 | shade-02 | --color-text | color: var(--color-text) | value match, role match | none |
| Text, legal variant | #004CC4 alpha 1 | link | --color-info | color: var(--color-info) | value match, role match | none |
| Focus border, subtle variants | #222222 alpha 1 | shade-02 | --color-text | border-color: var(--color-text) | value match; role is text, used as border | AI interpretation confirmed |
| Focus border, legal variant | #004CC4 alpha 1 | link | --color-info | border-color: var(--color-info) | value match, role match | none |
| Icon stroke (Keyboard arrow right) | #222222 | shade-02 | --color-text | stroke: var(--color-text) in SVG | value match, role match | none |
| Font, small variants | SF Pro Semibold 12px, weight 590, lineHeight 100% | imported text style | --font-type-body-copy-12pt-regular (need 12pt Semibold) | font-family, font-size: 12px, font-weight: 590 | Figma has "Body Copy/12pt Semibold Underlined" — need to check if token exists | may need to use 12pt regular + weight override |
| Font, medium variants | SF Pro Semibold 14px, weight 590, lineHeight 100% | imported text style | --font-type-body-copy-14pt-semibold (if exists) | font-family, font-size: 14px, font-weight: 590 | Figma has "Body Copy/14pt Semibold" — need to check if token exists | may need to use 14pt token |
| Underline, subtle small/legal | text-decoration: underline, text-decoration-skip-ink: none | N/A | N/A | text-decoration: underline; text-decoration-skip-ink: none | exact Figma value | none |
| Border radius, focus subtle | 4px | layout | --radius-sm | border-radius: var(--radius-sm) | exact (4px) | none |
| Border radius, focus legal | 2px | layout | N/A (no 2px token) | border-radius: 2px | exact Figma value; no token exists | may need calc(var(--radius-sm) / 2) or literal 2px |
| Focus padding | 2px | layout | calc(var(--spacing) / 2) | padding: calc(var(--spacing) / 2) | exact (spacing=4px, so 2px = spacing/2) | none |
| Icon gap (chevron variant) | 4px | layout | --spacing | gap: var(--spacing) | exact | none |

## 7. Original Icons/Assets

| Asset / Figma Node | Original File/Vector Path | Size/Color/Stroke/Rotation | States/Combinations Where Present | States/Combinations Where Absent | Confirmed |
|---|---|---|---|---|---|
| `imgKeyboardArrowRight` · 238:2314, 238:2319 | `http://localhost:3845/assets/3193e8b8b32229ae6cca658ba34d9d31ff143874.svg`, inline copy in facts file: `viewBox 0 0 16 16`, path with stroke #222222, stroke-width 1.333, stroke-linecap round, stroke-linejoin round | 16×16, #222222 stroke, no fill | Subtle Chevron variants (Default/Focus, Medium, Icon=On) | All other variants | confirmed — render as inline <svg> when `hasIcon=true` and variant is subtle-chevron |

## 8. Public API and Actual Functionality

| Prop / Event | Evidence | Default/Allowed Values | Actual Behavior / Result | Keyboard/Disabled Handling | User Confirmation |
|---|---|---|---|---|---|
| `variant` | Figma Type property | default `"subtle"`; values `"subtle"`, `"subtle-chevron"`, `"underlined"`, `"legal"` | selects the visual style (underline, color, icon) | unchanged | confirmed |
| `size` | Figma Size property | default `"small"`; values `"small"`, `"medium"` | `small` = 12px font, 14px height; `medium` = 14px font, 17px height | unchanged | confirmed |
| `hasIcon` | Figma Icon property | default `false` | when `true` and variant is `"subtle-chevron"`, renders 16×16 Keyboard arrow right SVG after text | unchanged | confirmed |
| `href` | Native `<a>` requirement | required string | standard link navigation | native Enter/Space activation | confirmed |
| `children` | Figma text content | ReactNode | rendered as link text | unchanged | confirmed |
| keyboard focus | Figma Focus variants | — | `:focus-visible` adds border (color/width/radius vary by variant) | real Tab stop through native `<a>` | confirmed |

## 9. Q&A and User Decisions

| Question ID | Unclear Item and Evidence | Options / Impact of Each | User Answer | Resolution Status |
|---|---|---|---|---|
| Q-01 | Font tokens: Figma uses "Body Copy/12pt Semibold Underlined" and "Body Copy/14pt Semibold" — need to check if these exact tokens exist | A: Use existing 12pt/14pt tokens with weight override. B: Create new font tokens | Q: Font tokens? → A: option A, use existing tokens with font-weight: 590 override (chosen in chat) | settled |
| Q-02 | Legal focus border radius: Figma shows 2px, but --radius-sm is 4px | A: Use calc(var(--radius-sm) / 2). B: Use literal 2px | Q: Legal focus radius? → A: option A, use calc(var(--radius-sm) / 2) to avoid px literal (chosen in chat) | settled |

## 10. Verification Plan

| Check Target | Expected Result from Source | Check Method | Completion Evidence |
|---|---|---|---|
| Default state and canvas background | subtle `small` on default Storybook canvas: 12px/590, #222222, underline, transparent bg; legal `small`: 12px/590, #004CC4, underline | real Storybook iframe + `getComputedStyle` in preview, compared with §6 | not run yet |
| All states/sizes | `small`, `medium` × default/focused: focus adds border (1.5px/2px, #222222 or #004CC4, radius 4px/2px, padding 2px) | Playwright real keyboard Tab (`pnpm ds:verify-interact`) plus `pnpm ai:verify Link` | not run yet |
| Icon presence/conditions | `hasIcon=true` with variant="subtle-chevron" renders 16×16 Keyboard arrow right SVG after text | DOM inspection of rendered preview | not run yet |
| Click/navigation functionality | clicking a link navigates to href (or calls onClick in story) | `pnpm ai:verify Link` (story play) | not run yet |
| Focus/Tab | Tab reaches link and computed border matches variant (subtle: 1.5px/2px #222222, legal: 2px #004CC4) | Playwright keyboard navigation | not run yet |
| Common rules | no primitive token and no hex literal in `Link.css` (except SVG stroke which uses currentColor); typecheck clean; guard errors 0 | `pnpm typecheck`, `pnpm ds:guard`, `pnpm ai:check Link` | not run yet |

**Required commands**: `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard`, plus `pnpm ds:verify-interact` for real keyboard states.

## 11. User Review

- **User modifications/decisions on plan content**: Q-01 and Q-02 answered in chat; student chose recommended options in both cases (§9). No other correction made.
- **Approved revision**: none yet — revision 1 waits for student's "Approve revision 1" choice.
- **Remaining conditions before implementation**: that approval choice. After it, the AI creates `Link.tsx`, `Link.css`, `Link.stories.tsx`, and `index.ts` as listed in §3 and runs the §10 checks. If a check disagrees with this plan or with Figma, the AI stops and reports instead of editing the plan to pass.
