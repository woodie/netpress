# netpress - working notes

The netpress.com homepage: a periodic table of Woodie's projects, from `src/data.ts`, built into `public/` and
published to GitHub Pages on every push to `main`. This repo is public, so these notes cover the page and its plans.

The page is TypeScript in `src/main.ts`, with Vitest specs in `spec/`. It was a Svelte component until 2026-12-26, which added more than it saved.
The aim is the world's simplest portfolio (Woodie), so no framework, and changes go straight to `main` with no issue or PR.

## How the tiles are named

- Each tile has a two-letter symbol. In the humane family and Next Caltrain, the second letter usually names the
  language: g for Go, s for Swift, k for Kotlin, t for TypeScript, b for Ruby, u for Rust (humane-ruby is Hb,
  humane-rust is Hu).
- The scan clients are named for themselves: Cj (cujo), Hc (Huck), Zu (Zouk).
- Precinct Lookup (Pl, the web app) and Street Ranges (Sr, the data and npm package) are two tiles for one repo,
  usegis/precinct-lookup.
- Still open: Nr is used twice (Next Caltrain React and nanoserver-ruby; Nb is an idea for the second), and Rt
  (rutidy, Ruby) reads as Rust.

## Curating the page (later)

Woodie plans to trim the page and explain what each section is for (2026-12-17):

- Drop items that no longer earn a tile.
- Add a short line to some sections saying what they're for, such as Testing's aim of RSpec-style nested specs and
  readable output in every language.
- rutidy is the first candidate for a `standard` tile or removal. gorderly, kotidy and xctidy fix output that had no
  tree; RSpec's own `-fd` already prints one, so rutidy only adds matching looks. Woodie still uses it in scandalous
  and humane-ruby. No `rutidy-rust` either: rsspec already prints the tree.

## What's next (for a new session)

- Get Next Caltrain into the App Store and Google Play: next-caltrain-swift and next-caltrain-kotlin.
- Branch out to new apps, maybe another smartphone app. They would join the Apps row.
