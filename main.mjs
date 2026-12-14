// Ten most frequent words, counted without wasting motion.
//
// The input is a large ASCII stream of lowercase words split
// by whitespace. Rather than decoding the whole thing or
// splitting it into an array of every token, the scanner
// walks the raw buffer a single time and only materialises a
// word at the moment it ends. Counts live in a Map. Picking
// the winners never sorts the full vocabulary: a leaderboard
// that holds at most ten rows is updated as counts stream
// past, so the finish costs almost nothing next to the scan.

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";

const BOARD_SIZE = 10;
const LOWER_A = 97;
const LOWER_Z = 122;

function tally(buffer) {
  const counts = new Map();
  let wordStart = -1;
  // One extra pass past the end flushes a trailing word that
  // has no whitespace after it.
  for (let index = 0; index <= buffer.length; index++) {
    const byte = index < buffer.length ? buffer[index] : 32;
    if (byte >= LOWER_A && byte <= LOWER_Z) {
      if (wordStart < 0) wordStart = index;
    } else if (wordStart >= 0) {
      const word = buffer.toString("ascii", wordStart, index);
      counts.set(word, (counts.get(word) ?? 0) + 1);
      wordStart = -1;
    }
  }
  return counts;
}

// Ordering rule for the board: bigger count wins; equal
// counts fall back to plain alphabetical order.
function outranks(candidateWord, candidateCount, rivalWord, rivalCount) {
  if (candidateCount !== rivalCount) return candidateCount > rivalCount;
  return candidateWord < rivalWord;
}

function leaders(counts) {
  const board = [];
  for (const [word, count] of counts) {
    let seat = board.length;
    while (
      seat > 0 &&
      outranks(word, count, board[seat - 1][0], board[seat - 1][1])
    ) {
      seat -= 1;
    }
    if (seat < BOARD_SIZE) {
      board.splice(seat, 0, [word, count]);
      if (board.length > BOARD_SIZE) board.pop();
    }
  }
  return board;
}

function render(buffer) {
  const rows = leaders(tally(buffer)).map(
    ([word, count]) => `${word} ${count}`,
  );
  return rows.length === 0 ? "" : rows.join("\n") + "\n";
}

function run() {
  // Harness route first: a mounted /input/<id>.in wins over
  // stdin, and its answer lands in /output/<id>.out. Dotfiles
  // are ignored so placeholders never shadow the real input.
  const mounted = existsSync("/input") ? readdirSync("/input") : [];
  const inputs = mounted
    .filter((name) => !name.startsWith("."))
    .sort();
  if (inputs.length > 0) {
    const [name] = inputs;
    const answer = render(readFileSync(`/input/${name}`));
    mkdirSync("/output", { recursive: true });
    const outputName = name.endsWith(".in")
      ? `${name.slice(0, -3)}.out`
      : `${name}.out`;
    writeFileSync(`/output/${outputName}`, answer);
    return;
  }
  process.stdout.write(render(readFileSync(0)));
}

run();
