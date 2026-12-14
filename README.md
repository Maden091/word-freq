[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/Maden091/word-freq/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/Maden091/word-freq/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

# word-freq

The ten most frequent lowercase words in a large ASCII text
stream, counted in Node with the standard library only and
as little wasted work as possible.

## Running it

```sh
node main.mjs < sample.txt
```

When the harness mounts `/input/<id>.in`, the program reads
that file and writes `/output/<id>.out` instead. Either way
the output is one `word count` pair per line, ordered by
count descending with ties broken lexicographically, and
fewer than ten lines when the text holds fewer distinct
words.

## How it stays fast

The buffer is scanned once, byte by byte. A word is sliced
out of the buffer only when it ends, then counted in a Map,
so no array of every word is ever built and no regular
expression touches the text. At the end there is no full
sort of the vocabulary either: a leaderboard capped at ten
entries is maintained while walking the counts, which keeps
the finishing step proportional to the number of distinct
words times ten comparisons at worst, and usually far less
because most words never enter the board.

## Licence

MIT; the full text lives in the accompanying `LICENSE` file.
