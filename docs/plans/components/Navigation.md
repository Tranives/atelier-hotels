---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=235-2441
facts_complete: true
open_questions: 0
---

# Navigation — Implementation Plan

> 4 variants from one Figma component set (235:2441). All facts from the kit's Figma pre-read.

## 1. Request and Rules

- **Request**: Build a Navigation component in Storybook with 4 variants: Top Header, Compact Search, Expanded Search, Category Filter Bar
- **Common rules read**: `docs/ai-component-workflow.md` v1.0, R01–R09
- **Spec read**: `docs/ai-design-system-spec.md` v1.1
- **Figma file / node / read time**: Ynmq1VOvQbzdeHBGMW0btS / 235:2441 / cached by prompt hook
- **Token baseline**: `src/tokens/tokens.css` (current)

## 2. Component Role and AI Interpretation

| Item | Confirmed facts (source) | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | 4 Figma variants under one component set | Top-level page navigation: brand header, search bar (2 states), category filter | Pending |
| Clickable areas | Figma shows "Become a Host" text, globe icon, user menu pill, search button, category items | Each is a `<button>` with an `on*` callback prop | Pending |
| Click / select / open | No dropdown or navigation behavior visible in Figma | Callbacks only — no dropdowns, routing, or state management inside this component | Pending |
| Keyboard / focus | Not specified in Figma | All buttons are native `<button>` → tabbable + Enter/Space by default. Focus ring = browser default `:focus-visible` | Pending |
| Disabled behavior | Not shown in Figma | No disabled state in this revision | — |

## 3. Existing Components and Change Scope

- **CategoryIcon** (`src/components/CategoryIcon/`): verified, provides glyphs for `all`, `new-hotel`, `beach`, `mountain`, `family-friendly`. Will be imported and rendered inside the Category Filter Bar variant.
- **No other existing component** covers navigation layout. This is a new component.
- **Files to create**: `src/components/Navigation/Navigation.tsx`, `Navigation.css`, `Navigation.stories.tsx`
- **No existing consumers** to affect.

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in | Kit component and props | Status |
|---|---|---|---|---|---|
| Icon sets (All) | Icon sets | serviceIcon=All | Frame 14 | `CategoryIcon { name="all" size="md" }` | confirmed |
| Icon sets (New Hotel) | Icon sets | serviceIcon=New Hotel | Frame 14 | `CategoryIcon { name="new-hotel" size="md" }` | confirmed |
| Icon sets (Beach) | Icon sets | serviceIcon=Beach | Frame 14 | `CategoryIcon { name="beach" size="md" }` | confirmed |
| Icon sets (Mountain) | Icon sets | serviceIcon=Mountain | Frame 14 | `CategoryIcon { name="mountain" size="md" }` | confirmed |
| Icon sets (Family Friendly) | Icon sets | serviceIcon=Family Friendly | Frame 14 | `CategoryIcon { name="family-friendly" size="md" }` | confirmed |

- No other nested kit instances. The globe, hamburger, avatar, and search-button icons are drawn inside this part from Figma SVG assets (see §7).

## 5. Figma States — Full List

| Figma node / combo | Read basis | State | Dimensions | Different from base | Icons | Code link | Confirmed |
|---|---|---|---|---|---|---|---|
| 8:297 — Main Navigation | facts file | Default header | 1440×81 | — | globe (imgEllipse11/12/Line8), hamburger (imgFrame17), avatar (imgGroup3/5/6/8) | base code | ✓ |
| 235:2440 — Stays Navigation | facts file + variant tsx | Compact search pill | 352×48 | Pill shape, border #EBEBEB, shadow, search fields + button | dividers (imgLine1/2), search btn (imgGroup2) | variant code | ✓ |
| 234:4360 — Expanded Stays Navigation | facts file + variant tsx | Expanded search bar | 1151×63 | Wider pill, border #D3D3D3, 4 field sections | dividers (imgLine11), search btn (imgGroup2) | variant code | ✓ |
| 457:6624 — Frame 14 | facts file + variant tsx | Category filter bar | 1373×74 | Category items with icons + text, vertical dividers | category icons (imgServiceIcon*) | variant code | ✓ |

- **Focus ring scope**: Not specified in Figma. Plan: native `:focus-visible` on each `<button>`. No custom ring.
- **States not in Figma**: hover, active, disabled, selected (category). These are CSS interaction states only — no visual stories needed beyond the 4 variants. Category selected state will be handled via an `activeCategory` prop with an underline indicator.

## 6. Color / Alpha / Token Mapping

| Element / state | Figma value | Primitive | Semantic / role | CSS value | Match | Notes |
|---|---|---|---|---|---|---|
| Brand text, labels, "Become a Host" | #222222 | --color-shade-02 | --color-text | var(--color-text) | ✓ exact | |
| Main Nav bottom border, compact search border | #EBEBEB | --color-neutral-02 | **--color-border-subtle (new)** | var(--color-border-subtle) | **needs new token** | No existing semantic covers this |
| Expanded search border | #D3D3D3 | --color-neutral-04 | **--color-border-strong (exists, different value)** | var(--color-border-strong) | **value mismatch** | Existing --color-border-strong = --color-neutral-05 (#C2C2C2). Need a new token or reuse --color-neutral-04 via a new semantic. |
| Category filter bottom border | #DDDDDD | --color-neutral-03 | --color-border | var(--color-border) | ✓ exact | |
| "Add guests" placeholder text | #5E5E5E | --color-neutral-08 | **--color-text-tertiary (new)** | var(--color-text-tertiary) | **needs new token** | No existing semantic covers this |
| Search button border / divider lines | #DDDDDD | --color-neutral-03 | --color-border | var(--color-border) | ✓ exact | |
| User menu pill border | #EBEBEB | --color-neutral-02 | --color-border-subtle (new) | var(--color-border-subtle) | **needs new token** | Same as main nav border |

**Proposed new tokens** (all in `src/tokens/tokens.css`):
1. `--color-border-subtle: var(--color-neutral-02)` — for subtle borders (main nav, compact search, user pill)
2. `--color-text-tertiary: var(--color-neutral-08)` — for placeholder/muted text (compact search "Add guests")

**For #D3D3D3 (expanded search border)**: Propose `--color-border-input: var(--color-neutral-04)` — for focused/interactive input borders.

**Token verification plan**: Run `pnpm ds:guard` after adding tokens to confirm no duplicates or conflicts.

## 7. Original Icons / Assets

| Asset | Source | Size / color | Appears in | Notes |
|---|---|---|---|---|
| imgFrame17 | Figma SVG (hamburger icon) | 14×8, #222222 strokes | Main Nav, all search variants (inside user pill) | Draw as inline SVG in JSX |
| imgGroup3 + imgEllipse8 + imgGroup5/6 | Figma SVG layers (avatar) | 30×30 circle + 10×10 dot | Main Nav, all search variants (inside user pill) | Composite inline SVG |
| imgEllipse11 + imgEllipse12 + imgLine8 | Figma SVG layers (globe) | 16×16 | Main Nav (globe icon) | Composite inline SVG |
| imgGroup2 (32×32 / 48×48) | Figma SVG (search button) | Two sizes | Compact + Expanded search | Draw as inline SVG |
| imgLine1, imgLine2 | Figma SVG (divider lines) | 24px vertical | Compact search | Simple 1px line elements — use CSS borders |
| imgLine11 | Figma SVG (divider lines) | 25px vertical | Expanded search | Simple 1px line elements — use CSS borders |
| imgServiceIcon* | Figma SVGs | Various | Frame 14 | **Not used** — replaced by existing CategoryIcon component |
| imgGroup1 | Figma SVG (All compass icon) | 30×30 | Frame 14 | **Not used** — replaced by CategoryIcon name="all" |

## 8. Public API

| Prop / event | Rationale | Default / allowed | Real behavior | Keyboard / disabled | User confirmed |
|---|---|---|---|---|---|
| `variant` | Controls which layout to render | `"main"` \| `"compact-search"` \| `"expanded-search"` \| `"category-filter"` | Renders the matching Figma variant | — | pending |
| `brandName` | Brand wordmark text | `"ATELIER HOTELS"` | Displayed in main header | — | pending |
| `onBecomeHostClick` | "Become a Host" callback | `() => void` | Fires on button click | Native `<button>` → Enter/Space | pending |
| `onLanguageClick` | Globe icon callback | `() => void` | Fires on button click | Native `<button>` → Enter/Space | pending |
| `whereValue` / `wherePlaceholder` | Where field | `string` | Displayed as value / placeholder | — | pending |
| `checkInValue` / `checkInPlaceholder` | Check-in field | `string` | Same | — | pending |
| `checkOutValue` / `checkOutPlaceholder` | Check-out field | `string` | Same | — | pending |
| `whoValue` / `whoPlaceholder` | Who field | `string` | Same | — | pending |
| `onSearchClick` | Search button callback | `() => void` | Fires on search button click | Native `<button>` → Enter/Space | pending |
| `categories` | Category items array | `{ key: string; label: string; icon: CategoryIconName }[]` | Renders category items | — | pending |
| `activeCategory` | Selected category key | `string` | Underlines the active category | — | pending |
| `onCategoryClick` | Category item callback | `(key: string) => void` | Fires on category click | Native `<button>` → Enter/Space | pending |

## 9. Q&A

| ID | Open item | Options / impact | User answer | Status |
|---|---|---|---|---|
| Q-01 | Three Figma colors (#EBEBEB, #D3D3D3, #5E5E5E) have no semantic token. Proposing: `--color-border-subtle: var(--color-neutral-02)` for #EBEBEB, `--color-border-input: var(--color-neutral-04)` for #D3D3D3, `--color-text-tertiary: var(--color-neutral-08)` for #5E5E5E. | **Use these roles (Recommended)**: adds 3 new semantic tokens, preserves Figma visual differences. **Change some roles**: tell me which mapping to adjust. | Use these roles (chosen in chat) | resolved |

## 10. Verification Plan

| Check | Expected | Method | Evidence |
|---|---|---|---|
| All 4 variants render at Figma dimensions | 1440×81, 352×48, 1151×63, 1373×74 | Storybook stories + computed style | `ai:verify` |
| Colors match Figma via tokens | Exact token values | Computed style check in `play` | `ai:verify` |
| CategoryIcon renders inside category filter | `data-testid="ds-category-icon"` present | DOM check in `play` | `ai:verify` |
| Buttons are clickable and fire callbacks | `fn()` called | `userEvent.click` in `play` | `ai:verify` |
| All buttons are tabbable | Tab reaches each button | `userEvent.tab` in `play` | `ai:verify` |
| Type check passes | No errors | `pnpm typecheck` | exit 0 |
| Guard passes | No violations | `pnpm ds:guard` | exit 0 |
| ai:check passes | No issues | `pnpm ai:check Navigation` | exit 0 |

## 11. Implementation Notes

### Variant structure

```
Navigation (root)
├── variant="main"
│   ├── Brand wordmark (<p>)
│   └── Right section (flex)
│       ├── Globe button (<button>) → onLanguageClick
│       ├── "Become a Host" text
│       └── User menu button (<button>) → onBecomeHostClick
│           ├── Hamburger icon (inline SVG)
│           └── Avatar (inline SVG)
│
├── variant="compact-search"
│   ├── "Anywhere" label (<span>)
│   ├── Divider (CSS border-left)
│   ├── "Any week" label (<span>)
│   ├── Divider (CSS border-left)
│   ├── "Add guests" text (<span>)
│   └── Search button (<button>) → onSearchClick
│
├── variant="expanded-search"
│   ├── Where section (label + placeholder)
│   ├── Divider
│   ├── Check-in section (label + placeholder)
│   ├── Divider
│   ├── Check-out section (label + placeholder)
│   ├── Divider
│   ├── Who section (label + placeholder)
│   └── Search button (<button>) → onSearchClick
│
└── variant="category-filter"
    └── Category items (flex, equal width)
        ├── Category item (<button>) × N
        │   ├── CategoryIcon (imported)
        │   └── Label (<span>)
        └── Vertical dividers between items
```

### Typography mapping

| Element | Figma style | CSS token |
|---|---|---|
| Brand "ATELIER HOTELS" | Inter Bold 24px, tracking 4.8px | `font-weight: 700; font-size: 24px; letter-spacing: 4.8px; font-family: 'Inter', var(--font-sans)` |
| "Become a Host" | SF Pro Semibold 14px | `var(--font-type-body-copy-14pt-semibold)` |
| Compact: "Anywhere", "Any week" | SF Pro Semibold 13px | `var(--font-type-body-copy-13pt-semibold)` |
| Compact: "Add guests" | SF Pro Regular 13px | `var(--font-type-body-copy-14pt-regular)` (closest token, 13px size) |
| Expanded: labels (Where, Check-in…) | SF Pro Semibold 12px | `var(--font-type-body-copy-12pt-semibold)` |
| Expanded: placeholders | SF Pro Regular 14px | `var(--font-type-body-copy-14pt-regular)` |
| Category labels | Inter Medium 24px | `font-weight: 500; font-size: 24px; font-family: 'Inter', var(--font-sans)` |

### CSS architecture

- Root: `.ds-navigation` with `data-variant` attribute
- BEM modifiers: `.ds-navigation--main`, `.ds-navigation--compact-search`, `.ds-navigation--expanded-search`, `.ds-navigation--category-filter`
- Elements: `.ds-navigation__brand`, `.ds-navigation__actions`, `.ds-navigation__search-*`, `.ds-navigation__category-*`
- All colors via CSS custom properties (semantic tokens only)
- Search button: circular, white bg, border, with magnifying glass SVG inside
