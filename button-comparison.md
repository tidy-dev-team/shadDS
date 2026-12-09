# Velocity Button: comparison & insights

**Subject:** the **Velocity Button** (Figma: Velocity Design System – Components, component set `Button`, node `2:923`).

**Benchmarks:**
- **ShadCN Button**: our code component, `src/components/ui/button.tsx` (+ tokens in `src/app/globals.css`)
- **Kido Button**: Figma: Kido – DS, component set `button`, node `98:899`

Values come from the code and from the Figma nodes and variables. Colors are light mode. ShadCN colors are `oklch` tokens; the hex values are close approximations.

Each row says how Velocity compares to the two benchmarks:
- ✅ Velocity is on par or ahead
- ⚠️ worth reviewing
- ❌ a gap to fix

## 1. Side-by-side, with an insight for Velocity

| Area | Aspect | Velocity Button (subject) | ShadCN Button | Kido Button | Insight for Velocity |
|---|---|---|---|---|---|
| **Foundation** | Source | Figma component set. Its description points to `src/components/ui/velocity-button.tsx` | Base UI `Button` primitive + `cva` (Tailwind) | Figma component set | ❌ The referenced code file doesn't exist in this repo. Either build it (e.g. on top of the ShadCN Button) or fix the description so it doesn't point to a missing source |
| | Variant count | 12 variants × 3 sizes × 5 states = **180** | 6 × 8 sizes = 48 (states come from CSS) | 3 types × 3 sizes × 6 states × 2 inverse = **108** | ⚠️ The largest set of the three, and it grows with every new style. See insight #1 below about splitting `Variant` into *style × tone* |
| **API** | Property names | `Variant`, `Size`, `State` | `variant`, `size` | `type`, `size`, `state`, `inverse` | ✅ Lines up 1:1 with ShadCN's `variant`/`size`, which makes Code Connect mapping easy. `State` is Figma-only (in code it comes from CSS), which is expected |
| | Label | `Label` text prop ("Button") | `children` | `✏️ label` text prop | ✅ On par |
| | Icons | **Left icon only**: `Left icon` boolean. The icon is a fixed "plus" and **can't be swapped** | Any icon, at the start or end (`data-icon="inline-start"` / `"inline-end"` adjusts padding) | **Left + right**: booleans + `🔁 icon L` / `🔁 icon R` instance-swap slots | ❌ Add a right-icon slot, and turn both into instance-swap properties (the Kido pattern). Today designers have to detach the button to use any icon other than "plus" |
| **Variants** | Names | `primary`, `primary-outline`, `secondary`, `secondary-outline`, `ghost`, `contrast`, `danger`, `danger-outline`, `glass`, `ai-primary`, `ai-outline`, `ai-secondary` | `default`, `outline`, `secondary`, `ghost`, `destructive`, `link` | `contained`, `outlined`, `ghost` | ❌ The richest coverage. ⚠️ The names mix two axes (style = solid / outline / soft, tone = primary / danger / ai), so not every combination exists. See insight #1 |
| | Solid primary | `primary`: brand blue **#2251FF**, white text | `default`: near-black (≈ #171717) | `contained`: indigo #615FFF | ✅ Clear brand identity |
| | Outline | `primary-outline` (blue #2452E9 stroke + text) and `secondary-outline` (#D9D9D9 stroke, white fill) | `outline`: neutral border on background | `outlined`: neutral #E2E8F0 stroke | ✅ Covers both the brand and neutral outline that the others split or lack |
| | Destructive | `danger`: **solid** #E12D33; `danger-outline`: #D51B28 stroke + text | `destructive`: **soft** 10% red tint | — | ⚠️ No soft danger. ShadCN's default destructive is soft. Velocity already has `color/bg/error-subtle` (#FFEAE8), so a `danger-secondary` would match the `ai-secondary` pattern |
| | Link | — | `link`: text only, underline on hover | — | ⚠️ Missing. Add one if product needs inline text actions; otherwise document that `ghost` is the replacement |
| | High-contrast | `contrast`: #111 fill, white text | — (`default` is already near-black) | `inverse=yes` set | ✅ Has a dark button. ⚠️ But nothing is built for *dark backgrounds* (see Theming) |
| | Special | `glass`, `ai-primary` (gradient #2251FF → #1E48DF), `ai-outline`, `ai-secondary` (blue @ 12%) | — | — | ⚠️ Unique to Velocity. ❌ The `ai-primary` gradient is a raw value, not bound to a variable. ⚠️ The token `color/ai-violet` resolves to **blue #2452E9**, so the name doesn't match the value. ⚠️ `glass` has no blur or transparency in Figma. It's white + a stroke, so it looks almost the same as `secondary-outline` |
| **Sizes** | Names / default | `sm`, `md`, `lg`; default `sm` | `xs`, `sm`, `default`, `lg` + 4 icon sizes; default `default` | `s`, `m`, `l`; default `s` | ✅ All three default to **32px**, so they're compatible |
| | Heights | 32 / 40 / 48 px | 24 / 28 / 32 / 36 px | 32 / 40 / 48 px | ✅ Matches Kido. ❌ Differs from code: ShadCN tops out at 36px, so Velocity `md`/`lg` have no equivalent in code. Dense UIs (toolbars, tables) have no 24–28px option |
| | Icon-only sizes | None | 24 / 28 / 32 / 36 px squares | None | ❌ Add an icon-only (square) option per size. It's a very common pattern that both Figma kits are missing |
| | Horizontal padding | 12 / 16 / **24** px | 10px (8px on xs), −2px on the icon side | 12 / 16 / 20 px | ⚠️ The `lg` padding of 24 is generous next to a 14px label. Kido uses 20. Consider trimming the side padding next to an icon, like ShadCN does |
| | Gap (icon ↔ label) | **8px** | 6px (4px on xs/sm) | 4px | ⚠️ The widest gap of the three. Consider 6px |
| **Shape** | Corner radius | **6px** at all sizes | 10px (8px on xs/sm) | 8px at all sizes | ⚠️ The sharpest of the three. It's a valid brand choice, but if Velocity is built on ShadCN, set `--radius` so `rounded-lg` = 6px |
| | Border | 1px inside stroke on outline / glass / ai-outline only | 1px border always there (transparent by default) | 1px on `outlined` only | ⚠️ In code, keep a transparent 1px border on every variant (the ShadCN approach), so solid and outline buttons stay the same width (Figma shows 73 vs. 75px) |
| **Typography** | Font | McKinsey Sans **Regular (400)** | Geist Sans Medium (500) | Inter Medium (500) | ⚠️ Both benchmarks use **Medium**. Regular can look weak on solid fills. Check whether McKinsey Sans Medium is available |
| | Font size | **14px at every size** | 14px (12 / 12.8 on xs / sm) | 14px (s) / 16px (m, l) | ⚠️ A 48px button with 14px text is unbalanced. Follow Kido and use 16px on `md`/`lg` |
| | Line height | Auto | 20px (`text-sm`) | 100% (text style) | ⚠️ Not bound to a text style. Create button label text styles so the type is tokenized |
| **Icons** | Icon size | 16px at every size (1.33px stroke) | 16px (12 / 14 on xs / sm) | 16px (s) / 20px (m, l) | ⚠️ Scale icons with size (20px on `md`/`lg`, as Kido does) |
| **States** | Hover | Swaps to a darker token (primary → #1E48DF; glass → #F0F0F0) | Opacity/tint change (`primary/80`, `muted` bg) | Overlay layer (12% black) on contained; indigo tint on outline/ghost | ✅ Token swaps are explicit and easy to hand off |
| | Pressed | `pressed` variant exists, but on `primary` it has **the same fill as default** | 1px move down (`translate-y-px`) | 20% black overlay on contained; stronger tint on outline/ghost | ❌ No visible pressed feedback. Add `bg/brand-active` style tokens (Velocity already has `bg/tertiary-active` for neutrals) or use Kido's overlay approach |
| | Focus | Separate **4px** ring layer, #2251FF, 12px radius, ~6px outside the button | 3px ring at `--ring` / 50% + border change | 2px outside stroke, #615FFF @ 50% | ⚠️ The heaviest ring of the three, and it's a loose rectangle instead of a stroke or effect on the button. Consider a 2–3px ring with an offset. Confirm neutral variants use `border/focus-neutral` (#646464) |
| | Disabled | Whole component at **50% opacity** | 50% opacity + `pointer-events: none` | Dedicated tokens: bg #62748E @ 12%, text #CAD5E2 | ✅ Matches code. ⚠️ Opacity over colored or AI fills can be hard to read. Kido's token approach gives more control |
| | Loading | — | — | `loading` state: label hidden, spinner shown | ❌ Missing. Add a `loading` state (spinner keeps the button width, label hidden) |
| | Invalid / expanded | — | `aria-invalid` (red ring), `aria-expanded` (stays in hover look) | — | ⚠️ Code-only states. Document how they look in Velocity (e.g. `danger-outline` ring for invalid) |
| **Theming** | Dark mode / dark backgrounds | Not modeled (no inverse or dark variants) | `.dark` token overrides | `inverse=yes` variants with `*-inverse` tokens | ❌ No guidance for buttons on dark or brand surfaces. Add dark-mode values to the variables (preferred) or an `inverse` property |
| | Token naming | `color/bg/brand`, `color/text/on-color`, `color/border/focus`, `radius/md`, `spacing/*` | `--primary`, `--secondary`, `--destructive`, `--muted`, `--ring`, `--radius` | `system/*`, `components/button/*` | ✅ Clean semantic naming. ⚠️ Two slightly different brand blues are in use (#2251FF for bg, #2452E9 for text and border). Confirm that's intended |

## 2. Insights: what to fix in Velocity, in priority order

| # | Priority | Insight | Evidence | Recommended fix |
|---|---|---|---|---|
| 1 | High | **The `Variant` list mixes style and tone** | `primary` / `primary-outline`, `danger` / `danger-outline`, `ai-primary` / `ai-outline` / `ai-secondary`, but no `danger-secondary` or `secondary-ai` | Split into `Style` (solid / outline / soft / ghost) × `Tone` (brand / neutral / danger / ai). That covers every combination, fills the gaps (soft danger), and maps cleanly onto ShadCN's `cva` |
| 2 | High | **No code implementation** | The description references `velocity-button.tsx`, which is missing | Build Velocity on top of the existing ShadCN Button: extend `buttonVariants` with Velocity's variants and point the tokens at Velocity variables |
| 3 | High | **No pressed feedback** | Primary `pressed` = default fill | Add `*-active` tokens or an overlay (Kido uses 20% black) |
| 4 | High | **Icons are too limited** | Fixed "plus" on the left only | Instance-swap slots on the left **and** right; size 16 / 20 / 20 by size |
| 5 | Medium | **No loading state** | Kido has one | Add `State=loading` with a spinner |
| 6 | Medium | **No icon-only buttons** | ShadCN has 4 sizes | Add a `Content` property (label / icon-only) or a separate `Icon Button` set |
| 7 | Medium | **Type doesn't scale and reads light** | 14px Regular at 32–48px heights | Medium weight; 16px on `md`/`lg`; bind to text styles |
| 8 | Medium | **No dark-surface support** | Kido has `inverse`; ShadCN has `.dark` | Add dark-mode values to the color variables |
| 9 | Low | **Size gap with code** | Velocity 32–48 vs. ShadCN 24–36 | Agree on one scale. Either add `xs`/`2xs` to Velocity or move ShadCN's sizes up to 32/40/48 |
| 10 | Low | **Token hygiene** | Unbound `ai-primary` gradient; `ai-violet` is blue; two brand blues | Bind the gradient stops to variables, rename `ai-violet`, merge the blues or document why there are two |
| 11 | Low | **Heavy focus ring** | 4px ring vs. 2–3px in both benchmarks | 2–3px ring with an offset, applied as a stroke or effect instead of a separate layer |
| 12 | Low | **Spacing details** | 8px gap, 24px `lg` padding | 6px gap; 20px `lg` padding; trim padding on the icon side |

## 3. Where Velocity is already ahead

- **The widest variant coverage:** brand + neutral outlines, `contrast`, `glass` and a full AI family. Neither benchmark has these.
- **Hover is token-driven** (`bg/brand-hover`, `bg/tertiary-hover`), which is clearer for handoff than ShadCN's opacity tricks.
- **Its size scale (32/40/48) matches Kido**, and its default size (32px) matches both benchmarks.
- **Its property names match ShadCN's** (`Variant`/`Size`), so a Code Connect mapping is straightforward.
