// Top-10 word frequency (Node, stdlib only).
// Brief: read /input/<id>.in, write /output/<id>.out, "<word> <count>" lines,
// count desc then word asc, at most 10. Falls back to stdin -> stdout (sample).
// Input words are lowercase ASCII a-z separated by whitespace.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

function top10(buf) {
  const counts = new Map();
  let start = -1;
  for (let i = 0; i <= buf.length; i++) {
    const b = i < buf.length ? buf[i] : 32;
    if (b >= 97 && b <= 122) {
      if (start < 0) start = i;
    } else if (start >= 0) {
      const w = buf.toString('ascii', start, i);
      counts.set(w, (counts.get(w) || 0) + 1);
      start = -1;
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .slice(0, 10)
    .map(([w, c]) => `${w} ${c}`)
    .join('\n') + (counts.size ? '\n' : '');
}

if (existsSync('/input')) {
  const files = readdirSync('/input').filter((f) => f.endsWith('.in')).sort();
  if (files.length) {
    mkdirSync('/output', { recursive: true });
    for (const f of files) {
      writeFileSync(`/output/${f.slice(0, -3)}.out`, top10(readFileSync(`/input/${f}`)));
    }
    process.exit(0);
  }
}
const chunks = [];
process.stdin.on('data', (c) => chunks.push(c));
process.stdin.on('end', () => process.stdout.write(top10(Buffer.concat(chunks))));
