---
kind: tokens
revision: 5
status: review-required
source_url: https://www.figma.com/design/Ynmq1VOvQbzdeHBGMW0btS/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: fd1847ce5c53ac49b69b8e5cc2602fda88a2151e2e4063eb327cf665b8df19db
content_hash: dae45718aa74b56c79e64a1ce4c3b457d2c5f4abdd1cc4736b4f40d39241ceb5
open_questions: 0
---
# 학생 색 역할 제안

Student Figma file/node and when it was read:

- File `Ynmq1VOvQbzdeHBGMW0btS` (Airbnb UI Kit — Community), node `245:3518` ("Colors", 720×82 swatch sheet).
- Read on 2026-11-19 by `pnpm ds:figma "<node link>"`, run by the AI from the hook's cached read (0 Figma calls). First import: the sample colors are gone and the 20 Figma colors are now the palette.
- Facts file used: `node_modules/.cache/ds-figma/facts-Ynmq1VOvQbzdeHBGMW0btS-245-3518.md` (variable names/values + the sheet's own group labels).
- Typography stays at the starter defaults. The 2 imported text styles became `--text-type-*` tokens; no typography plan and no typography question are mixed into this color plan.

Basis for the role choices (all of it from the imported swatch sheet):

- The sheet groups its swatches and labels each group in Figma's own words: Shades and Neutrals = "Colors used for backgrounds, text, dividers, etc."; Primary = "Colors used for logos and icons"; Gradients = "Colors used for different primary button states"; Accents = "Colors used for icons, discounts, links."
- Figma did not send the values of Gradient 01/02/03, so no gradient token exists. The declared button-state colors are therefore unavailable, and the primary button states below are built from the solid swatches that were sent.
- No Figma variable declares any of the 16 standard semantic roles, so **every row below is an AI proposal** made from the Figma group names, the group labels and the ramp order. Nothing here is a declared Figma semantic.

Known gaps the student should see before approving:

1. `warning` has no candidate: the 20 imported colors contain no amber or orange. The proposal shares the Error red and stays a visible gap until an amber variable is added in Figma and re-imported.
2. `on-primary` white on `primary-02` is about 3.5:1, under the 4.5:1 minimum for small text. It is the Airbnb look; the kit never adjusts a color automatically, so this stays as a recorded warning.
3. `primary-hover` (`#F6475F`) and `primary` (`#FF385C`) are nearly the same lightness, so the hover step is subtle. The file has only these two Primary swatches.
4. Unbound primitives (`shade-02-5`, `shade-02-30`, `neutral-02`, `neutral-04`, `neutral-08`, `accent-01`, `error-01`) stay usable as primitives; no role is invented for them.

Question the student decided (one bundled choice, asked in chat):

- Q1: Use these 16 proposed roles, or change some of them? — answered below in 학생 검토; the roles answer is not the plan approval.

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 (예: 0:1) | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | Figma group "Shades" is labelled "Colors used for backgrounds, text, dividers, etc."; Shade 01 is the pure white of that group, so it is the page background. AI proposal. |
| surface | neutral-01 | 245:3518 | #F9F7F4 | Lightest swatch of the "Neutrals" group, labelled for backgrounds too; panels, inputs and secondary sections sit one visible step away from the white page without inventing a color. Updated to match HomePage and ListingDetailPage warm off-white background. AI proposal. |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | Deliberate reuse of shade-01: menus, popovers and modals come back to white and are separated by --shadow-md / --shadow-lg, because the palette has no third background color. AI proposal. |
| border | neutral-03 | 245:3518 | #DDDDDD | "Neutrals" is labelled for dividers; Neutral 03 is the mid-light step of that ramp, the usual hairline for card and input outlines. AI proposal. |
| border-input | neutral-04 | 245:3518 | #D3D3D3 | One step darker than the default border; used for interactive input containers (expanded search bar) that need a visible but not strong outline. AI proposal. |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | Two steps darker in the same Neutrals ramp, for outlines that must stay visible on white (input outlines, hovered or pressed outlines). AI proposal. |
| border-subtle | neutral-02 | 245:3518 | #EBEBEB | Lightest neutral that still shows a hairline on white; used for the main navigation border, compact search pill, and user menu pill — elements that need separation without visual weight. AI proposal. |
| text | shade-02 | 245:3518 | #222222 | "Shades" is labelled for text and Shade 02 is the near-black of that group; about 15.9:1 on shade-01. AI proposal. |
| text-secondary | neutral-07 | 245:3518 | #717171 | Darkest Neutral that still reads as secondary text; about 4.9:1 on shade-01, so it passes AA for normal text. AI proposal. |
| text-disabled | neutral-06 | 245:3518 | #B0B0B0 | One step lighter than text-secondary in the same ramp; disabled text is exempt from the contrast minimum. AI proposal. |
| text-tertiary | neutral-08 | 245:3518 | #5E5E5E | Between text-secondary (#717171) and text in darkness; used for placeholder text in compact search fields that must be readable but clearly subordinate to labels. AI proposal. |
| primary | primary-02 | 245:3518 | #FF385C | Figma group "Primary" (labelled "Colors used for logos and icons"); Primary 02 is the saturated brand red of the two swatches. AI proposal. |
| primary-hover | primary-01 | 245:3518 | #F6475F | The only other swatch in Figma's "Primary" group, so the hover state stays inside the declared primary pair instead of borrowing from another group. AI proposal. |
| primary-active | accent-02 | 245:3518 | #D03660 | The palette has no third primary swatch and the button-state Gradients were not sent by Figma; Accent 02 is the darkest warm red available (4.8:1 with white), so the pressed state visibly darkens. AI proposal. |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White labels on the brand red, as in the Airbnb kit; about 3.5:1 on primary-02, recorded as a gap above rather than fixed by changing a color. AI proposal. |
| danger | error-02 | 245:3518 | #C13515 | Figma group "Error"; Error 02 is its strong foreground red (about 5.5:1 on shade-01) while Error 01 #FEF8F6 is the pale error background. AI proposal. |
| success | discounts | 245:3518 | #008A05 | The only green among the 20 imported colors; Figma's "Accents" note names it as the discount color, i.e. the positive meaning. About 4.5:1 on shade-01. AI proposal. |
| warning | error-02 | 245:3518 | #C13515 | No amber or orange exists in the imported palette (all 20 colors checked), so warning shares the Error red until an amber variable is added in Figma and re-imported. Recorded gap, AI proposal. |
| info | link | 245:3518 | #004CC4 | The only blue in the palette, declared as "Link" in the "Accents" group ("Colors used for icons, discounts, links"); about 7.4:1 on shade-01. AI proposal. |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 2.17:1 | disabled (exempt) |
| text-disabled | surface | 2.02:1 | disabled (exempt) |
| text-disabled | surface-raised | 2.17:1 | disabled (exempt) |
| text-tertiary | bg | 6.48:1 | pass |
| text-tertiary | surface | 6.05:1 | pass |
| text-tertiary | surface-raised | 6.48:1 | pass |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 5.54:1 | pass |
| warning | surface | 5.18:1 | pass |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## 학생 검토

- Q: Use these 16 proposed roles (bg, surface, surface-raised, border, border-strong, text, text-secondary, text-disabled, primary, primary-hover, primary-active, on-primary, danger, success, warning, info), or change some of them? → A: "Use these roles" — all 16 mappings accepted as proposed, including warning sharing the Error red because the imported palette has no amber, on-primary staying white at ≈3.5:1, and primary-hover staying inside the Primary pair. (AI proposal, chosen in chat)
- Q (revision 3): Add 3 new roles — border-subtle (neutral-02, #EBEBEB), border-input (neutral-04, #D3D3D3), text-tertiary (neutral-08, #5E5E5E) — for the Navigation component. → A: "Use these roles" (AI proposal, chosen in chat during Navigation plan approval).
- open_questions is 0 because no question is left unanswered.
- Next steps: after the student approves revision 3, the AI writes `status: approved` and runs `pnpm ds:apply-token-plan docs/plans/tokens.md`.
- Any content change after approval needs a new revision and a new approval. No direct `.ds` edits.
