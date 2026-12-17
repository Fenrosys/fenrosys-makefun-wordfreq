import * as fs from "fs";
import * as path from "path";

// Top-10 word frequency: count desc, then word asc.
function solve(text: string): string {
  const counts = new Map<string, number>();
  for (const w of text.split(/\s+/)) {
    if (!w) continue;
    counts.set(w, (counts.get(w) ?? 0) + 1);
  }
  const rows = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .slice(0, 10);
  return rows.map(([w, c]) => `${w} ${c}`).join("\n") + (rows.length ? "\n" : "");
}

function main(): void {
  if (fs.existsSync("/input")) {
    const files = fs.readdirSync("/input").filter((f) => f.endsWith(".in")).sort();
    if (files.length) {
      fs.mkdirSync("/output", { recursive: true });
      for (const name of files) {
        const text = fs.readFileSync(path.join("/input", name), "utf8");
        fs.writeFileSync(path.join("/output", name.slice(0, -3) + ".out"), solve(text));
      }
      return;
    }
  }
  process.stdout.write(solve(fs.readFileSync(0, "utf8")));
}

main();
