# design, a pack for tldraw-sync

Teaches a board's agents how interface design for tldraw-sync is done: look at the real app
first, draw the phone with the iPad, keep to what the person has said they do not want, and
have a fresh reviewer check the design before it is shown.

- `PACK.md` is the one page every agent of a board given this pack is told when it starts.
- `grammar.md` says how the app already builds a list, a sheet, a menu.
- `reviewer.md` is the brief handed to a fresh agent that checks a design.
- `scripts/look.mjs` photographs a running app at iPad and phone sizes.
- `scripts/tokens.mjs` prints the app's real colours, type and sizes from its stylesheet.

## Releasing

A release is a tag, and one command makes it:

    bun release.mjs 0.2.0 "what changed"

It writes the version into `pack.json`, commits, tags the commit `v0.2.0` and pushes both.
Nothing else changes anywhere: the list of packs names no version. Boards see the new release
the next time their Packs sheet is opened, or `tldraw-sync pack-get` is run, and take it with
one tap.
