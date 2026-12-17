# netpress - working notes

The netpress.com homepage: a periodic table of Woodie's projects, from `src/data.js`, built into `public/` and
published to GitHub Pages on every push to `main`. This repo is public, so these notes cover the page and its plans.

## How the tiles are named

- Each tile has a two-letter symbol, and the second letter usually names the language: g for Go, s for Swift,
  k for Kotlin, t for TypeScript, r for Ruby, u for Rust (humane-go is Hg, humane-rust is Hu).
- The scan clients are R plus their language letter: Rk (Huck), Rs (Zouk), Ru (cujo).
- With Rust on the page, a few symbols read wrong: Rs (Zouk, Swift) looks like a `.rs` Rust file, Rt (rutidy, Ruby)
  reads as Rust, and Nr is used twice (Next Caltrain React and nanoserver-ruby). Ideas from 2026-12-17: Zouk as Zk,
  nanoserver-ruby as Nb. Not decided.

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
