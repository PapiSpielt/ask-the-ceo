// Bundles everything into one file, then packs it for Claude Desktop.
import { execFileSync } from 'node:child_process';
import { copyFileSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';

process.chdir(new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
rmSync('dist', { recursive: true, force: true });
const { metafile } = await build({ metafile: true, entryPoints: ['src/server.js'], bundle: true, platform: 'node', target: 'node20', format: 'cjs', banner: { js: '#!/usr/bin/env node' }, outfile: 'dist/server/index.js' });
// package.json is the only place that holds the version.
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
writeFileSync('dist/manifest.json', JSON.stringify({ ...JSON.parse(readFileSync('manifest.json', 'utf8')), version }, null, 2) + '\n');
copyFileSync('LICENSE', 'dist/LICENSE');
copyFileSync('assets/logo.png', 'dist/icon.png');

// Ship the license and notice files of every package that ended up in the bundle.
const inputs = Object.values(metafile.outputs)
  .flatMap((o) => Object.entries(o.inputs))
  .filter(([, { bytesInOutput }]) => bytesInOutput > 0)
  .map(([file]) => file);
const bundled = new Set(inputs
  .map((file) => file.match(/^.*node_modules\/(?:@[^/]+\/)?[^/]+/)?.[0])
  .filter(Boolean));
const notices = [...bundled].sort().map((dir) => {
  const { name, version: packageVersion, license } = JSON.parse(readFileSync(`${dir}/package.json`, 'utf8'));
  const files = readdirSync(dir).filter((f) => /^(licen[cs]e|notice|copying)/i.test(f)).sort();
  if (!files.some((f) => !/^notice/i.test(f))) throw new Error(`No license file found for ${name}`);
  return `${name}@${packageVersion} (${license})\n\n${files.map((f) => readFileSync(`${dir}/${f}`, 'utf8').trim()).join('\n\n')}\n`;
});
// The MCP SDK ships with more packages already inlined, visible only as "//#region" comments.
// Their license texts live in licenses/. A missing one (say, after an SDK update) fails the build here.
const inlined = new Set(inputs.filter((file) => file.includes('node_modules/@modelcontextprotocol/'))
  .flatMap((file) => [...readFileSync(file, 'utf8').matchAll(/^\/\/#region .*\.pnpm\/(@?[^@/]+@[^_(/]+)[^/]*\/node_modules\//gm)])
  .map(([, id]) => id.replace('+', '__')));
for (const id of [...inlined].sort()) notices.push(readFileSync(`licenses/${id}.txt`, 'utf8'));
writeFileSync('dist/THIRD_PARTY_LICENSES.txt',
  `dist/server/index.js bundles the packages below, each under its own license.\n\n${notices.join(`\n${'='.repeat(78)}\n\n`)}`);

writeFileSync('dist/package.json', '{ "type": "commonjs" }\n');
execFileSync(process.execPath, ['node_modules/@anthropic-ai/mcpb/dist/cli/cli.js', 'pack', 'dist', 'ask-the-ceo-mcp.mcpb'], { stdio: 'inherit' });
