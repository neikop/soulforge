# Soulforge

A browser-based AION 2 planner built with React, TypeScript and Chakra UI. Track Gladiator Soul Binding stats,
Arcana skill rolls and the five Genus Insight boards, or plan Cleric and Chanter builds.
Data is bundled with the app; no account or backend is required.

## Get started

Use Node.js 22.x and pnpm 8.9.2, as declared in [package.json](package.json).

```sh
pnpm install
pnpm dev
```

Open [localhost:3008](http://localhost:3008). Installation also generates Chakra types through `postinstall`.
The planners run locally without environment variables.

## Pages

| Route            | Page            | Purpose                                                                             |
| ---------------- | --------------- | ----------------------------------------------------------------------------------- |
| `/`              | Soul Binding    | Gladiator Gear List checklist, including both Ludra bracelets.                      |
| `/arcana`        | Arcana          | Six Gladiator Arcana cards with roll tracking, card targets and totals by skill.    |
| `/genus-insight` | Genus Insight   | Five boards with nine independent targets each and board-specific roll choices.     |
| `/presets`       | Presets         | Cleric and Chanter skill chains, specializations and six-slot Stigma upgrade plans. |
| `/components`    | Component Guide | Interactive examples of shared UI, typography, theme tokens and component states.   |

All routes share a compact header, navigation, theme controls and workspace. The app defaults to dark mode and remembers
the selected mode. Wide tables scroll within their container on smaller screens. Tab indicators respect reduced motion.
UI copy uses English and preserves in-game stat names.

Checklists save on edit and update across tabs on the same origin. If saving fails, changes stay in memory until the tab
reloads or closes. Each ring, earring, bracelet and Genus board is tracked independently. A different hostname,
port or deployment has separate progress. See the
[data and progress contract](docs/game-data.md#browser-progress) before changing identifiers or migrating progress.

## Documentation

| Document                                            | Owns                                                                               |
| --------------------------------------------------- | ---------------------------------------------------------------------------------- |
| [CONTRIBUTING.md](CONTRIBUTING.md)                  | Development workflow, verification by change type and review checklist.            |
| [DESIGN.md](DESIGN.md)                              | Coding conventions, architecture, component APIs, styling and accessibility rules. |
| [AGENTS.md](AGENTS.md)                              | Repository-wide execution instructions for coding agents.                          |
| [docs/game-data.md](docs/game-data.md)              | Game-data ownership, display rules, persistence contracts and source provenance.   |
| [Component Guide](http://localhost:3008/components) | Live examples of the shared UI contract.                                           |

Runtime configuration remains authoritative for actual values: `package.json` owns commands and tool versions,
`src/components/theme/` owns styles, and feature data modules own planner targets. Update the relevant documentation
alongside changes instead of maintaining competing definitions.

## Source map

| Location                                       | Responsibility                                                         |
| ---------------------------------------------- | ---------------------------------------------------------------------- |
| `src/App.tsx`, `src/routes/`                   | Route composition and route identifiers.                               |
| `src/views/Soulforge/`                         | Soul Binding data, rendering and checklist state.                      |
| `src/views/GenusInsight/`                      | Genus targets, board matrix and independent progress.                  |
| `src/views/Arcana/`                            | Gladiator Arcana pools, targets and saved skill rolls.                 |
| `src/views/Presets/`                           | Skill catalog, activity builds and Stigma upgrade priorities.          |
| `src/views/Component/`                         | Shared UI reference examples.                                          |
| `src/components/layouts/`                      | App shell and route headings.                                          |
| `src/components/theme/`                        | Semantic colors, typography, surface styles and Chakra recipes.        |
| `src/components/ui/`, `src/components/select/` | Domain-neutral controls and third-party adapters.                      |
| `src/components/app/`                          | Providers, global feedback and theme controls.                         |
| `src/storage/`, `src/hooks/`                   | Browser persistence, progress subscriptions and shared feedback hooks. |
| `scripts/`                                     | Theme contrast checks and progress regression tests.                   |
| `public/`                                      | Brand assets, game artwork, favicons, home-screen icons and manifest.  |

See [DESIGN.md](DESIGN.md#logic-ownership) before placing new logic or promoting a feature component to shared UI.

## Commands

| Command               | Purpose                                                                       |
| --------------------- | ----------------------------------------------------------------------------- |
| `pnpm dev`            | Start the local server on port 3008.                                          |
| `pnpm chakra-typegen` | Regenerate Chakra types after changing theme tokens, text styles or recipes.  |
| `pnpm check`          | Run formatting, ESLint, contrast checks, TypeScript and the production build. |
| `pnpm test:matrix`    | Run planner progress, migration, Arcana roll and preset regression tests.     |
| `pnpm format:check`   | Check repository formatting without modifying files.                          |
| `pnpm lint:fix`       | Apply safe ESLint fixes; review the diff afterward.                           |
| `pnpm build`          | Type-check and produce a production bundle in `dist/`.                        |
| `pnpm preview`        | Serve an existing production build locally.                                   |

The pre-commit hook runs `pnpm check`. See [CONTRIBUTING.md](CONTRIBUTING.md#verification) for additional checks and browser
coverage required by the changed behavior. Static checks do not establish visual or keyboard accessibility correctness.

## Deployment

The repository uses Vercel's Git integration: pushes to the configured production branch `main` trigger production
builds; eligible branches and PRs receive preview deployments.

- Repository: [neikop/soulforge](https://github.com/neikop/soulforge)
- Production: [soulforge-eta.vercel.app](https://soulforge-eta.vercel.app)
- Build configuration: [vercel.json](vercel.json)

The SPA fallback supports direct navigation to the planners and Component Guide while preserving asset and
API requests. Local project linkage lives in ignored `.vercel/`. Publishing and Git actions require an explicit request
when work is performed by an agent.

## Data provenance

Soul Binding was migrated from the finalized HTML snapshot dated 2026-10-31. A migration or UI refactor does not
revalidate game mechanics. Tiers express planner recommendations, not in-game rarity. Source regions, dates and
limitations are recorded in [docs/game-data.md](docs/game-data.md).

The app started from [neikop/vite-2026](https://github.com/neikop/vite-2026), snapshot
`7f9d385e3d7d8262c2b56a8be8473abc3ef90652`, with independent Git history.
