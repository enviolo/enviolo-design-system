# Backlog

Work still to do on design system. Rules live in `design.md`; this file track work, incl. every open decision. Tick item when ship on `dev`, add to [CHANGELOG.md](CHANGELOG.md) under version that carry it.

## Decide first

- [x] **Version label.** Settled: release tagged `v0.3.12`, every header say v0.3.12. If Rhea replace Luma, next release v0.4.
- [ ] **Browse old docs versions.** Version selector links to GitHub tag pages only. GitHub Action publishing latest at `/` plus chosen tags at `/v/<tag>/` (Pages source → GitHub Actions), banner on old copies.
- [ ] **Brand system.** Brand guidelines merge into this design system, which then become brand system (logo, colour, voice etc. alongside product rules). Not scoped yet: decide what move in, where it live (Foundations topic or new Brand topic), what happen to current guidelines. Replace "publish the Enviolo ramp to the brand guidelines": ramp final, already live here.
- [ ] **Rollout.** Which product adopt system first (not decided).
- [ ] **Dialog policy.** Product owner of compatibility tool prefer no dialogs for help content (serial number helper now inline on tablet and phone). Decide: system recommend inline help first, Dialog only for confirmations and tasks? See `docs/research/shadcn-components-gap.md` section 4.
- [ ] **Where app components live.** `enviolo-partner-tools` use `ot-` classes shared across tools and `cf-` classes specific to finder. Decide which become `enviolo-` system components, which stay in app.
- [ ] **How behaviour ships.** System is plain HTML and CSS plus one web component (calendar). Dialog, Menu, Tabs, Tooltip need behaviour: small web components or documented script pattern? Decide before overlay family.
- [x] **Style: try Rhea against Luma.** Decided stay Luma; 2026-12-23 reversed, Rhea adopted in v0.8.3.
- [x] **Calendar.** Promoted: `<enviolo-calendar>` now in web component set (`tokens/components.css` plus `tokens/enviolo-calendar.js`), specified in design.md 7.4, docs page at `site/components/calendar.html`. React apps still use react-day-picker.

## Next

- [x] **Light-mode colour exercise.** Done: "Dawn" (Taupe's lightness, warm Enviolo tint) is default light ramp, alongside Nocturne for dark.
- [x] **Radius audit.** Done in v0.7.6: raw radii in docs CSS and calendar caps moved to tiers (12px frames and cards to `--radius-xl`, 8-10px small boxes and menu rows to `--radius`, calendar band caps 20px to `--radius-4xl`, same pill look). Off-tier on purpose, listed in design.md 5: tiny marks, phone mockup, Overview hero.
- [x] **Tailwind neutral ramps out of the tokens.** Done in v0.6: Taupe, Mist, other Tailwind neutrals moved to `tokens/explore.css`; `tokens.css` hold decided tokens only. `explore.css` deleted in v0.7.2 (still in git at v0.6.2). Still open: decide if status colours (red, amber, green, blue, Tailwind primitives) stay as is.
- [ ] **Double-check the promoted calendar.** `<enviolo-calendar>` (design.md 7.4, `tokens/components.css` + `tokens/enviolo-calendar.js`) only verified in headless Chrome screenshots so far. Confirm for real before call promotion done: Safari/Firefox, real phone, screen reader on grid, Cursor in-IDE browser (see "Not yet verified" below).
- [ ] **Date-range field in the spec.** Calendar have design.md section now (7.4); field that open it (`.range-field`, button styled as input, in `sandboxes/html-dashboard/dashboard.css`) still don't.
- [x] **Shared `tokens/icons.js`.** Done in v0.7.2: `ICONS` table moved from `site/assets/display.js` to `tokens/icons.js` (`EnvioloIcons`: `icons`, `render`, `svg`), loaded before `display.js`. Every name now equals its Tabler file name and every path is a byte copy of release 3.31.0 (v0.8), so React apps map names straight to `@tabler/icons-react`.
- [ ] **Hero in `components.css`?** Hero sunrise (`.sunrise`, Patterns › Hero) lives in `site/assets/docs.css`. Move to `tokens/components.css` with tokens only when a product needs it. Before that: measure text contrast on mobile, check banding in Safari and Firefox, decide whether radii (1200 × 760px), 10s timing and 7% noise become tokens.
- [ ] **Move shared pieces out of the sandbox.** Popover (`.popover`) and range field (`.range-field`, button styled as input) live in `sandboxes/html-dashboard/dashboard.css`. If another page need them, they belong in `tokens/components.css`, per rule in CLAUDE.md.
- [ ] **React calendar test card.** Keep as shadcn comparison or remove. Load React and react-day-picker from esm.sh, so dashboard need internet for that card.
- [ ] **Check shadcn typography details.** Typography refactor (design.md 4) follow shadcn's roles and Tailwind steps but leave out shadcn's H2 bottom border (`border-b pb-2`), and not yet check other details of shadcn typography page (paragraph spacing `leading-7`, `scroll-m-20`, `text-balance` on H1, `leading-none` on Small). shadcn replaced Typography page with Typeset (https://ui.shadcn.com/docs/typeset), which set only size, leading, flow; decide whether follow it. Blockquote, list, table, inline-code specs left out on purpose. Compare with shadcn's page, decide each: adopt, or note difference in design.md.
- [ ] **Test shadcn's OKLCH colour mixing for button states.** shadcn derive hover and soft fills by mixing or tinting base token (`color-mix(in oklch, …)` or opacity, e.g. `bg-primary/90`, `hover:bg-muted/50`, `dark:bg-input/30`), where we use solid token per state (design.md 7.1: `--primary-hover`, `--secondary-hover`, `--destructive-hover`, `--accent`). Try mixing on button states, compare light and dark: remove hover tokens, and mix over current surface make outline hover visible on Secondary card. Watch hue shifts (CLAUDE.md: Basecoat's secondary hover mix in OKLCH, turn brown in dark mode; test `in oklab` or `in srgb` too) and contrast of mixed result. If work, decide whether solid-token rule in 7.1 change.
- [ ] **Menus and navigation in `components.css`.** design.md 7.3 specify dropdown menus, submenus, disclosure, cards-as-links, but their CSS only exist in docs site (`site/assets/docs.css`, `display.js`), not in `tokens/components.css`. Port with tokens only, in shadcn vocabulary, and say in design.md 7 they covered once ship. Related to "Confirm docs-site-only vs product patterns" item below.
- [ ] **Review the Dropdown menu and Item.** Built in v0.7.7 draft without a full review: open `site/components/dropdown-menu.html` and `site/components/item.html` in a browser, light and dark. Check: menu open, close and keyboard by hand; flip above at screen edge; Table Actions menu; Item hover (link, muted variant); Item rows inside the menu panel; dark mode of both pages; spacing against shadcn Luma. Then make header nav rows Items in a Dropdown menu panel (see Components gap, display family).
- [ ] **Components gap, ranked** (research: [shadcn-components-gap.md](research/shadcn-components-gap.md); ranking = estimate, not measured; verify by counting shadcn component imports in public repos). Covered today: Button, Input, Search, Badge (`pill`), Card (default, muted), Segmented control, Calendar. Per component: move app version values into tokens, write rule in `design.md` 7 with keyboard and accessibility paragraph, add page under `site/components/`. Order:
  - [ ] **1. Overlay family: Dialog, Popover, Tooltip, Dropdown menu, Select.** Dropdown menu done (v0.7.7 draft, `.dropdown-menu` + `tokens/enviolo-menu.js`, design.md 7.8; decisions: Basecoat markup plus one script, shadcn Luma look; panel radius kept at 14px). Behaviour approach decided: Basecoat-shaped markup + one script, reusable for Popover, Select, Tooltip. Still to add to menu: submenus, checkbox and radio items, type-ahead. Specify together (layering, menu shadow token, focus handling, Esc, outside click). Working app versions in `enviolo-partner-tools`: `ot-dialog`, `cf-popover`, `cf-tip`, `cf-menu`. Menu rules already in design.md 7.3, CSS missing (see "Menus and navigation" item). Blocked by decisions: Dialog policy, behaviour approach. Navigation menu, Sheet, Tooltip, Sidebar done as draft (design.md 7.10-7.13); review them like Dropdown menu.
  - [ ] **2. Display family: Table, Alert, Item.** Item done (v0.7.7 draft, `.item`, design.md 7.9; decisions: all 3 variants, sizes default/sm/xs, media + actions + group, `--radius`). Next: make header nav rows Items in a Dropdown menu panel, so drift ends. Table done (v0.7.7 draft, `.table`, design.md 7.7, shadcn look, modelled on shadcn invoices example). Alert done (v0.7.6, `.alert`, design.md 7.6, decisions: bordered like shadcn, variants default/destructive/warning/success/info, optional svg icon, `.alert-action` top right). Mostly layout plus existing status tokens (3.3). App: `cf-changes-table`, `ot-table`, `cf-alert`, `cf-note`, `cf-item`. Table needs tabular numbers, row tone for status, horizontal scroll on narrow screens.
  - [ ] **3. Tabs.** App: `CodeTabs`. Keyboard: arrows move, Home and End jump.
  - [ ] **4. Form controls: Checkbox, Radio group, Switch, Label, Textarea, form layout.** Before next tool needs a form. Error and hint text placement (app: `ot-field`, option tiles).
  - [ ] **5. On demand:** Accordion and Collapsible (builds on disclosure rule), Progress bar, Separator, Sheet, Alert dialog, Toast, Avatar, Skeleton, Breadcrumb, Pagination, Combobox, Command, Navigation menu, Scroll area, Hover card, Carousel.
- [ ] **Lint design.md rule 0.** `design.md` research (`docs/research/design-md-best-practices.md`) flag several AI rules checkable: no hex/oklch/palette classes in components, one `btn` without `data-variant` per view, `aria-label` on icon-only buttons. Turn into stylelint rule, grep pre-commit hook, or Claude Code hook, so violations not rely on prose alone.
- [ ] **Confirm docs-site-only vs product patterns.** `design.md` 7.3 and 9.2 trimmed (Nov 2026) to keep only general menu/theming rules; docs site's top nav, topic dropdown, cards-as-links, Display menu UI stay site/sandbox-only (`site/assets/docs.js`, `display.js`). Decide if any become real components in `components.css` before first product need them.

## Org-wide skill: `/enviolo-design`

Goal: everyone in org get design system in Claude app and Notion AI through one `/enviolo-design` skill. Do steps in order; each need one before.

- [ ] **1. Publish the docs site on GitHub Pages.** Prerequisite: people and their AI must browse it. Site static, no build step, so `main` at repo root should work (Pages serve `/` or `/docs`, `index.html` at root). Check relative links hold under `/enviolo-design-system/` subpath. Open question: can site be limited to org (private Pages need GitHub Enterprise Cloud), or must be public?
- [ ] **2. Add an `llms.txt` index.** Plain-text directory of every page (Overview, Foundations, Components, `design.md`, token files), one link and one line description each, grouped by section. Model on [CMS design system's index](https://design.cms.gov/using-ai/llms-txt/llms.txt). Hand-written, no build, so add "update `llms.txt`" to new-page steps in CLAUDE.md.
- [ ] **3. Write the skill (`SKILL.md`).** Work as directory to pages above, not restate any rules, because copies drift. On first use in project it:
  - download `design.md` from repo into project's `/RULES` folder, or ask user where to put it if none;
  - set up tokens (`tokens/tokens.css`) at root `/tokens` folder, or better place if project already have token store.

  Those two files are sources of truth skill and user's AI work from.
- [ ] **4. Decide how it stays current.** Download from release tag (e.g. `v0.3.12`), not `dev`, so projects only get released versions. Decide how skill spot newer release (compare version in `design.md` header) and offer update.
- [ ] **5. Publish to the org.** Check how each app share skills with organisation (Claude app, Notion AI) and whether one `SKILL.md` work in both. Org skill already exist, `enviolo-voice`, to follow for packaging and sharing. Notion connector also have skill upload and download tools.

Open questions: whether `tokens/components.css` should download too for plain-HTML projects (design.md use it for websites, shadcn/ui for React apps); where tokens go when project have no obvious store.

## Known issues

- [ ] **Stat card pill wraps.** In dashboard, long caption like "faster vs previous 14 days" wrap and squeeze status pill into taller shape (seen on Avg charge cycle at ~1100px wide). Keep pill on one line.

## Not yet verified

- [ ] Safari and Firefox (date logic and calendar only run in Chrome, plus TZ tests for DST).
- [ ] Real phones: narrow layout checked at small window width only.
- [ ] Screen readers on calendar grid and popover dialog.
- [ ] Cursor in-IDE browser, which don't follow `file://` links (use localhost there).