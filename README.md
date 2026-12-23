# Enviolo Design System

**Docs site:** [enviolo.github.io/enviolo-design-system](https://enviolo.github.io/enviolo-design-system/)

![The Enviolo Design System docs site: Overview page](docs/images/overview.png)

Questions, feedback or updates: **Ricardo Pereira**, [ricardo.pereira@enviolo.com](mailto:ricardo.pereira@enviolo.com)

---

## About

The design language behind Enviolo's digital products: brand colours, neutral ramps, typography, components and the rules for applying them in light and dark mode.

It is a token-first system and doesn't ship its own component library. It layers Enviolo's brand on two foundations:

- **[shadcn/ui](https://ui.shadcn.com/)** (Luma style) for React / Tailwind projects.
- **Enviolo CSS** ([tokens/components.css](tokens/components.css)) for plain HTML / CSS / JS projects, built on the same tokens.

See [docs/CHANGELOG.md](docs/CHANGELOG.md) and github tags for versions.

## Principles

- **Brand, neutrals, status.** Sunset (the brand ramp) is for brand moments: gradients, charts, illustration. Dawn and Nocturne, our own neutral ramps, carry the interface in light and dark mode. Status colours carry meaning only.
- **Tokens, not values.** No hard-coded hex or radius in application code. Everything goes through a token, so a rebrand is a one-file edit.
- **shadcn Luma, with our own shape.** We follow its components and defaults, and deviate on purpose where Foundations says so. Where we differ:
  - **Three radii.** Pills for controls, soft corners for containers (14px) and small containers (10px), nothing in between.
  - **Cards.** A 1px border, no shadow and no ring.
  - **Focus ring.** A solid ring with an offset, not a border plus a faded halo, so it keeps 3:1 contrast.
  - **Colour.** Solid token fills for every state, never opacity or computed mixes. Brand colours stay out of buttons, text and borders.

## Run locally

The docs site is plain HTML, CSS and JS. There is nothing to install or build. Open `index.html` in your computer's browser.

Browsers built into an IDE may not follow links between local files. Only there, start the local server and open [http://localhost:8765/](http://localhost:8765/):

```sh
python3 serve.py
```

## What's in this repo

| Path | What it is |
| ---- | ---------- |
| [design.md](design.md) | Source of truth: rules, tokens, components, layout, accessibility. |
| [tokens/](tokens/) | `tokens.css` (decided design tokens), `icons.js` (Tabler icons by name), `enviolo-menu.js` (dropdown menu behaviour, plus `enviolo-*.js` for other components), `components.css` (plain-HTML components) and the `<enviolo-calendar>` web component. |
| [index.html](index.html), [site/](site/) | Docs site. Overview is `index.html`; Foundations and Components pages are in `site/`. |
| [docs/](docs/) | Project notes: backlog, changelog, research. |
| [CLAUDE.md](CLAUDE.md) | Instructions for AI work on this repo itself. |

## Use it in a project

`design.md` has a hard-rules section for AI tools (§0), but a tool only follows it if told to read it.

1. **Copy** `design.md` and `tokens/tokens.css` into your project, with the `tokens/fonts/` folder next to `tokens.css` (it holds Volte Rounded; without it that font falls back to the system rounded font). For plain HTML/CSS also copy `tokens/components.css`. For icons in plain HTML, copy `tokens/icons.js` and include it. React apps use shadcn/ui with `tokens.css` and don't need `components.css`.
2. **Paste this** into your project's instructions file (`CLAUDE.md` for Claude Code; Cursor, Copilot and others have their own). Adjust paths if needed.

```md
## Design system
- Follow `design.md` for all UI work. Its section 0 lists the hard rules.
- Tokens live in `tokens/tokens.css`; web pages also use `tokens/components.css`. Use semantic tokens only; never hard-code colours.
- When a rule is unclear, check design.md and ask instead of inventing tokens.
```

The snippet points at `design.md` and doesn't restate the rules, so it can't go stale.
