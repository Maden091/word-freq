// Top-10 word frequency, tuned for very large ASCII streams.
//
// Input is lowercase words (a-z) separated by whitespace. The
// scan walks the buffer once, remembering where the current
// word began; each finished word is sliced out exactly once
// and counted in a Map. No regular expressions, no splitting
// the whole text into an array of every word, and no sorting
// of the full vocabulary at the end: a short leaderboard of
// at most ten entries is maintained while walking the counts.

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const LIMIT = 10;

function countWords(buf) {
  const counts = new Map();
  let start = -1;
  for (let i = 0; i <= buf.length; i++) {
    const code = i < buf.length ? buf[i] : 32;
    if (code >= 97 && code <= 122) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      const word = buf.toString("ascii", start, i);
      counts.set(word, (counts.get(word) || 0) + 1);
      start = -1;
    }
  }
  return counts;
}

// Leaderboard order: higher count first, ties broken by the
// word itself in ascending lexicographic order.
function ranksBefore(aWord, aCount, bWord, bCount) {
  return aCount > bCount || (aCount === bCount && aWord < bWord);
}

function topWords(counts) {
  const board = [];
  for (const [word, count] of counts) {
    let slot = board.length;
    while (slot > 0 && ranksBefore(word, count, board[slot - 1][0], board[slot - 1][1])) {
      slot--;
    }
    if (slot < LIMIT) {
      board.splice(slot, 0, [word, count]);
      if (board.length > LIMIT) board.pop();
    }
  }
  return board;
}

function solve(buf) {
  const lines = topWords(countWords(buf)).map(([word, count]) => word + " " + count);
  return lines.length ? lines.join("\n") + "\n" : "";
}

function main() {
  // Guard: only regular-looking input names are considered, so a
  // stray placeholder file can never shadow the real test input.
  const names = (existsSync("/input") ? readdirSync("/input") : []).filter(
    (name) => !name.startsWith("."),
  );
  if (names.length) {
    const name = names[0];
    const result = solve(readFileSync("/input/" + name));
    mkdirSync("/output", { recursive: true });
    const outName = name.endsWith(".in") ? name.slice(0, -3) + ".out" : name + ".out";
    writeFileSync("/output/" + outName, result);
  } else {
    process.stdout.write(solve(readFileSync(0)));
  }
}

main();
