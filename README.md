[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/Maden091/word-freq/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/Maden091/word-freq/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

# word-freq

A Node program that reports the ten most frequent lowercase
words in a large ASCII text stream, using nothing beyond
the standard library and doing as little wasted work as the
problem allows. It is built for the case where the input
is big, the clock is short, and only the head of the
ranking matters.

## Two ways to run it

```sh
node main.mjs < sample.txt
```

With a sample on stdin, answers go to stdout. When the
harness mounts `/input/<id>.in`, the program reads that
file instead and writes `/output/<id>.out`, creating the
output folder if needed. Dotfiles in `/input` are skipped
so a placeholder can never shadow the real test file.

Either route produces the same format: one `word count`
pair per line, ordered by count descending, ties broken
alphabetically. Text holding fewer than ten distinct words
simply produces fewer than ten lines, and empty input
produces empty output.

## Where the speed comes from

The buffer is scanned exactly once, byte by byte. The
scanner remembers where the current word began and slices
it out of the buffer only when a non-letter byte ends it,
so no array of every word is ever built and no regular
expression touches the text. Each finished word increments
a counter in a Map.

Picking winners avoids sorting the whole vocabulary. A
leaderboard capped at ten entries is maintained while
walking the counts: each word bubbles up only as far as
its count and spelling earn, and most words in a large
stream never enter the board at all. The finishing step
therefore stays tiny next to the single counting pass.

## Licence

MIT. The full text lives in the accompanying `LICENSE`
file.
