// Turns the hand-picked frames into the final lists: 1000 phrases, 1000 visions, 500 reasons for yes and 500 for no.
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('..', import.meta.url);
for (const [name, size] of Object.entries({ phrases: 1000, visions: 1000, 'reasons-yes': 500, 'reasons-no': 500 })) {
  const all = [];
  let frame;
  for (const line of readFileSync(new URL(`scripts/${name}.src.txt`, root), 'utf8').split('\n')) {
    if (!line.trim()) continue;
    if (line.startsWith('# ')) { frame = line.slice(2); continue; }
    const parts = line.split('|');
    const slots = frame.split('{}').length - 1;
    if (parts.length !== slots) throw new Error(`Slot mismatch in "${frame}": ${line}`);
    all.push(frame.replace(/\{\}/g, () => parts.shift()));
  }
  const unique = [...new Set(all)];
  console.log(`${name}: ${all.length} written, ${unique.length} unique`);
  if (unique.length < size) throw new Error(`Only ${unique.length} ${name}, synergy too low`);
  writeFileSync(new URL(`src/${name}.json`, root), JSON.stringify(unique.slice(0, size), null, 2) + '\n');
}
