# shadcn components the design system does not cover yet

Research note, 10 December 2026. Question: which of the most used shadcn/ui components are still missing from the Enviolo design system, and which should come next?

## Short answer

- **Covered today:** Button, Input, Search, Badge (as `pill`), Card (with the Panel variant), Segmented control (close to Toggle Group), Calendar. Dropdown menu and a disclosure pattern have written rules in `design.md` 7.3 but no CSS in `tokens/components.css`.
- **Missing and used everywhere:** Dialog, Select, Dropdown menu (styles), Tabs, Tooltip, Popover, Table, Alert, Checkbox, Radio group, Switch, Label, Textarea and form layout.
- **Start with Dialog, Select and menus, Tabs, Tooltip, Popover, Table and Alert.** The `enviolo-partner-tools` app has already built all seven by hand, so there is a working version to promote into the system instead of designing from scratch.

## 1. What the design system has today

Checked against `tokens/components.css`, `design.md` section 7 and `site/components/`:

| Area | In the system | Where |
|---|---|---|
| Button | all variants, sizes, states, focus ring | `.btn`, `design.md` 7.1, `site/components/buttons.html` |
| Input and Search | pill input, search with leading icon | `.input`, `.input-sm`, `.search`, `design.md` 7.2 |
| Badge | status pills: success, warning, info, error | `.pill`, `design.md` 7.2 |
| Segmented control | pill track, selected segment | `.seg`, `design.md` 7.2 |
| Card | default and Panel, header, section, footer | `.card`, `design.md` 7.5, `site/components/card.html` |
| Calendar | basic, range, month and year selector | `<enviolo-calendar>`, `design.md` 7.4, `site/components/calendar.html` |
| Dropdown menu | rules only (size, direction, keyboard) | `design.md` 7.3, no CSS |
| Disclosure | rule only (ghost button, rotating chevron) | `design.md` 7.3, no CSS |

## 2. The gap, ranked

The ranking is **my estimate of how often each component shows up in real projects, from general knowledge of shadcn/ui. It is not a measured count.** To turn it into numbers, count imports of each component across public shadcn-based repositories, or read the registry's install statistics.

| # | shadcn component | Already built in `enviolo-partner-tools` | Notes |
|---|---|---|---|
| 1 | Dialog | `ot-dialog` (finder "How to identify", Order tool) | Needs focus trap, Esc, return focus, scrim token. |
| 2 | Select and Dropdown menu (styles) | search suggestion menu `cf-menu` | The rules exist in 7.3. The CSS does not. |
| 3 | Tabs | `CodeTabs` in the site chrome | Keyboard model: arrows move, Home and End jump. |
| 4 | Tooltip | `cf-tip` (serial number photos) | Shows on hover and keyboard focus, inverse colours. |
| 5 | Popover | `cf-popover` ("How it works") | A tested pattern: one open at a time, closes on outside click and Esc. |
| 6 | Table | `cf-changes-table`, `ot-table` | Tabular numbers, row tone for status, horizontal scroll on narrow screens. |
| 7 | Alert | `cf-alert`, `cf-note` | Status colours already exist as tokens (3.3). Needs the layout and icon rule. |
| 8 | Checkbox, Radio group, Switch | Order tool option tiles (partly) | Likely the next ones needed for forms. |
| 9 | Label, Textarea, Form layout | `ot-field` | Error text and hint text placement. |
| 10 | Item | `cf-item` (order list rows) | Media, content, actions; separator between items. |
| 11 | Accordion and Collapsible | `cf-howto` disclosure | Builds on the existing disclosure rule. |
| 12 | Progress | finder progress ring | A bar variant is not built. |
| 13 | Slider | Order tool `ot-slider` | |
| 14 | Separator | hand-made dividers in several places | Small; could be a utility. |

**Not built anywhere yet:** Sheet (side panel), Alert dialog (confirm), Toast (Sonner), Avatar, Skeleton (loading state), Breadcrumb, Pagination, Combobox, Command, Navigation menu, Scroll area, Hover card, Carousel.

## 3. Suggested order

1. **Overlay family: Dialog, Popover, Tooltip, Dropdown menu and Select.** They share the same needs: layering, the menu shadow token, focus handling, Esc, outside click. Specify them together so they agree.
2. **Display family: Table, Alert and Item.** No behaviour to specify, mostly layout and the existing status tokens.
3. **Tabs.**
4. **Form controls: Checkbox, Radio group, Switch, Label, Textarea, form layout.** Do this before the next tool that needs a form.
5. **The rest on demand.**

For each component the work is the same: take the app version, move its values into tokens, write the rule in `design.md` section 7 with a keyboard and accessibility paragraph, and add a page under `site/components/`.

## 4. Open questions

- **Dialog or no dialog.** The product owner of the compatibility tool prefers no dialogs for help content (the serial number helper now opens inline on tablet and phone). Decide whether the system recommends inline help first and a Dialog only for confirmations and tasks.
- **Where the app versions live.** Some use classes shared across tools (`ot-` prefix) and some are specific to the finder (`cf-`). Decide which become `enviolo-` components and which stay in the app.
- **React versus plain HTML.** The system is plain HTML and CSS (Basecoat style) with a web component for the calendar. Components with behaviour (Dialog, Menu, Tabs, Tooltip) need either small web components or a documented script pattern.
- **Verify before relying on this note.** The ranking above is an estimate, and the list of covered components reflects the repository on the `dev` branch as of this date.
