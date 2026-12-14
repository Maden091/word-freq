// Top-ten word frequency for a big lowercase ASCII stream.
//
// Strategy in one breath: sweep the raw bytes once, note where
// each word starts, and only cut the word out of the buffer
// when a non-letter byte closes it. A Map holds the tallies.
// The podium is a short list of at most ten rows, so choosing
// the winners never means sorting every distinct word.

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";

const PODIUM = 10;
const A = "a".charCodeAt(0);
const Z = "z".charCodeAt(0);

type Row = [word: string, hits: number];

function countWords(data: Buffer): Map<string, number> {
  const tally = new Map<string, number>();
  let start = -1;
  // Running one step past the last byte flushes a final word
  // that ends without trailing whitespace.
  for (let i = 0; i <= data.length; i++) {
    const byte = i < data.length ? data[i] : 0x20;
    if (byte >= A && byte <= Z) {
      if (start === -1) start = i;
    } else if (start !== -1) {
      const word = data.toString("ascii", start, i);
      tally.set(word, (tally.get(word) ?? 0) + 1);
      start = -1;
    }
  }
  return tally;
}

// Higher count ranks first; a tie goes to the word that
// comes earlier in the alphabet.
function beats(word: string, hits: number, rival: Row): boolean {
  return hits !== rival[1] ? hits > rival[1] : word < rival[0];
}

function topTen(tally: Map<string, number>): Row[] {
  const podium: Row[] = [];
  for (const [word, hits] of tally) {
    // Cheap rejection: once the podium is full, a word that
    // cannot displace its last row never needs a seat search.
    if (podium.length === PODIUM && !beats(word, hits, podium[PODIUM - 1])) {
      continue;
    }
    let place = podium.length;
    while (place > 0 && beats(word, hits, podium[place - 1])) {
      place--;
    }
    if (place < PODIUM) {
      podium.splice(place, 0, [word, hits]);
      if (podium.length > PODIUM) podium.pop();
    }
  }
  return podium;
}

function answer(data: Buffer): string {
  const lines = topTen(countWords(data)).map(
    ([word, hits]) => `${word} ${hits}`,
  );
  return lines.length ? lines.join("\n") + "\n" : "";
}

function main(): void {
  // A mounted harness file beats stdin: read /input/<id>.in,
  // write /output/<id>.out. Hidden placeholder files in
  // /input are skipped so they cannot mask the real input.
  const mounted = existsSync("/input") ? readdirSync("/input") : [];
  const visible = mounted.filter((name) => !name.startsWith(".")).sort();
  if (visible.length > 0) {
    const name = visible[0];
    const result = answer(readFileSync(`/input/${name}`));
    mkdirSync("/output", { recursive: true });
    const outName = name.endsWith(".in")
      ? name.slice(0, -3) + ".out"
      : name + ".out";
    writeFileSync(`/output/${outName}`, result);
    return;
  }
  process.stdout.write(answer(readFileSync(0)));
}

main();
