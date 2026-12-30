// Releases to git, npm, GitHub and the official MCP Registry.
//   npm run release -- patch    bump (patch, minor, major or an exact version), then release
//   npm run release             release the version in package.json, or finish an interrupted release
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const REPO = 'PapiSpielt/ask-the-ceo';
const BUNDLE = 'ask-the-ceo-mcp.mcpb';

const run = (cmd, ...args) => {
  console.log(`\n$ ${cmd} ${args.join(' ')}`);
  execFileSync(cmd, args, { stdio: 'inherit' });
};
const read = (cmd, ...args) => execFileSync(cmd, args, { encoding: 'utf8' }).trim();
const succeeds = (cmd, ...args) => spawnSync(cmd, args, { stdio: 'ignore' }).status === 0;
const fail = (message) => { console.error(`\n❌ ${message}`); process.exit(1); };

// Every build rewrites the .mcpb with new timestamps, so a change to it alone is fine.
const dirty = read('git', 'status', '--porcelain').split('\n').filter((l) => l && !l.endsWith(` ${BUNDLE}`));
if (dirty.length) fail(`Commit your changes first:\n${dirty.join('\n')}`);
if (read('git', 'branch', '--show-current') !== 'main') fail('Switch to main first.');
run('git', 'fetch', '--tags', 'origin');
if (!succeeds('git', 'merge-base', '--is-ancestor', 'origin/main', 'HEAD')) fail('main is behind origin/main, pull first.');
if (!succeeds('npm', 'whoami')) fail('Not logged in to npm. Run: npm login');
const ghReady = succeeds('gh', 'auth', 'status');
if (!ghReady) console.warn('\n⚠️  GitHub CLI is missing or not logged in, the GitHub release will have to wait.');
const registryReady = succeeds('mcp-publisher', '--help');
if (!registryReady) console.warn('\n⚠️  mcp-publisher is missing, the MCP Registry will have to wait.');

const bump = process.argv[2];
if (bump) run('npm', 'version', bump, '--no-git-tag-version');
const { name, version, mcpName } = JSON.parse(readFileSync('package.json', 'utf8'));
const tag = `v${version}`;

if (!succeeds('git', 'rev-parse', '--verify', '--quiet', `refs/tags/${tag}`)) {
  const server = JSON.parse(readFileSync('server.json', 'utf8'));
  server.version = version;
  for (const p of server.packages) p.version = version;
  writeFileSync('server.json', JSON.stringify(server, null, 2) + '\n');
  run('npm', 'test');
  run('git', 'add', '--all');
  if (!succeeds('git', 'diff', '--cached', '--quiet')) run('git', 'commit', '-m', `Release ${tag}`);
  run('git', 'tag', '-a', tag, '-m', tag);
} else if (read('git', 'rev-parse', `${tag}^{commit}`) !== read('git', 'rev-parse', 'HEAD')) {
  fail(`${tag} already exists on another commit. Bump the version: npm run release -- patch`);
} else {
  console.log(`\n${tag} is already tagged here, picking up where we left off.`);
  run('git', 'checkout', '--', BUNDLE); // release the bundle that was tagged
}
run('git', 'push', '--atomic', 'origin', 'main', tag);

if (succeeds('npm', 'view', `${name}@${version}`, 'version')) console.log(`\n${name}@${version} is already on npm.`);
else run('npm', 'publish', '--ignore-scripts'); // tests ran before tagging

if (!ghReady) fail(`GitHub release missing. Install the GitHub CLI, run "gh auth login", then: npm run release`);
if (succeeds('gh', 'release', 'view', tag, '--repo', REPO)) console.log(`\nGitHub release ${tag} already exists.`);
else run('gh', 'release', 'create', tag, BUNDLE, '--repo', REPO, '--verify-tag', '--title', tag, '--generate-notes');

if (!registryReady) fail('MCP Registry entry missing. Run "brew install mcp-publisher", then: npm run release');
const entry = `https://registry.modelcontextprotocol.io/v0.1/servers/${encodeURIComponent(mcpName)}/versions/${version}`;
if ((await fetch(entry)).ok) console.log(`\n${mcpName} ${version} is already in the MCP Registry.`);
else {
  run('mcp-publisher', 'wait-for-npm', 'server.json'); // npm needs a moment to show new versions
  run('mcp-publisher', 'login', 'github');
  run('mcp-publisher', 'publish', 'server.json');
}

console.log(`\n🪙 ${tag} is out.`);
