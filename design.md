# Enviolo Design System: design.md

Single reference for design/build Enviolo interfaces across **web, app and AI-assisted development**. Written for people and AI tools (Claude, Cursor, Claude Code). Generating UI: follow file before any default habit.

- **Version:** v0.8.3, December 2026
- **Repository:** [github.com/enviolo/enviolo-design-system](https://github.com/enviolo/enviolo-design-system). Latest tokens, components, docs site, changelog; released versions = git tags.

Values (token definitions, hex, ramps) live in `tokens/tokens.css`, only token file products copy (with `tokens/fonts/` folder beside it). Not repeated here. Visual examples on docs site in repository (see section 12).

---

## Rules (read first)

1. **Pick backbone by surface.** React app → shadcn/ui components. Website, CMS template or plain HTML → Enviolo CSS (`tokens/components.css`), written as base class plus attributes: `class="btn" data-variant="secondary"`. Never mix both in one surface. `components.css` lacks component = not in system: ask, or add first (section 1).
2. **Semantic tokens only** (`--background`, `--primary`, `--muted`, `--border`, `--ring`, `--accent`, status tokens). Never hard-code hex, oklch or Tailwind palette classes such as `bg-stone-100` in components.
3. **Never rename tokens.** Enviolo change values, not names. Keep shadcn naming so components stay drop-in.
4. **One primary action per view.** Second rank by surface: secondary on plain backgrounds, outline on cards, dialogs, imagery. Repeated actions = ghost.
5. **Controls round, containers soft.** Controls use `--radius-2xl` (reads as pill at control heights). Containers use soft corners.
6. **Icons by Tabler name.** Label icon-only buttons.
7. **Brand colour for brand moments only.** Enviolo ramp go in gradients, charts, illustrations, never buttons, text, borders.
8. **Must work in light and dark**, no horizontal scroll from 320px.
9. **Sentence case**, actions named by outcome ("Place order", not "Submit").
10. Unsure: ask, don't invent new token.

---

## 1. Architecture and defaults

### 1.1 Layers

Each layer change only values in layer below, never names.

| Layer | What it is | Used for |
|---|---|---|
| **Enviolo tokens** | Values: ramps, modes, status, accent, focus, type, icons | Everything Enviolo-specific |
| **Shared contract** | shadcn token names and **Rhea** style (compact, rounded controls, soft containers) | Every surface: CSS, Tailwind, Figma |
| **shadcn/ui** | React components copied into our codebase, owned by us | React apps |
| **Enviolo CSS** | Plain HTML/CSS in `tokens/components.css`, in shadcn vocabulary, modelled on Basecoat. No third-party library loaded | Websites, CMS templates, static pages |
| **Figma** | shadcncraft kit; variables named exactly like CSS tokens | Design, handoff |

- React apps run on **Tailwind v4**; Tailwind mapping in `tokens.css` for them. Enviolo CSS = plain CSS, no build step.
- Production dark mode use `.dark` **class** on `<html>` (what shadcn expects).
- **Same vocabulary, different syntax.** Variants (primary, secondary, outline, ghost, link, destructive) and sizes (sm, default, lg, icon sizes) mean same on every surface. Write specs in these names, then translate. Primary is default in both: shadcn name it `default`, Enviolo CSS omits `data-variant`.

| Intent | shadcn/ui (React) | Enviolo CSS (HTML) |
|---|---|---|
| Primary, default size | `<Button>` | `<button class="btn">` |
| Outline, small | `<Button variant="outline" size="sm">` | `<button class="btn" data-variant="outline" data-size="sm">` |
| Destructive, large | `<Button variant="destructive" size="lg">` | `<button class="btn" data-variant="destructive" data-size="lg">` |

- **Adding web component:** port into `components.css` with tokens only, states as solid token fill (7.1), check in light and dark.

### 1.2 Defaults

| Setting | Default |
|---|---|
| Theme | Match system |
| UI font | Source Sans 3 |
| Code font | Source Code Pro |
| Icons | Tabler (outline) |
| Style | Rhea |
| Light mode | Neutrals Dawn · Background White · Accent Dawn 100 · Focus Copper (brand 300) |
| Dark mode | Neutrals Nocturne · Background Nocturne 950 · Accent Nocturne 800 · Focus Coral (brand 200) |

---

## 2. Tokens

### 2.1 Flow

Primitives (brand, neutral, status ramps) feed semantic tokens directly: light mode read Dawn steps (`--dawn-100`), dark mode read Nocturne steps (`--nocturne-800`), written into each token, no layer between. **Components read semantic tokens only.** Definitions and full Tailwind v4 `@theme` example: `tokens/tokens.css`.

### 2.2 Semantic tokens

Names = contract.

| Token | Use |
|---|---|
| `--background` / `--foreground` | Page, body text |
| `--card` / `--popover` | Cards, panels; menus, popovers, dialogs |
| `--muted` / `--muted-foreground` | Quiet surfaces, segmented track; secondary text |
| `--border` / `--input` | Borders, dividers; input outlines (shadcn reads `--input`) |
| `--primary` / `--primary-foreground` | Primary button fill and its text |
| `--secondary` / `--secondary-foreground` | Secondary (muted) button fill and its text |
| `--accent` / `--accent-foreground` | Hover and selected fills, text on them |
| `--card-foreground`, `--popover-foreground` | Text on card and popover surfaces |
| `--ring` | Focus rings, active fields |
| `--destructive`, `--success`, `--warning`, `--info` | Fills, icons, borders for status |
| `--{status}-foreground` | Text, icons on solid status fills |
| `--{status}-bg` / `--{status}-text` | Solid background and text of status pills, alerts |
| `--primary-hover`, `--secondary-hover`, `--destructive-hover` | Button hover fills (destructive hovers from `--destructive-bg` to `--destructive-hover`) |
| `--chart-1…5` | Chart series, ramp order |
| `--radius-4xl` / `-3xl` / `-2xl` / `-xl` / `--radius` | Cards, dialogs (capped 24px); frames; controls, menu panels, alerts, Item; menu and sidebar rows, tooltips; small containers (5) |
| `--font-sans` / `--font-mono` | Interface and code type |
| `--font-product` / `--font-script` | Secondary type: product names, boutique, heritage (section 4) |

`--sidebar-*` part of shadcn full theme, not defined yet; add when sidebar components arrive.

---

## 3. Colour

### 3.1 Enviolo colour ramp

For gradients, chart bars, volumetric effects. Imitate sky, so hue shift warm at light end to teal at dark end on purpose.

Tokens written in OKLCH, same as every ramp; official hex in comment beside each step (Figma, brand guidelines). OKLCH values round-trip to exact hex.

| Step | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Name | Ivory | Orange | Coral | Copper | Clay | Dusk | Twilight | Coffee | Nightfall | Midnight | Pearl Black |

Tokens: `--brand-50…950`. Names = labels only, no `--brand-coral`. Hex values: `tokens/tokens.css`.

**Gradient recipes** (numbers = ramp steps)

- **Organic hero** (preferred): `radial-gradient(ellipse 1200px 760px at 100% 100%, 50 0%, 100 10%, 200 20%, … 900 90%, 950 100%)`: all 11 steps at even 10% intervals, glow in bottom right corner, dark far side under text. Even spacing avoid visible bands where step spacing change. Animated hero eases dark end: 800 80%, `oklab` mix 35% 800/900 89%, mix 60% 900/950 99%, 950 117%. Hard stop at 950 100% show arc while glow low; 900 as own stop read as teal ring. Optional one-time sunrise on load: centre rise from below bottom edge while opacity go .25 to 1 (CSS `@property`, ~10s; static under `prefers-reduced-motion`). Faint noise overlay (~7% white) so dark steps don't band. Spec and CSS: docs site Patterns › Hero (`site/patterns/hero.html`).
- **Sunset, 11 steps**: `linear-gradient(90deg, 50 0%, 100 10%, 200 20%, … 900 90%, 950 100%)`, even 10% intervals. **Sunset, 4 steps**: `linear-gradient(90deg, 50 0%, 200 20%, 800 80%, 950 100%)`: same strip with fewer stops, max 10/255 per colour channel off (computed in sRGB), not visible.
- **Sky, 10 steps**: `linear-gradient(180deg, 950, 900, 800, 700, 600, 500, 300, 200, 100, 50)`, night on top, horizon below.
- **Glow, 3 steps**: `linear-gradient(120deg, 50, 100, 200)` · **Dusk, 3 steps**: `linear-gradient(120deg, 200, 500, 700)` · **Night, 3 steps**: `linear-gradient(180deg, 800, 900, 950)`
- **Horizon, 3 steps**: `radial-gradient(ellipse at 50% 100%, 200 0%, 500 45%, 900 100%)` · **Corner glow, 11 steps**: `radial-gradient(ellipse at 100% 100%, 50 0%, 100 10%, … 950 100%)`, size-agnostic version of Organic hero without motion or noise.
- **Volume, 9 steps** (hubs, spheres, product glow): `radial-gradient(circle at 34% 30%, 50, 100, 200, 300, 400, 600, 700, 800, 900)`

**Rules**

- One gradient per view, for brand moment.
- Never on buttons, text, borders, UI chrome. Primary buttons stay neutral (ink in light, near-white in dark).
- Cool end (Nightfall, Midnight, Pearl Black) pairs with Nocturne in dark mode.

**Charts.** Series follow ramp, lightest first, up to five: light 100 / 200 / 400 / 600 / 900, dark 50 / 100 / 200 / 400 / 600. Pale steps weak contrast, sit close in dark mode, so label every bar, don't rely on colour alone. Single series use `--chart-3`, first step clearing 3:1 in both modes. Bars = flat fills. **Gradient charts** (one value on one scale: gradient bar, gauge) run through `--chart-1…5`, no extra tokens; pale end weak against the track, value always in text; colours stay fixed along the track, the fill only reveals them (size the gradient to the track, not the fill). **Sparklines** in stat cards are exception: one smooth line stroked `--chart-4` to `--chart-3` over fade from `--chart-3` to transparent. Decorative; value always in text beside them.

### 3.2 Neutrals

Neutrals carry interface: nearly every semantic token read Dawn or Nocturne. Enviolo own ramps (OKLCH), 11 steps each, lightness stepping gradually (Dawn ends on Midnight at 950): **Dawn** (light), **Nocturne** (dark). Reference `var(--dawn-*)` and `var(--nocturne-*)`, never values (rule 2).

- Warm days, cool nights: light mode warm (Dawn), dark mode cool (Nocturne). Split deliberate.
- Ramps have no per-step names (unlike brand ramp). First table = lightness per step (OKLCH L, %); second show which semantic tokens read each step. Light read Dawn, dark read Nocturne; dash = no token uses step.

| Step | 50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 950 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Dawn (light) | 98.6 | 96 | 92 | 84 | 70 | 54.7 | 45.2 | 37.7 | 31.5 | 26.3 | 21.8 (Midnight) |
| Nocturne (dark) | 98.7 | 96.3 | 92.5 | 87.2 | 72.3 | 56 | 45 | 37.8 | 27.5 | 21.8 (Midnight) | 14.9 (Pearl Black) |

Tokens: `--dawn-50…950`, `--nocturne-50…950`. Values: `tokens/tokens.css`.


| Step | Dawn (light) | Nocturne (dark) |
|---|---|---|
| 50 | `--primary-foreground` | `--foreground`, `--primary`, `--secondary-foreground` |
| 100 | `--muted`, `--secondary`, `--accent` | — |
| 200 | `--border`, `--input`, `--secondary-hover` | `--primary-hover` |
| 300 | — | — |
| 400 | — | `--muted-foreground` |
| 500 | `--muted-foreground` | — |
| 600 | — | — |
| 700 | — | `--secondary-hover` |
| 800 | `--primary-hover` | `--border`, `--input`, `--secondary`, `--accent` |
| 900 | `--secondary-foreground` | `--muted`, `--primary-foreground` |
| 950 | `--foreground`, `--primary` | `--background`, `--card`, `--popover` |

Light mode: `--background`, `--card`, `--popover` white (`#ffffff`), not Dawn step.

### 3.3 Status colours

Primitives: Tailwind v4.3 `red`, `amber`, `green`, `blue`. Each status token take darker step in light mode, lighter in dark, so contrast hold on both.

- Meaning only: errors, warnings, success, information. Never decoration. Always pair colour with text or icon.
- Solid ramp steps, not tints, so values match Figma one to one.
- shadcn ships only `--destructive`. `--success`, `--warning`, `--info` = Enviolo additions, same pattern.

**Fill** (solid buttons, icons, borders): status token and text on it. Numbers = primitive step.

| Status | Primitive | Token | Light fill | Dark fill | Text on fill, light | Text on fill, dark |
|---|---|---|---|---|---|---|
| Destructive | red | `--destructive` | 600 | 500 | white | white |
| Success | green | `--success` | 600 | 400 | white | green 950 |
| Warning | amber | `--warning` | 500 | 400 | amber 950 | amber 950 |
| Info | blue | `--info` | 600 | 400 | white | blue 950 |

**Soft** (pills, banners): same steps for all four statuses.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--{status}-bg` | 50 | 950 | Pale background |
| `--{status}-text` | 700 | 300 | Text on that background |
| `--{status}-border` | 200 | 900 | Border on that background (shadcn custom-colour alert steps) |
| `--destructive-hover` | red 100 | red 900 | Destructive button hover |

---

## 4. Typography

| Role | Family | Fallback |
|---|---|---|
| Interface and content | **Source Sans 3** | `ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` |
| Code and token names | **Source Code Pro** | `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace` |
| Product names (secondary, `--font-product`) | **Volte Rounded**, geometric rounded sans | `ui-rounded, "SF Pro Rounded", system-ui, sans-serif` |
| Boutique and heritage (secondary, `--font-script`) | **Caveat**, handwriting script | `"Segoe Script", "Bradley Hand", cursive` |

Two secondary fonts add character in small doses: Volte Rounded for product and model names, Caveat for boutique and heritage moments. Neither for body text or controls. Product names set in Volte Rounded semibold (600). Load from `tokens/fonts/` (Regular 400 and Semibold 600, from Indian Type Foundry under Enviolo web licence), Caveat from Google Fonts.

**Sizes = steps of Tailwind type scale, never custom values.** Tokens in `tokens/tokens.css`, same names as Tailwind v4: `--text-xs` 0.75rem, `--text-sm` 0.875, `--text-base` 1, `--text-lg` 1.125, `--text-xl` 1.25, `--text-2xl` 1.5, `--text-3xl` 1.875, `--text-4xl` 2.25, `--text-5xl` 3. Each step carry own line height (`--text-sm--line-height`); use pair. Size missing: use nearest step. Weights use Tailwind names (`--font-weight-normal` 400, `medium` 500, `semibold` 600, `bold` 700, `extrabold` 800), tracking is `--tracking-tight` (-0.025em) or none.

**Roles use shadcn typography names**, so same Tailwind classes work in React. Display = only Enviolo addition:

| Role | Step | Weight | Other |
|---|---|---|---|
| Display (ours) | `text-4xl`, `text-5xl` from 880px | extrabold | `tracking-tight`; Overview hero only |
| H1 | `text-4xl` | extrabold | `tracking-tight` |
| H2 | `text-3xl` | semibold | `tracking-tight` |
| H3 | `text-2xl` | semibold | `tracking-tight` |
| H4 | `text-xl` | semibold | `tracking-tight` |
| p | `text-base` | normal | |
| Lead | `text-xl` | normal | `--muted-foreground` |
| Large | `text-lg` | semibold | |
| Small | `text-sm` | medium | |
| Muted | `text-sm` | normal | `--muted-foreground` |

**Components take step per size**, so text scale with control:

| Component | Small | Default | Large | Weight |
|---|---|---|---|---|
| Button, icon button | `text-sm` | `text-sm` | `text-base` | medium |
| Input, search | `text-sm` | `text-sm` | n/a | normal |
| Card title | `text-base` | `text-base` | n/a | semibold |
| Card description, content | `text-sm` | `text-sm` | n/a | normal |
| Status pill | `text-xs` | `text-xs` | n/a | medium |
| Calendar: title, day, weekday | `text-base`, `text-sm`, `text-xs` (all sizes) | | | semibold, normal, medium |

- Sentence case everywhere; no all-caps eyebrows. Body copy ≤ ~62 characters per line.
- Mono only for code, hex values, token names. Table numbers use sans with tabular figures.
- No colour or italics on single words in headlines; hierarchy from size and weight.

---

## 5. Shape, spacing, elevation, motion

**Radius.** Controls round, containers soft (Rhea). Never give container pill radius.

| Token | Value | Applies to |
|---|---|---|
| `--radius-4xl` | 26px (`--radius` × 2.6) | Cards, dialogs, capped: `min(var(--radius-4xl), 24px)` |
| `--radius-3xl` | 22px (× 2.2) | Frames |
| `--radius-2xl` | 18px (× 1.8) | Buttons, inputs, chips, segmented controls, slider, calendar days; menu and navigation panels, Item, alerts |
| `--radius-xl` | 14px (× 1.4) | Menu rows, navigation links, sidebar rows, tooltips |
| `--radius` | 10px | Small containers |

**Follow shadcn Rhea** ("like Luma but compact"), radius and spacing, same scale. Change `--radius` = whole scale follows. **Differs on purpose:** card has 1px `--border`, no shadow or ring.

Off-tier on purpose: tiny marks (colour chips 3px, spacing bars and focus-ring corners 4px, inline `code` .25rem), device mockup (30px phone frame), Overview hero (18px). Everything else uses a tier token, never a raw px value.
| — | 18px | Hero blocks |

**Spacing.** 4px base; steps 4, 8, 12, 16, 24, 32, 48, 72. Button groups 8–10px gap, sections 72px, card padding 20px (`sm` 16px).

**Elevation.** Borders by default. Three lifts, tokens only, Tailwind's `shadow-sm` / `md` / `lg` values unchanged: `--shadow-sm` (`0 1px 3px 0 rgb(0 0 0 / .1), 0 1px 2px -1px rgb(0 0 0 / .1)`) selected segment; `--shadow-md` (`0 4px 6px -1px rgb(0 0 0 / .1), 0 2px 4px -2px rgb(0 0 0 / .1)`) menus, popovers, toasts; `--shadow-lg` (`0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1)`) dialogs. Higher = larger and darker. Cards none. Shadow only on floating or selected things. Same values both modes; near invisible in dark, fine: border separates, shadow reads faintly over `--muted`. Docs: Foundations › Effects.

**Blur.** Cards over photography and sticky bars over scrolling content only; all else solid. Two things: `backdrop-filter: blur(var(--blur-md))` (12px, plus `-webkit-`) and translucent fill. Card over photo: muted card, `color-mix(in srgb, var(--muted) 70%, transparent)`, description in `--foreground`. Bar: `var(--background)` 80%, 1px `--border`. One exception to solid fills, never for states. Reduced transparency → solid fill, no filter. Docs: Foundations › Effects.

**Motion.** 150ms colour transitions; menus enter with 140ms fade and 4px rise. Respect `prefers-reduced-motion`.

---

## 6. Layout and breakpoints

| Layout | Width | Columns | Gutter | Margin | Behaviour |
|---|---|---|---|---|---|
| Mobile | 320–599px | 4 | 16px | 16px | One column; actions stack full width, primary on top |
| Tablet | 600–879px | 8 | 20px | 24px | Two-column layouts hold; large buttons step down to default |
| Desktop | ≥ 880px | 12 | 24px | 24px | Container caps at 1080px, centres |

Tailwind: `--breakpoint-sm: 37.5rem` (600px), `--breakpoint-md: 55rem` (880px), `--container-content: 67.5rem` (1080px).

- Product page: 5 + 7 columns (desktop), 3 + 5 (tablet), stacked (mobile). Cards: 3 / 2 / 1 across.
- Two-column grids use `minmax(0, …)` tracks and `min-width: 0` children.
- No horizontal page scroll from 320px. Wide content (tables, filters, code) scrolls in own container.
- Left-align content; centre only short, focused moments. Respect `env(safe-area-inset-*)` for fixed elements.
- Component tweaks may use 560 / 480 / 420px, but layout follows three breakpoints.

---

## 7. Components

`tokens/components.css` covers **buttons, inputs, search, status pills, cards, slider, segmented control, calendar**.

### 7.1 Buttons

| Rank | Variant | shadcn | Enviolo CSS | Use |
|---|---|---|---|---|
| 1 | Primary (solid) | `default` | `btn` | Main job of view. One per view. |
| 2 | Secondary (muted) **or** outline | `secondary` / `outline` | `data-variant="secondary"` / `"outline"` | Supporting action. Same rank; surface decides. |
| 3 | Ghost | `ghost` | `data-variant="ghost"` | Repeated, low-stakes, skip or defer, icon actions |
| 4 | Link | `link` | `data-variant="link"` | Inline navigation in text |
| — | Destructive | `destructive` | `data-variant="destructive"` | Irreversible only, next to outline way out. Muted: red text on pale red fill (`--destructive-bg`, `--destructive-text`), not solid red |

**Choosing** (ask in order, stop at first yes): main job → primary. Supports job and changes something → secondary or outline. Repeated, optional or way out → ghost. Navigation inside sentence → link. Irreversible → destructive.

**Secondary or outline: surface decides**

- Secondary: plain page background, groups next to primary, filters and toggles, mobile second actions with consequence ("Reset to default").
- Outline: cards, panels, sheets, dialogs, imagery (inverted); dialog cancel; toolbar action next to muted control. Avoid full-width outline buttons in mobile forms, look like empty inputs.
- Second action: has consequence → secondary; skips or defers ("Set up later", "Back") → ghost.

**Hard rules**

1. One primary per view; two primaries = two jobs, split view.
2. Never mix secondary and outline in one group.
3. Repeated actions (every row, card, toolbar slot) = ghost.
4. Primary go last: right-aligned on desktop, top of stack on mobile.
5. Destructive never default focus.

**Sizes** (`data-size`): sm 28px / 12px padding · default 32px / 12px · lg 36px / 16px · icon, icon-sm, icon-lg square at same heights. Icons 16px. Icon beside label: `data-inline="start"` / `"end"` on svg, that side padding 10px (sm 8px, lg 12px). Active: 1px press down (not on menu triggers). Mobile stacks use lg; tablet may step lg down to default. **Use default.** Small only where shadcn does: Item actions, alert action, sheet close, sidebar trigger, segmented control, `data-size="sm"` card.

**States.** Hover = solid fill from token, never opacity change or computed mix: primary `--primary-hover`, secondary `--secondary-hover`, outline and ghost `--accent`, destructive `--destructive-hover`, link underlines on hover (no underline at rest, no colour change). Focus-visible is `2px solid var(--ring)` with 2px offset. Disabled = 45% opacity.

**Focus ring.** Solid ring with offset, not shadcn border plus 50% halo. Copper clears 3:1 on white only at full opacity (3.05:1, vs about 1.7:1 as halo), gap keeps ring clear of button fill. Deliberate deviation; don't "fix" to match shadcn.

**On dark imagery:** primary white with ink text; outline transparent, white text, `rgba(255,255,255,.45)` border.

**Context examples**

| Surface | Primary | Second rank | Ghost |
|---|---|---|---|
| Website hero on imagery | Find a dealer (inverted) | How the hub works (inverted outline) | — |
| Website product page | Find a dealer | Compare hubs (secondary) | Share (icon) |
| Ordering portal | Place order | Save draft (secondary), Add line (outline in toolbar), filters (segmented) | Row actions |
| Dialog | Delete draft (destructive) | Keep draft (outline) | — |
| Course / support cards | Start course (assigned only) | Preview, Download manual (outline on card) | Save for later |
| App onboarding | Connect hub / Save cadence | Reset to default (secondary) | Set up later, Back |

### 7.2 Inputs and controls

- **Input:** rounded (`--radius-2xl`), 32px (sm 28px), no border, `--muted` fill (on muted surface `--background`), 10px padding; focus = ring.
- **Search:** leading icon 10px from left, padding-left 32px.
- **Segmented control:** rounded track (`--radius-2xl`) in `--muted`, 4px inset; selected segment get `--background`, foreground text, `--shadow-sm` (`aria-pressed` or `aria-current`). For view switches and filters, not actions. Segments share width evenly when tight, or track scrolls.
- **Status pill:** `<span class="pill" data-variant="success">` (also `warning`, `info`, `error`); `--radius-2xl` (pill), `text-xs`, medium; `--{status}-bg` with `--{status}-text` (3.3).
- **Card:** see 7.5.

### 7.3 Navigation and menus

- **Dropdown menus:** now a component (7.8). Display and nav menus on docs site keep own 208px style (docs-only).
- **Direction:** menus anchored bottom-right open **upward**; submenus open **to side**; narrow screens: submenus overlay parent with Back item.
- **Keyboard:** ↑/↓ move, Home/End jump, Esc closes and returns focus, ← opens side submenu, → returns.
- **Disclosure:** secondary info hide behind ghost button with rotating chevron (`aria-expanded`).
- **Cards as links:** card not link itself (7.5). To link whole card, make title the one link, stretch over card.

### 7.4 Calendar

- **`<enviolo-calendar>`:** dependency-free calendar web component (`tokens/enviolo-calendar.js`), styled in `tokens/components.css`. Three variants: **Basic** (`mode="single"`, one month, one date), **Range** (`mode="range"`, default, two months), **Month and Year Selector** (`caption-layout="dropdown"`, month and year selects replace title, one month). Other attributes: Day cells 32px, `--radius-2xl`. `card` (draws as outline-style card: page background, border, soft corners, padding; leave off on card or in popover), `months` (1 or 2), `week-start` (0 Sun / 1 Mon, default 1), `locale`, `min` / `max` (ISO dates; days outside disabled, limit year select), `today`. Properties `value` (single) and `range = {from, to}`; `change` fires with `{date}` in single mode, `{from, to}` once range complete.
- **Days are rounded.** Selected day, or two range ends, = solid `--primary`; days between sit on `--accent` band painted on table cell, rounded caps where run starts or ends, so band read as one continuous shape across week.
- **Hover follows button rules (7.1):** solid token fill. Range ends hover like primary, band days like secondary, other days like ghost.
- **Today** get quiet 1px `--border` ring, not fill, so never compete with range.
- **Keyboard** (WAI-ARIA grid): one day holds roving tabindex. Arrows move day or week, Home/End to week ends, Page Up/Down month, Shift+Page Up/Down year, Esc cancels half-picked range. Range mode: first pick starts range, second ends it (earlier second pick swaps ends); single mode: pick selects date.
- React apps use shadcn `Calendar` (react-day-picker) instead; both read same tokens.

### 7.5 Card

- **Structure** (Basecoat's, in shadcn vocabulary): `<div class="card">` with optional `<header>` (`.card-title`, `.card-description`, and `.card-action` top right, a link button), `<section>` for content, optional `<footer>`. shadcn/ui: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`. Card with only title and description still works.
- **Look:** `--card` surface = page background in both modes (white; Pearl Black), so no visible fill; border separates, 1px `--border`, radius `min(var(--radius-4xl), 24px)`, 20px padding, 20px between parts. `data-size="sm"` = 16px padding, 16px between parts.
- **Variants:** default, and **Muted** (`data-variant="muted"`): subtle `--muted` fill, no border, for grouped or linked content. Subtle fill for specific situations; default card has none. Outline button on Muted get solid `--background` fill (hover `--accent`), so it reads as button on muted fill. Muted has no shadcn/ui or Basecoat equivalent.
- **Divider:** `<hr>` as direct child of card, inset by card padding (not full width), 1px `--border`; between default parts only, muted section draws own edges. shadcn/ui: `Separator`.
- **Muted section:** `data-variant="muted"` on card `<section>` or `<footer>`: full-width band, `--muted` (dark: nocturne-900, lifted), 1px `--border` dividers, padding follows card size. For secondary part: details, code, summary. Card itself stays unfilled. Not `--popover` (floating surfaces; page background in both modes).
- **Actions:** footer actions right-aligned, primary last. Use outline buttons on card (7.1). Card not interactive itself: to link whole card, make title the one link, stretch over card.

### 7.6 Alert

- **Structure** (shadcn's, `AlertAction` for the action): `<div class="alert" role="alert">` with optional leading `svg`, `.alert-title`, `.alert-description`, `.alert-action` top right (small default button, `data-size="sm"`, sits 10px from top and 12px from right, as in shadcn Rhea). Docs page: `site/components/alert.html`.
- **Look:** bordered card: default `--card` surface, 1px `--border`; status variants like shadcn's custom-colour alert, pale `--{status}-bg` fill, `--{status}-border`, `--{status}-text` icon and title. `--radius-2xl`, 12px 16px padding (shadcn `px-4 py-3`), 10px between icon and text, `text-sm`. Description stays `--muted-foreground`. Solid status tokens, no tints or opacity.
- **Variants:** default (`--card-foreground`), `destructive` (`--destructive-text`, shadcn/Basecoat name), `warning`, `success`, `info` (Enviolo additions; `--{status}-text`, 3.3). Pill keeps `error` for same red.
- **Rules:** pair status colour with matching icon (`error`, `warning`, `success`, `info`) and text, never colour alone. `role="alert"` only for messages that appear after an action. Title is not a heading.

### 7.7 Table

- **Structure** (shadcn/Basecoat): `<div class="table-container"><table class="table">` with `caption`, `thead`/`th scope="col"`, `tbody`, optional `tfoot`. Container scrolls sideways on narrow screens. Docs page: `site/components/table.html`.
- **Look:** no frame. `text-sm`; header cells semibold (shadcn: medium; Source Sans 3 at `text-sm` needs one step more), 40px high, 8px side padding; body cells 8px padding; first column is a row header (`th scope="row"`, semibold; shadcn `font-medium` on first cell); 1px `--border` under every row, none under last body row. Footer: line above, `--muted` fill, medium weight. Cells don't wrap.
- **States:** hover and `data-state="selected"` rows = solid `--muted` (shadcn mixes `bg-muted/50`; we use solid token, rule 7.1).
- **Numbers:** right-align with `data-align="end"` on `th`/`td` (shadcn: `text-right`; Enviolo CSS has no utility classes). Caption shows centred below, as in shadcn.
- **Row actions:** `.row-actions` in end-aligned cell: max three quick ghost icon buttons (`data-size="icon"`, `aria-label`, `title`), then "More actions" Dropdown menu (7.8) listing every action, quick ones repeated, icons matching; one separator before destructive. (Quick actions hover-only, so menu is complete list.) With mouse, quick actions show on row hover, focus or open menu; touch: always shown.
- **Accessibility:** `th scope`, `caption` when table needs a name, scrolling container gets `tabindex="0"`, `role="region"`, `aria-label`.

### 7.8 Dropdown menu

- **Structure** (Basecoat's markup): `.dropdown-menu` wrapper, trigger `button` (`aria-haspopup="menu"`, `aria-expanded`), `[data-popover]` (`aria-hidden`, `data-side` top/bottom, `data-align` start/center/end) holding `role="menu"` with `role="menuitem"`, `role="group"` + `data-group-label`, `hr role="separator"`, `kbd` shortcut. Behaviour: `tokens/enviolo-menu.js` (no dependencies). Docs page: `site/components/dropdown-menu.html`.
- **Look** (shadcn Rhea): panel min 8rem, 4px padding, `--popover`, 1px `--border`, `--shadow-md`, radius `--radius-2xl` (18px; 5). Rows `--radius-xl`, 6px 8px padding, 8px icon gap, normal weight; hover/focus solid `--accent`; destructive item `--destructive-text` on `--destructive-bg` (shadcn mixes `destructive/10`). Popover fixed-positioned, flips above when no room.
- **Keyboard:** trigger Enter/Space/↓ opens first item, ↑ last; ↑/↓ move, Home/End jump, Enter/Space activate, Esc closes and returns focus, Tab closes. Outside click, scroll, resize close. Activated item fires bubbling `select` event.
- **Not covered yet:** submenus, checkbox and radio items, type-ahead (shadcn has them).

### 7.9 Item

- **Structure** (shadcn Item, Basecoat-style classes): `.item` on `div` or `a`; optional `.item-media` (`data-variant="icon"` 16px or `"image"` 40px, 32 sm, 24 xs, `--radius`), `.item-content` with `.item-title` (one line, medium) and `.item-description` (muted, two lines max), optional `.item-actions`. `.item-group` + `hr.item-separator` for lists. Docs page: `site/components/item.html`. No header/footer parts yet.
- **Variants:** default (no border), `outline` (1px `--border`), `muted` (solid `--muted`; shadcn mixes `bg-muted/50`). **Sizes:** default 16px 14px, `sm` 14px 12px, `xs` 8px 10px (gap 8px).
- **Radius:** `--radius-2xl` (18px) at every size.
- **Hover:** only when item is `a`: solid `--muted` (`--secondary-hover` on muted variant, else invisible in light). Plain `div` has none.
- **In menus:** item with description in a Dropdown menu panel (7.8): `data-size="xs"` + `role="menuitem"`. Menu action rows and Item rows share `--radius-xl`; standalone Item `--radius-2xl`. Header nav rows should use this.

### 7.10 Navigation menu

- **Structure** (shadcn Navigation Menu): `nav.navigation-menu` with ghost `.btn.navigation-menu-trigger` (`aria-controls`, `aria-expanded`); `.navigation-menu-content[hidden]` panel of `a.navigation-menu-link` (`.navigation-menu-title`, `.navigation-menu-description`). Behaviour: `tokens/enviolo-navigation-menu.js`. Docs page: `site/components/navigation-menu.html`. Docs site top bar uses it.
- **Look:** panel 280px, 6px padding, 2px gap, `--popover`, 1px `--border`, `--shadow-md`, `--radius-2xl`; rows `--radius-xl`, 8px padding; triggers 32px, `--radius-2xl`. Hover/focus solid `--accent`; current page `--secondary`.
- **Keyboard:** mouse hover opens; button trigger toggles on click, link trigger follows link. ↓ opens first link; ↑/↓, Home/End move; Esc closes, returns focus; Tab closes. Links, not `role="menu"`.
- **Not covered yet:** shared animated viewport, small-screen layout.

### 7.11 Sidebar

- **Structure** (shadcn Sidebar): `.sidebar[data-state="expanded|collapsed"]` with `.sidebar-header`, `.sidebar-content`, `.sidebar-footer`; groups = `.sidebar-group-label` + `ul.sidebar-menu`; rows `a|button.sidebar-menu-button` (icon + `span`). Toggle `data-sidebar-trigger` (`tokens/enviolo-sidebar.js`). Docs page: `site/components/sidebar.html`.
- **Look:** 240px, collapsed 49px; `--background` + 1px `--border` (no separate sidebar tokens). Rows 32px, `--radius-xl`, 8px icon gap; hover `--accent`, current `--secondary`.
- **Collapsed:** text visually hidden, stays for screen readers; rows need `data-tooltip` (7.13).
- **Small screens:** same content in Sheet from left (7.12).
- **Not covered yet:** submenus, collapsible groups, badges, search, floating/inset variants, remembered state, shortcut.

### 7.12 Sheet

- **Structure** (shadcn Sheet): native `dialog.sheet` (`data-side` right default, left) with `header`, `section`, `footer`. `data-sheet-open="id"`, `data-sheet-close` (`tokens/enviolo-sheet.js`). Docs page: `site/components/sheet.html`.
- **Look:** min(384px, 75vw), full height, 24px header and footer padding, `--background`, 1px `--border`, `--shadow-lg`, black 50% backdrop, square edge.
- **Behaviour:** focus trapped, Esc and backdrop close, focus returns, page scroll locked. Needs `aria-label` or `aria-labelledby`.
- **Not covered yet:** top/bottom sides, exit animation.

### 7.13 Tooltip

- **Structure** (shadcn Tooltip): `data-tooltip="Text"` + optional `data-side`; `tokens/enviolo-tooltip.js` makes `.tooltip[role="tooltip"]`. Docs page: `site/components/tooltip.html`.
- **Look:** `--radius-xl`, `--foreground` fill, `--background` text, `text-xs`.
- **Rules:** hover and keyboard focus; Esc hides. Names and short hints only; never essential or interactive content (no touch). Control keeps own accessible name.

### 7.14 Slider

- **Structure** (shadcn Slider): native `input[type="range"].slider` with `min`, `max`, `step`, `value`. `tokens/enviolo-slider.js` sets `--slider-value` for filled part (Firefox fills alone); after setting `.value` from script, dispatch `input`. Docs page: `site/components/slider.html`.
- **Look** (shadcn Rhea): 4px track `--input`, fill `--primary`; round 16px thumb `--slider-thumb` (white both modes), 1px `--slider-thumb-border`, `--shadow-md`. Hover: 4px solid `--accent` ring. Focus: `--ring` outline, 2px offset. Disabled 45% opacity.
- **Accessibility:** native keyboard; name with `label` or `aria-label`; show value as text when number matters.
- **Not covered yet:** range (two thumbs), vertical.

---

## 8. Icons

- **Tabler** (outline, MIT, source `github.com/tabler/tabler-icons`) = icon set. Stroke 2, round caps and joins, 24px viewBox, `currentColor`. Library, sizes, usage: docs site Foundations › Icons (`site/foundations/icons.html`).
- Reference icons by their Tabler file name (`share-2`, `trash`, `download`, `search`, `plus`, `pencil`, `settings`, `alert-triangle`, `circle-check`, `alert-circle`, …), so a name in the library is the name on tabler.io/icons. Full list and usage: Foundations › Icons (163 icons, one file `tokens/icons.js`: copy it with `tokens.css`, `<svg data-icon="name">`).
- Decorative icons get `aria-hidden="true"`; icon-only buttons get `aria-label` (and `title`).
- No arrow glyphs appended to button text.

---

## 9. Accessibility and theming

### 9.1 Accessibility

- Visible focus on every interactive element (`:focus-visible` + `--ring`), ≥ 3:1 against background. **Coral fails on white** (2.2:1), so light-mode default = Copper (3.05:1, narrow pass).
- Text contrast WCAG AA. Check `--muted-foreground` on card and muted surfaces in both modes.
- Touch targets: default 32px (shadcn Rhea), 28px `sm` for dense tables and toolbars; use `lg` (36px) for primary actions on phones. Never under 28px.
- ARIA: menus `role="menu"` with `menuitem` / `menuitemradio` + `aria-checked`; toggles `aria-pressed`; disclosures `aria-expanded`; current page `aria-current="page"`.
- Respect `prefers-reduced-motion`. Never use colour alone to carry meaning.

### 9.2 Theming

- **Theme:** match system default; users can force light or dark. Quick toggle shows destination (moon in light mode, sun in dark mode).

---

## 10. Copy

- Sentence case, active voice, plain verbs.
- Buttons say what happens: "Place order", "Save draft", "Download manual", not "Submit" or "OK". Action keeps name through flow ("Delete draft" → "Draft deleted").
- Escape hatches say what they defer: "Set up later", "Keep draft".
- Destructive confirmations state consequence and that it can't be undone. Errors say what went wrong and how to fix.
- Audiences: riders, dealers, mechanics, OEMs. Product terms (stepless, CVP, Automatic, Utility) come from shared glossary, stay consistent across languages.

---

## 11. Checklist for any new screen

- [ ] Right backbone for surface (shadcn/ui in React, Enviolo CSS on web)
- [ ] Semantic tokens only; no raw colours or palette classes
- [ ] One primary action, last on desktop, top on mobile; second rank by surface; repeated actions ghost
- [ ] Rounded controls, soft-cornered containers
- [ ] Works in light and dark, with Dawn and Nocturne
- [ ] Icons by Tabler name; icon-only buttons labelled
- [ ] No horizontal scroll at 320px; two columns hold on tablet where content allows
- [ ] Focus visible and ≥ 3:1; reduced motion respected; text contrast AA
- [ ] Sentence case; actions named by outcome
- [ ] Brand gradient at most once, never on controls

---

## 12. Reference

- **Token values:** `tokens/tokens.css` · **Web component CSS:** `tokens/components.css`
- **Visual examples:** docs site, in repository only (copying file to another project not bring it). Serve repo root with `python3 serve.py` (opens browser), then open `index.html`; Foundations and Components pages in `site/`.