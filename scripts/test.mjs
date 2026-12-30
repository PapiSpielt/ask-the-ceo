// Talks to the bundled server through a real MCP client.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const root = new URL('..', import.meta.url);
const phrases = JSON.parse(readFileSync(new URL('src/phrases.json', root)));
assert.equal(new Set(phrases).size, 1000);
const visions = JSON.parse(readFileSync(new URL('src/visions.json', root)));
assert.equal(new Set(visions).size, 1000);
for (const answer of ['yes', 'no']) {
  const reasons = JSON.parse(readFileSync(new URL(`src/reasons-${answer}.json`, root)));
  assert.equal(new Set(reasons).size, 500);
}

const client = new Client({ name: 'board-of-directors', version: '1.0.0' });
await client.connect(new StdioClientTransport({
  command: process.execPath,
  args: [process.argv[2] ?? fileURLToPath(new URL('dist/server/index.js', root))],
}));
const ask = (question) => client.callTool({ name: 'ask_ceo', arguments: { question } });

assert.deepEqual((await client.listTools()).tools.map((t) => t.name), ['ask_ceo']);

const count = { yes: 0, no: 0 };
const seen = new Set();
for (let i = 0; i < 1000; i++) {
  const { content: [{ text }], isError } = await ask('Should we buy a yacht?');
  assert.ok(!isError);
  const m = text.match(/^👔 \*\*(.+)\*\*\n\n\*\*Reason:\*\* Because .+\n\n\*\*Wisdom:\*\* (.+)\n\n\*\*Vision fit:\*\* .+$/);
  assert.ok(m, text);
  assert.ok(!/\{\w*\}|undefined/.test(text), text);
  assert.ok(phrases.includes(m[2]));
  seen.add(m[2]);
  count[/\bno\b|not\./i.test(m[1]) ? 'no' : 'yes']++;
}
assert.ok(count.yes > 400 && count.no > 400, JSON.stringify(count));

for (const q of ['Why are we here?', 'What is EBITDA?', 'Hey CEO, how are you?', "What's our plan?", 'Warum machen wir das?', 'Was machen wir?'])
  assert.ok((await ask(q)).isError, q);
for (const q of ['Was it worth it?', 'Was the merger a mistake?', 'Is this what we want?', 'Sollen wir das kaufen?', 'Pizza for lunch?', 'Whatever happens, do we launch?'])
  assert.ok(!(await ask(q)).isError, q);

console.log('1000 decisions:', count, `| ${seen.size} different phrases used`);
console.log('\nQ: Should we replace all CEOs?\n' + (await ask('Should we replace all CEOs?')).content[0].text);
await client.close();
