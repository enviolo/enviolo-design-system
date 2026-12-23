# Enviolo design system

Note: [CLAUDE.md](CLAUDE.md) for AI and Claude agents. Use [README.md](README.md) for human read.

Repo = design system itself. `design.md` = single source of rules; no restate elsewhere, copies drift. Other projects use system by copy `design.md` and token files (see "Use it in a project" in README), so this file only for developing it.

## What's where

- `design.md`: rules and spec. `tokens/tokens.css`: decided tokens only. `tokens/icons.js`: Tabler icon paths by semantic name (`EnvioloIcons`), loaded before `display.js`. `tokens/enviolo-menu.js`: behaviour for `.dropdown-menu` (open, close, keys, focus). `tokens/components.css`: web components, written as base class plus attributes (`class="btn" data-variant="secondary" data-size="sm"`).
- `docs/BACKLOG.md`: work still to do. Check before start something new; update when item ships or new one appears. `docs/CHANGELOG.md`: what changed, newest first; add line for every change that ships.
- `index.html` (Overview) and `site/` (Foundations and Components pages, shared `assets/`): docs site, the frontend. `docs/`: project notes (backlog, changelog, research), not served. `sandboxes/`: example apps built with system, gitignored — local only, not part of shipped repo.



## Workflow

- Work on `dev`. `main` hold released versions only. Merge to `main` and tag (`vX.Y.Z`) only when asked. Commit and push only when asked. `release` in chat = asked for all of it (see Release).
- Version bump touch: `design.md` header, `docs/CHANGELOG.md`, header comments in `tokens/tokens.css` and `tokens/components.css`, meta line in root `index.html`, footer line in dashboard sandbox.
- **Version lines track `dev`, not `main`.** Two places show current version, always at development level (`main` holds the released one): meta line in root `index.html` (`v0.7 (draft) · Updated December 2026`) and `Version:` line in `design.md` header (`v0.7 (draft), December 2026`). Update both when draft starts, draft gets new changelog entry in new month, or release ships: `vX.Y (draft)` while unreleased, `vX.Y` once released, plus current month and year. Other version-bump files (token header comments, dashboard footer) wait for release.
- Notion mirror backlog and changelog (hub page "Design system & AI"). Add, finish or remove item in `docs/BACKLOG.md` → do same in Notion "(DS) Backlog database" (short action-style Name, Status, current Sprint; Done tasks get Due set to day done, so burn-up chart track them). Version released → add to Notion "Change logs" database (Product: Design system & AI; `[key release]` prefix for minor versions). Notion details in user's memory.
- **Keep `.md` files caveman-compressed, except `README.md`** (human read). Applies to `CLAUDE.md`, `design.md`, `docs/` files. Write new or edited text in caveman style (no articles, filler, hedging; fragments OK; code, paths, tokens, versions exact). Big edits: run `/caveman:compress <file>`, then delete `<file>.original.md` it leaves.
- Old versions not archived in folders: read from git tag (`git show v0.2:design.md`).



## Release

User types `release` in chat = explicit ask for every step below (merge, tag, push). No extra confirm. Stop and ask only if: tree has unexpected changes, `main` not fast-forwardable, version unclear, or a step fails.

1. **Check.** On `dev`. `git status`: only `versions/` may stay untracked. Commit leftover work first as `vX.Y (draft): summary`.
2. **Pick version.** Take from top `docs/CHANGELOG.md` heading (draft). Minor bump if file paths, structure or token names change (breaking); patch for content-only. Heading wrong → ask.
3. **Bump on `dev`.** `docs/CHANGELOG.md`: "Draft, not released." → "Released YYYY-MM-DD." `design.md` `Version:` line → `vX.Y, Month YYYY`. Root `index.html` meta line → `vX.Y · Updated Month YYYY`. Header comments in `tokens/tokens.css` and `tokens/components.css` → `(vX.Y)`, drop "draft". Dashboard sandbox footer (`sandboxes/html-dashboard/index.html`, local) → `design.md vX.Y`. Add new tag and date to top of `VERSIONS` in `site/assets/docs.js` (header version selector). Move done items in `docs/BACKLOG.md` to ticked.
4. **Commit on `dev`.** Message `vX.Y: short summary`.
5. **Merge.** `git checkout main`, `git merge --ff-only dev`. Not fast-forward → stop, report.
6. **Tag on `main`.** Annotated, no spaces or prefix: `git tag -a vX.Y -m "design.md vX.Y: short summary"` (summary = key changes, same style as old tags: `git tag -n1`).
7. **Push.** `git push origin main dev vX.Y`. Never amend or retag after push.
8. **Back to `dev`.** `git checkout dev`. Next draft starts on first new change: new `## vX.Y+` heading with "Draft, not released.", version lines → `(draft)` (see Version lines rule).
9. **Notion.** Add release to "Change logs" database (Product: Design system & AI; name `[key release] vX.Y - short list` for minor, no prefix for patch). Sync backlog items done since last release (Status Done, Due = day done). Details in user's memory.
10. **Report** in 2-3 lines: tag, commit hash, what pushed, Notion done.


## Tokens

- Components use semantic tokens only; never hard-code colours.
- Docs site load `tokens/tokens.css` directly (no copy), so token change made once. Semantic tokens point straight at Dawn (light) and Nocturne (dark) steps.



## Adding a web component

- Basecoat = reference, not dependency. Start from its markup and CSS, then port into `components.css` with tokens only, in shadcn vocabulary, check in light and dark with any neutral ramp.
- States follow one rule: solid fill from token (design.md 7.1), never opacity change or computed colour mix.
- Watch colour mixes in polar spaces (oklch, lch, hsl): Basecoat secondary hover mix in OKLCH and turn brown in dark mode, so don't copy that recipe.



## Docs site

- One HTML file per page, no build step. New page: create file under `site/<topic>/`, copy `<head>` and script tags from existing page there, set `data-page` on `<body>`, add entry to `TOPICS` in `site/assets/docs.js`. Nav, sidebar and topic index grid built from that list (`data-topic-grid` on topic's `index.html`).
- Right-hand "On this page" TOC built automatically in `docs.js` from each page's `section > .section-head > h2` (level 2) and `section > h3` or nested `section section > .section-head > h3` (level 3, shown as child); ids generated if missing. Keep headings in that structure, TOC need no upkeep. Hides below 1280px and on topic index pages.
- Component page follow Basecoat's order (reference: `site/components/buttons.html`): preview, then **Usage** (Include CSS, Add your HTML, Variants, Sizes, React, Accessibility), then **Examples** (one rendered stage plus its code per variant, then States). Guidance on when to pick variant go on Patterns page (`site/patterns/`), not component page. Where we lack something shadcn or Basecoat has, say so in one line, don't invent.
- Display personalizer (theme only) shared: `site/assets/display.js` and `display.css`. Sandbox adds it with `theme-init.js` in head, `tokens/icons.js` before `display.js`, `display.css` after `components.css`, `display.js` before own script (no config needed). Sandboxes use `.dark` class (tokens.css); docs site also sets `data-theme`, and `display.js` sets both.
- To view: open root `index.html` in computer's browser (`open index.html`). Default; no server. Keep it working from `file://`: no `fetch`, ES modules or folder-only links.
- IDE-embedded browsers (Cursor) don't follow `file://` links between pages. Only there: `python3 serve.py` from **repo root** (`http://localhost:8765/`; serving only `site/` breaks, pages load `tokens/` from outside).