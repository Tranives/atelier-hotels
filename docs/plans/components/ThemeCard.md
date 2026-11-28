---
kind: component
component: ThemeCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=472-7691
facts_complete: true
open_questions: 0
---

# ThemeCard — Component Plan

> AI records confirmed facts, interpretations, and Q&A decisions. No implementation files are modified before user approval.

## 1. Request and applicable rules

- Requested work: Implement a vertical editorial theme card from Figma node 472:7691 as a Storybook component (`ThemeCard`). The card has a top image slot, location subtitle, large title, and underlined action link. Intended for reuse on Home and Listing Detail pages.
- Read common rules: `docs/ai-component-workflow.md` v1.0 §§1-5
- Read spec: `docs/ai-design-system-spec.md` v1.1 §§2-6,9
- Figma file · node · read time · cache: `Ynmq1VOvQbzdeHBGMW0btS` · 472:7691 · 2026-11-28 · cached facts file
- Target code · token baseline version: current workspace, tokens.css as read 2026-11-28

## 2. Component role and AI interpretation

| Item | Confirmed fact (source) | AI interpretation | User decision |
|---|---|---|---|
| Component role | Vertical editorial card with image, subtitle, title, action link (Figma 472:7691) | A display card showcasing a travel theme/destination with a CTA link | Confirmed |
| Clickable area | The underlined text "View hotels in Marrakech" is the only actionable element (Figma) | Rendered as `<a href>` inside the card; the card itself is not clickable | Confirmed |
| Click / selection / open behavior | Action link navigates via href | Standard anchor navigation; no custom callback needed | Confirmed |
| Keyboard / focus scope | Figma: no focus state defined | Action link (`<a>`) is naturally focusable via Tab. Card root has no focus ring. Focus ring on the link follows browser default + `:focus-visible` styling | Confirmed |
| Disabled behavior | Figma: no disabled state | No disabled prop needed | Confirmed |

## 3. Existing components and change scope

- Same-role existing component: `Card` — serves listing-style cards with 6 variants (default, discount, map, sleep, reservation, reservation-confirmation). Structure: image + title row with rating + subtitle + date + price. Very different from this editorial theme card.
- Existing `Link` component has `underlined` variant, but it is fixed at 12px regular (`--text-type-body-copy-12pt-regular`). The Figma action link is 16px regular. Using the existing Link would produce a visually incorrect 12px link.
- Why a new component: The ThemeCard has a fundamentally different layout (image → subtitle → large title → underlined link) and content model from the existing Card. Adding it as a Card variant would bloat the Card API with unrelated props.
- Files to create: `src/components/ThemeCard/ThemeCard.tsx`, `ThemeCard.css`, `ThemeCard.stories.tsx`, `index.ts`
- Tokens to add: `--text-type-display-32pt-semibold: 32px`, `--font-type-display-32pt-semibold: "SF Pro", var(--font-sans)`, `--font-weight-type-display-32pt-semibold: 590`, `--tracking-type-display-32pt-semibold: 0px` in `src/tokens/tokens.css`
- Existing consumers affected: None (new component)

## 4. Nested parts

Confirmed absence of nested instances: The Figma node 472:7691 contains only basic layers (image fill, text layers). No Figma component instances exist inside this node. The action link is styled text, not a Link component instance.

The existing `Link` component's `underlined` variant is 12px-only and cannot match the Figma's 16px underlined link. The action link will be rendered as a styled `<a>` element directly inside ThemeCard, using `--text-type-body-copy-16pt-regular` + `text-decoration: underline`.

## 5. Figma state / size inventory

| Figma node / combination | Read basis | Event or persistent state | Applied area | Differences from base | Icon presence | Code API/CSS mapping | Status |
|---|---|---|---|---|---|---|---|
| 472:7691 Card · 323×642 | facts file | Persistent display state (no interaction states in Figma) | Full card | — | No SVG; one raster image (imgRectangle30) | Root `ds-theme-card`; image `ds-theme-card__image`; subtitle `ds-theme-card__subtitle`; title `ds-theme-card__title`; link `ds-theme-card__link` | confirmed |

- Focus ring: Figma defines no focus state. The `<a>` action link gets standard `:focus-visible` via browser default. No additional focus ring planned.
- States not in Figma: hover, active, focus, disabled — none defined in Figma. Not implemented.
- No failed/truncated reads.

## 6. Color / alpha / design token mapping

| Element / state | Figma original value / variable ID | primitive | semantic / role | CSS computed value | Value/role match | Notes |
|---|---|---|---|---|---|---|
| Subtitle text | #222222 (text-black) / — | --color-shade-02 | --color-text → **--color-text-secondary** (user decision) | #717171 | Adjusted | Figma shows --color-text; user chose --color-text-secondary for hierarchy (Q-02) |
| Title text | #222222 (text-black) / — | --color-shade-02 | --color-text | #222222 | Match | — |
| Action link text | #222222 (text-black) / — | --color-shade-02 | --color-text | #222222 | Match | Underlined via text-decoration |
| Card background | transparent (no fill) / — | — | — | transparent (inherits page bg) | — | No background in Figma |

- Figma fill vs parent background: The card has no explicit background fill. Text colors are defined against a white canvas assumption.
- Same-value candidate selection: All text uses #222222 in Figma. User confirmed subtitle should use --color-text-secondary for visual hierarchy.
- No new tokens needed.

## 7. Original icons / assets

| Asset / Figma node | Original file / vector path or hash | Size / color / stroke / rotation | Appears in | Confirmed |
|---|---|---|---|---|
| imgRectangle30 (472:7691) | http://localhost:3845/assets/95d7f43f7aa2e474653987bee1f0c21ee00a24b2.png (Figma localhost — not usable in code) | 323×489, raster image | Base state only | confirmed — student must provide image |

- The Figma image is a localhost URL that cannot be used in code. The student must export a theme/travel image and place it in `my-assets/images/`. The story will reference the file by its exact name (without extension) per kit rules.
- Until the student provides an image, the story will render with the `imageSrc` prop pointing to a placeholder comment. The component itself accepts any `imageSrc` string.

## 8. Public API and real behavior

| Prop / event | Basis | Default / allowed values | Real behavior / result | Keyboard / disabled handling | User confirmed |
|---|---|---|---|---|---|
| imageSrc | Figma: image area | required, string | Image src URL | — | confirmed |
| imageAlt | Accessibility | `""` (decorative per Figma alt="") | img alt attribute | — | confirmed |
| subtitle | Figma: "Marrakech, Morocco" | required, string | Rendered as `<p>` above title | — | confirmed |
| title | Figma: "Terracotta Sanctuary" | required, string | Rendered as `<h3>` | — | confirmed |
| linkText | Figma: "View hotels in Marrakech" | required, string | Rendered as `<a>` with underline | Tab-focusable (native `<a>`) | confirmed |
| href | Figma: link action | `""` | Anchor href | — | confirmed |
| className | Standard | — | Appended to root classes | — | confirmed |

- Root element: `<div data-testid="ds-theme-card">`
- Action link: `<a href={href}>` styled with underline, 16px regular, --color-text

## 9. Q&A and user decisions

| Q ID | Open item and basis | Choices / impact | User answer | Resolution |
|---|---|---|---|---|
| Q-01 | Title is 32px semibold in Figma; no matching token (scale max = 22px). How to handle? | Create new 32px token (matches Figma) / Use existing 22px token (smaller than Figma) | Create a 32px token → A: Added `--text-type-display-32pt-semibold`, `--font-type-display-32pt-semibold`, `--font-weight-type-display-32pt-semibold`, `--tracking-type-display-32pt-semibold` to tokens.css (chosen in chat) | resolved |
| Q-02 | Figma shows subtitle in same color as title (--color-text, #222222). Minimal visual hierarchy. | Use --color-text-secondary (better hierarchy, deviates from Figma) / Match Figma exactly (--color-text) | Use --color-text-secondary → A: Subtitle uses --color-text-secondary (#717171) for visual hierarchy (chosen in chat) | resolved |

## 10. Verification plan

| Check | Expected result from source | Method | Completion evidence |
|---|---|---|---|
| Layout and spacing | 323px wide card; 12px gap image→text; 20px gap between text sections | `pnpm ai:verify ThemeCard` — render story, inspect computed styles | Render matches Figma dimensions |
| Image area | Full-width, ~2:3 aspect ratio, object-cover | Story render + computed style check | Image fills area correctly |
| Typography | Subtitle 14px/400, Title 32px/590, Link 16px/400 + underline | Computed style inspection | Font sizes and weights match |
| Colors | Subtitle --color-text-secondary, Title --color-text, Link --color-text | Computed color check | Colors match tokens |
| Action link | `<a>` with href, underlined, Tab-focusable | `pnpm ai:verify ThemeCard` play function — click link, Tab to link | Link navigates; Tab reaches link |
| Story renders | Story renders without errors | `pnpm ai:verify ThemeCard` | No console errors |
| Type check | No TypeScript errors | `pnpm typecheck` | Exit 0 |
| Design system guard | No guard violations | `pnpm ds:guard` | G1-G16 pass |
| Component check | Passes component checks | `pnpm ai:check ThemeCard` | Exit 0 |

Required commands: `pnpm ai:check ThemeCard`, `pnpm ai:verify ThemeCard`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User review

- User decisions on plan content:
  - Q-01: Create new 32px display token for title
  - Q-02: Use --color-text-secondary for subtitle
- Approved revision: —
- Conditions before implementation: Plan approval
