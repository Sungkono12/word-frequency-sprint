// Top-10 word frequency: single scan, Map counts, count-desc /
// word-asc ordering. Input is lowercase a-z words split by whitespace.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

function solve(text) {
  const counts = new Map();
  let start = -1;
  for (let i = 0; i <= text.length; i++) {
    const c = i < text.length ? text.charCodeAt(i) : 32;
    if (c > 32) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      const w = text.slice(start, i);
      counts.set(w, (counts.get(w) || 0) + 1);
      start = -1;
    }
  }
  // Ties break lexicographically ascending, per the brief.
  const limit = Math.min(10, counts.size);
  const ranked = Array.from(counts);
  ranked.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  const top = ranked.slice(0, limit);
  return top.map(([w, n]) => w + " " + n).join("\n") + (top.length ? "\n" : "");
}
try {
  for (const f of readdirSync("/input")) {
    if (f.endsWith(".in"))
      writeFileSync("/output/" + f.slice(0, -3) + ".out",
        solve(readFileSync("/input/" + f, "utf8")));
  }
} catch {
  process.stdout.write(solve(readFileSync(0, "utf8")));
}
