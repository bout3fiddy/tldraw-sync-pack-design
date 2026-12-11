# How the app already builds things

Read with the photographs from scripts/look.mjs: this says what to look for. The code is the
truth, in src/client: styles.css, settings_page.css, home_page.css.

## Surfaces

- The page is vellum. Things lifted off it (a sheet, a menu, a dialog) are sheet colour with
  the lift shadow and corners of 16. There are no outlined boxes on the page.
- Corners are rounded squircles: 12 for controls, 14 for rows, 16 for sheets, 26 for cards on
  the canvas.
- Lines between things are the rule colour, one pixel, and are rare: spacing separates first.

## A list

- A plain column of rows, 48 tall or more, no boxes, no dividers between rows.
- A row is: an optional icon in lead, a name in ink, an optional value in lead on the right,
  and at the far right a small chevron when it opens something, or a green tick when chosen.
- Hover is a faint wash. There is no selected fill in Settings; choice is the tick.
- A row with a second line puts it under the name, smaller, in lead.

## A sheet over the page

- A dialog in the middle on iPad, from the bottom on a phone, at most about 30 to 34 rem wide.
- Its title is the name of the thing it is about.
- A sheet that is one choice from a list closes on the choice, with no button. A sheet with
  several things to set ends with one action on the right, "Done".
- A sheet does one thing. Two things are two sheets.

## A menu under a row

- Opens in the list, under its row, from a hold. Items are an icon and one word: Rename,
  Prompt, Packs, Delete.

## Actions

- The one action to take is green. Everything else is ink or lead.
- An action inside a list is a word in green, not a button with a background.
- Destructive actions are rose, and ask once.

## Type

- Figtree for everything in the interface. Sizes come from the tokens; weights 400 and 600.
- Newsreader, the serif, is for long reading text only where the app already sets it.

## The canvas

- The drawing fills the screen. The board list is a panel on the left, 288 wide, that slides
  away; chat is a panel on the right. Neither may cover the drawing while the person draws.
