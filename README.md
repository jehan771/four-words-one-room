# Four Words, One Room: The Line You Said Out Loud

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/jehan771/four-words-one-room/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50/jehan771/four-words-one-room/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50)

Entry for the [make.fun bounty "Four Words, One Room: The Line You Said Out Loud"](https://make.fun/bounty/u-quick-wren-74-4139-four-words-one-room-the-line-you-f9192b50).

## The entry

One line of direct speech a person said out loud in a room and immediately
regretted, with at most one sentence of context before it:

> Everyone was clapping for the bride. 'Six months — I mean, congratulations!'

## How it works

`main.ts` writes that single line to `/output/entry.txt` (76 characters,
no trailing newline). The text is fixed, so every run produces the exact
same bytes. Before writing, the program checks the text against the house
gate itself: 1 to 140 characters, not only whitespace.

Run it with Node 22.18 or later:

```sh
node main.ts
```
