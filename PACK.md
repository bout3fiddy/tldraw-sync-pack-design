# Design

How interface design for tldraw-sync is done. Follow it whenever you design or redesign
anything a person sees: a screen, a sheet, a row, a state. It comes from reading 24 past design
sessions and what the person sent back in them. Each rule below is there because skipping it
cost a round.

## 1. Look before you draw

Most rejected designs were drawn from memory of the app, and did not look like it.

- Photograph the real screen you are changing, at iPad and phone sizes, before the first
  artboard. From the app's code folder:
  `bun <this pack>/scripts/look.mjs --url http://127.0.0.1:50041/ --out <folder> --tap "Boards"`
  Read the pictures, and words.txt beside them, which lists the words on the real controls.
- Read the real colours, type and sizes: `bun <this pack>/scripts/tokens.mjs <code folder>`.
  Use only these. Never a remembered or invented palette.
- Read grammar.md in this pack: how the app already builds a list, a sheet, a menu, a choice.
  A new design is built from those, and adds a new kind of thing only when none of them fits.
- Place the photograph on the artboard, beside your design, labelled "Today".

## 2. Draw the phone with the iPad

A design is not done until it exists at both sizes. Phone was forgotten in one session in five.

- Three artboards for every screen: iPad wide 1180 by 820, iPad upright 820 by 1180, phone 390
  by 844. Draw the phone in the same sitting, not after feedback.
- On a phone a side panel becomes a sheet from the bottom, and a row of controls becomes a
  list. Do not shrink the iPad design.

## 3. What this person sends back

These are standing, said more than once. A design that breaks one comes back.

- No boxed cards around things. A list is lines, not boxes.
- No filled pill buttons, and few fills at all. An action is a word, in green when it is the
  one to take. A chosen row has a tick or a small mark, not a filled background.
- Fewer words. A label says what the thing is in the plainest words. No dot separators, no
  dashes joining clauses, no slashes, no word the person would not say aloud.
- Sans serif (Figtree) for the interface and for chat. Serif only where the app already uses it.
- No blur, glow or soft fade for decoration. A hard cut sideways; a fade only where more waits.
- Controls never cover the drawing. The canvas is the point of the app.
- An empty area is a question to answer, not to fill: say what earns the space, or remove it.
- Touch targets 44 points. Icon-only controls carry a spoken name.
- Real content: real board names of believable length, one very long title, one empty state,
  and what is shown when the thing fails.

## 4. Work in Paper without waste

- Load the Paper guide once per session, not before every call.
- One artboard per screen and size, named "<screen>, <size>". Keep the previous version beside
  the new one until the person has chosen; never overwrite the only copy.
- Duplicate and restyle before writing new HTML: it keeps spacing and type the same.
- Look at a screenshot of each artboard after every meaningful change, at full size.

## 5. Check before you show

Only 3 sessions in 24 had someone check the design before the person saw it. Do it every time.

- Hand reviewer.md from this pack, your artboards and the "Today" photographs to a fresh
  agent that has not seen your reasoning. Fix what it finds. Where you disagree with it, do
  not settle it yourself: show the person both, in one line each.
- Look at every artboard once more after the last fix. Never show one you have not seen.
- Check yourself: the long title does not overflow; nothing is clipped at 390 wide; every
  colour is a token; every rule in part 3 holds.

## 6. Show it

- Put the design on the board the person asked from, as pictures: Today, then Proposed, at
  both sizes, with at most one short line under each saying what changed.
- Say in one or two sentences what you would pick and why. Offer a choice only where you
  could not decide, and then at most two.
- When the person corrects something that would apply to the next design too, tell them it
  belongs in this pack, so the pack gets better.
