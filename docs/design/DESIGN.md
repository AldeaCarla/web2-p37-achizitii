# DESIGN — P37 – Achiziții publice

<!-- graffino-agentic:begin v1 -->
> The design guardrails for this app. Every UI change follows them. A change to a
> token or a rule here is a PROPOSAL (AGENTS.md → The gate).

## Where designs live

Draw new or changed screens in `mocks/<DS-id>.html` with the approved tokens.
Show the repository-local mock to the student and record approval before implementation.

## Procedure for any UI change

1. **Find the design.** Resolve the screen's `DS-` ID in `registry.yaml` and open
   its mock (`mocks/`) and screenshots (`screens/`). A **new or changed screen**
   needs its design first: draw the mock (status `draft`), show it in the conversation,
   and build only after the student confirms it (status `approved`). Never
   extrapolate a screen.
2. **Reuse first.** Use an existing component from `registry.yaml` (kind
   `component`). A new component needs a reason in the plan.
3. **Tokens only.** Colors, sizes, spacing, radii, shadows, fonts and durations come
   from the tables below. No raw hex, px or font name in component code.
4. **Cover every state:** default, hover, focus, active, disabled; empty, loading,
   error, success; long text, many items, one item; light and dark.
5. **Screenshot and compare** (command in AGENTS.md section 2): every changed screen,
   light and dark, at the smallest and largest supported size. Save as
   `screens/<DS-id>.<light|dark>.png`. Look at each one before you report.
6. **Record.** Update `registry.yaml` (new DS- ID, status `implemented`, source
   file). A reusable UI practice becomes
   a `candidate` pattern.

## Guardrails

**Color and contrast**
- Text contrast ≥ 4.5:1 (≥ 3:1 for text ≥ 18.66 px bold / 24 px). Icons, borders of
  inputs and focus rings ≥ 3:1 against their background. Check both themes.
- Color never carries meaning alone: pair it with an icon or text.
- Dark mode uses its own token values, not inverted light values.

**Layout and spacing**
- Spacing comes from the scale only. Align to the grid; equal gaps for equal
  relationships.
- No horizontal scroll at the smallest supported width. Long text wraps or truncates
  with the full value available (tooltip or detail view).

**Typography**
- Only the type scale below. One primary heading per screen. Sentence case for
  labels, buttons and headings.

**Interaction and accessibility**
- Every control is reachable and usable with the keyboard, with a visible focus ring.
- Hit targets ≥ 44 × 44 px on touch, ≥ 24 × 24 px with a pointer.
- Every icon-only control has an accessible name (`aria-label` / accessibility label).
- Motion respects `prefers-reduced-motion` / Reduce Motion; durations from the tokens.

**Copy**
- Plain, short, active voice. Buttons name the action ("Install", not "OK").
- Error text says what happened and what to do next. No raw error codes alone.
- Terms from `CONTEXT.md` only.

**States**
- Empty states explain what will appear and offer the next action.
- Loading shows within 100 ms of a wait; skeletons keep the final layout.
- Destructive actions ask for confirmation or offer undo.

<!-- graffino-agentic:end -->

## Source

The student approved the palette, typography, identity, and responsive layout for P37.
Reference mock tokens live in `mocks/p37.css`. Implementation tokens live in `../../app/globals.css`.
Review previews at 1440 × 900 and 390 × 844, in light and dark. Check reflow at 320 px.
The theme control defaults to the system preference and supports explicit overrides.

## Approved tokens

### Color

| Token | Light | Dark | Use |
|---|---|---|---|
| Pearl / night | `#FAF8FC` | `#191522` | Page background |
| Surface | `#FFFFFF` | `#241D31` | Header, cards and login panel |
| Secondary | `#EEE6F8` | `#312642` | Empty state and secondary controls |
| Deep violet | `#493266` | `#493266` | Primary surfaces and actions |
| Pastel lila | `#DDD0F0` | `#DDD0F0` | Hero supporting text, dark theme links |
| Satin gold | `#C4A15D` | `#C4A15D` | Details and symbols on violet |
| Lavender | `#BBA3DE` | `#BBA3DE` | Focus ring in dark mode |
| Text | `#261A36` | `#F1EAF9` | Body text and headings |
| Muted text | `#5C4D6C` | `#C9BBD8` | Supporting copy |
| Control border | `#7D6A90` | `#A18BB7` | Input and selector outlines |
| Focus ring | `#694198` | `#BBA3DE` | Keyboard focus |
| Error text / surface | `#8A294D` / `#F9E9EF` | `#FFBAD1` / `#42243A` | Inline sign-in error |

Use deep violet and its contrast pairs for actions and text. Gold accents on pale
surfaces are decorative. Keep surfaces flat and accents small.

### Typography and layout

Use Georgia for headings and the system sans-serif for body copy and controls.
The homepage heading scales from 2.35 to 4.25 rem. Login uses 2 to 2.75 rem.
Spacing uses .5, 1, 1.5, 2 and 3 rem. Card radius is 1 rem.
Controls have a minimum height of 2.75 rem. The login panel is at most 28 rem.
Cards stack below 46 rem. Below 24 rem, the theme controls and password row wrap.

### Screen states

- Homepage shows the informational cards and empty state until a verified import.
- Explain that risk signals deserve review and accusations require independent evidence.
- Login shows a visible keyboard outline, password visibility toggle and back link.
- The mock supports `?state=focus`, `?state=loading`, and `?state=error` for review.
  Form submission in the mock demonstrates loading and a generic error locally.
  Production sign-in behavior is verified separately against real services.
- Error and loading messages have announcement roles. The button is disabled while loading.

## Code findings

The implemented homepage uses document, civic building, briefcase and warning symbols.
The login back link reads “Înapoi la pagina principală”.
Use the registry for desktop and mobile captures of the implemented screens.

## Verification

Run `node scripts/capture-design.mjs http://127.0.0.1:3100` with the app running.
The registry references full-page PNGs at both approved viewport widths. Review the
screens alongside the mockups. The app persists the selected theme in a preference
cookie scoped to P37.
