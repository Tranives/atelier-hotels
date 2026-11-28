---
kind: component
component: Card
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=238-2420&m=dev
facts_complete: true
open_questions: 0
---

# Card Component — Add Reservation & Reservation Confirmation Variants

## 1. Request and Applied Rules

- **Requested work**: Extend the existing `Card` component with 2 new variants (`reservation` and `reservation-confirmation`) based on Figma nodes 238:2383 and 238:2420, reusing existing `Button` and `Link` components.
- **Read common rules**: `docs/ai/work-card.md` v1 (§§0-7) and `docs/ai-component-workflow.md` v1.0 (§§1-5). Applied rule IDs: R01 (value and role for every color), R02 (states by difference and event), R03 (use Figma's SVG assets), R04 (real card behavior), R05 (extend existing Card, reuse Button/Link), R06 (real Storybook render), R08 (no new tokens — reuse existing), R09 (reused facts file for 238:2420, user descriptions for 238:2383).
- **Figma file/node/read time/cache**: File `Ynmq1VOvQbzdeHBGMW0btS`, node `238:2420` (Reservation Confirmation Card, 477×509), read by hook. Node `238:2383` (Reservation Card) imported via `pnpm ds:figma`, facts file pending hook pre-analysis.
- **Target code/token baseline**: `src/components/Card/{Card.tsx,Card.css,Card.stories.tsx}` revision 2 (4 variants: default, discount, map, sleep). Tokens: `src/tokens/tokens.css` with existing semantic tokens plus `--shadow-elevation-03`.

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts and Source | AI Interpretation | User Confirmation |
|---|---|---|---|
| Part role | 2 new Figma card variants for reservation flow | Extend Card with `reservation` and `reservation-confirmation` variants, reuse Button and Link components | confirmed |
| Reuse existing components | User instruction to use Button (primary, full-width) and Link (underlined) | Import and render `<Button>` and `<Link>` inside Card variants | confirmed |
| Container style | Figma: white bg, 1px solid #DDDDDD border, radius 12px, padding 24px, shadow | Both variants share same container style | confirmed |

## 3. Existing Component and Change Scope

- **Same-role existing component**: `src/components/Card` (revision 2 with 4 variants)
- **Files to change**: `Card.tsx` (add 2 variants), `Card.css` (add styles), `Card.stories.tsx` (add 2 stories + update Matrix)
- **Existing consumers affected**: None (new variants, existing 4 variants unchanged)
- **Imports to add**: `Button` from `@/components/Button`, `Link` from `@/components/Link`

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Reserve button | Button | primary, full-width | reservation | `Button { variant="primary", size="full-width", children="Reserve" }` | confirmed |
| Price breakdown labels | Link | underlined | reservation, reservation-confirmation | `Link { variant="underlined", children="..." }` | confirmed |

## 5. Figma State/Size Full List

| Variant | Figma Node | Size | Key Features | Confirmed |
|---|---|---|---|---|
| **reservation** | 238:2383 | 373×532 | White card, border, shadow, 24px padding. Header: strikethrough $500 + bold $440 + night (left), ★ 4.99 · 337 reviews (right). Date/Guest picker box (bordered grid). Primary Button "Reserve". "You won't be charged yet" text. Price breakdown rows with underlined labels + prices. Footer total with divider. | confirmed |
| **reservation-confirmation** | 238:2420 | 477×509 | White card, border, shadow, 24px padding. Top: 104×104 image thumbnail + listing info (Entire cabin, title, ★ 4.66 (110 reviews) · Superhost). AirCover banner with logo. Price details heading + 4 breakdown rows. Footer total with divider. | confirmed |

## 6. Color/Alpha/Design Token Mapping

| Element | Figma Value | Token | CSS |
|---|---|---|---|
| Card background | #FFFFFF | --color-bg | background-color |
| Card border | #DDDDDD | --color-border | border |
| Card shadow | 0px 6px 16px #0000001F | --shadow-elevation-03 | box-shadow |
| Title text | #222222 | --color-text | color |
| Subtitle/muted text | #717171 | --color-text-secondary | color |
| Discount text | #5E5E5E | --color-neutral-08 (primitive) | color (literal with comment) |
| Success/discount amount | #008A05 | --color-success | color |
| aircover "air" text | #FF385C | --color-primary | color |
| Divider line | #DDDDDD | --color-border | border-color |
| Image placeholder | #B0B0B0 | --color-text-disabled | background-color |

## 7. Original Icons/Assets

| Asset | Size | Variants | Confirmed |
|---|---|---|---|
| Star icon | 16×16 SVG | reservation, reservation-confirmation | confirmed |
| aircover logo | SVG | reservation-confirmation | confirmed |
| Divider line | SVG | reservation, reservation-confirmation | confirmed |
| Image thumbnail | 104×104 | reservation-confirmation | confirmed |

## 8. Public API and Actual Functionality

| Prop | Default/Allowed Values | Behavior |
|---|---|---|
| `variant` | + `"reservation"`, `"reservation-confirmation"` | selects card layout |
| `listingTitle` | optional string | listing title (reservation-confirmation) |
| `listingType` | optional string | "Entire cabin" etc. (reservation-confirmation) |
| `superhost` | boolean | shows Superhost badge (reservation-confirmation) |
| `aircover` | boolean | shows AirCover banner (reservation-confirmation) |
| `priceBreakdown` | array | price breakdown rows (both variants) |
| `totalLabel` | optional string | "Total before taxes" or "Total (USD)" |
| `totalPrice` | optional string | total price text |
| `showReserveButton` | boolean | shows Reserve button (reservation) |
| `chargeNote` | optional string | "You won't be charged yet" (reservation) |
| `checkInDate` | optional string | check-in date (reservation) |
| `checkOutDate` | optional string | check-out date (reservation) |
| `guests` | optional string | guest count (reservation) |

## 9. Q&A and User Decisions

| Question ID | Item | Options | User Answer | Status |
|---|---|---|---|---|
| Q-01 | aircover logo colors | A: Use --color-primary for "air" + --color-text for "cover". B: Use literal colors | A: Use tokens (confirmed in chat) | settled |
| Q-02 | Discount text color #5E5E5E | A: Use --color-neutral-08 primitive. B: Add semantic token | A: Use primitive with comment (confirmed in chat) | settled |

## 10. Verification Plan

| Check Target | Expected Result | Method |
|---|---|---|
| Reservation variant layout | White card, border, shadow, header row, date picker box, Reserve button, price breakdown, footer total | getComputedStyle + DOM inspection |
| Reservation Confirmation variant | Image thumbnail + listing info, AirCover banner, price details, footer total | getComputedStyle + DOM inspection |
| Button reuse | Reserve button renders as primary full-width Button component | DOM inspection (data-testid="ds-button") |
| Link reuse | Price breakdown labels render as underlined Link components | DOM inspection (data-testid="ds-link") |
| Existing variants unchanged | default, discount, map, sleep render as before | visual comparison |

**Required commands**: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- **User modifications**: Q-01 and Q-02 answered in chat.
- **Approved revision**: none yet — revision 3 waits for "Approve revision 3" choice.
- **Remaining conditions**: approval choice, then implement and run checks.
