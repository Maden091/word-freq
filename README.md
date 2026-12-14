[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/Maden091/word-freq/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/Maden091/word-freq/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

# word-freq

Reports the ten most frequent lowercase words in a large
ASCII stream. Plain Node standard library, no dependencies,
and deliberately stingy with work: when the input is huge
and only the head of the ranking matters, almost everything
a naive solution does is waste.

## Running it

The entrypoint is `main.ts` at the repository root:

```sh
node main.ts < sample.txt
```

Fed through stdin, the answer goes to stdout. Under the
harness, a mounted `/input/<id>.in` takes over instead and
the result lands in `/output/<id>.out` (the folder is
created when missing). Dotfiles in `/input` are ignored,
so a placeholder can never shadow the real test file.

Output is one `word count` pair per line, count descending,
ties settled alphabetically. Fewer than ten distinct words
means fewer than ten lines; empty input means empty output.

## Why it is fast

One pass over the raw buffer, byte by byte. The scanner
only remembers where the current word began; the word is
sliced out of the buffer at the moment a non-letter byte
ends it. No token array, no regular expressions, no decode
of the whole stream. Tallies accumulate in a Map.

Winner selection skips sorting the vocabulary entirely. A
podium list capped at ten rows absorbs each count as it
streams past, and once the podium is full most words are
rejected by a single comparison against its last row. The
finishing work stays negligible next to the counting pass.

## Licence

MIT — see the `LICENSE` file beside this one.
