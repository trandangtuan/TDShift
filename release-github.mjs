// Releases @tdshift/ui on GitHub, so other projects can install it straight from there (no registry, no token):
//   npm install "github:trandangtuan/TDShift#semver:^0.1.0"
//
// What it pushes to the remote (only these, never the TDShift services):
//   1.1            the source of packages/ui only (git subtree split of the committed packages/ui folder)
//   dist           the built package (what build-npm.mjs writes to ./npm), one commit per version
//   v<version>     a tag on that dist commit; npm resolves "#semver:..." and "#v0.1.0" to these tags
//
// Steps: raise "version" in package.json, write CHANGELOG.md, commit, then  npm run release:github
// Remote: UI_REMOTE, else "github-ui" if it exists, else "origin". Source branch on the remote: UI_SRC_BRANCH (1.1).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const git = (args, opts = {}) => (execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'], ...opts }) ?? '').trim();
const tryGit = (args, opts) => { try { return git(args, opts); } catch { return null; } };
const fail = (msg) => { console.error(`release: ${msg}`); process.exit(1); };

const { version } = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const tag = `v${version}`;
const top = git(['rev-parse', '--show-toplevel']);
const prefix = path.relative(top, root).split(path.sep).join('/'); // "packages/ui" in the TDShift repo, "" in a UI-only clone
const remotes = git(['remote']).split('\n');
const remote = process.env.UI_REMOTE || (remotes.includes('github-ui') ? 'github-ui' : 'origin');
const srcBranch = process.env.UI_SRC_BRANCH || '1.1';
if (!remotes.includes(remote)) fail(`no git remote "${remote}"`);

// 1. only committed work is released
if (git(['status', '--porcelain', '--', '.'])) fail(`${prefix || '.'} has changes that are not committed. Commit them first.`);
if (tryGit(['ls-remote', '--exit-code', '--tags', remote, `refs/tags/${tag}`])) fail(`${tag} is already released. Raise "version" in package.json.`);
if (!fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8').includes(`## ${version}`)) fail(`CHANGELOG.md has no "## ${version}" section.`);

// 2. build
execFileSync(process.execPath, [path.join(root, 'build-npm.mjs')], { cwd: root, stdio: 'inherit' });

// 3. the source of the UI only
let srcCommit;
if (prefix) {
  console.log(`splitting ${prefix} out of the repository (only this folder goes to GitHub)...`);
  srcCommit = git(['subtree', 'split', `--prefix=${prefix}`], { cwd: top, stdio: ['ignore', 'pipe', 'ignore'] }).split('\n').pop();
  git(['update-ref', 'refs/heads/ui-src', srcCommit]);
} else {
  srcCommit = git(['rev-parse', 'HEAD']);
}
const leaked = git(['ls-tree', '--name-only', srcCommit]).split('\n').filter((f) => ['Account', 'Store', 'Fit', 'Avatar', 'Workspace', 'Home', '.env'].includes(f));
if (leaked.length) fail(`the source commit contains ${leaked.join(', ')}: not pushing.`);

// 4. the built package as a commit on "dist" (its own index, so the working tree and the normal index are untouched)
tryGit(['fetch', '-q', remote, '+refs/heads/dist:refs/heads/dist']);
const index = path.resolve(root, git(['rev-parse', '--git-dir']), 'tdshift-ui-release.index');
fs.rmSync(index, { force: true });
const env = { ...process.env, GIT_INDEX_FILE: index };
git(['--work-tree', path.join(root, 'npm'), 'add', '-A', '-f', '.'], { env });
const tree = git(['write-tree'], { env });
fs.rmSync(index, { force: true });
const parent = tryGit(['rev-parse', '-q', '--verify', 'refs/heads/dist']);
const distCommit = git(['commit-tree', tree, ...(parent ? ['-p', parent] : []), '-m', `@tdshift/ui ${version} (built package)\n\nsource: ${srcCommit}`]);
git(['update-ref', 'refs/heads/dist', distCommit]);
git(['tag', '-f', tag, distCommit]);

// 5. push
const force = process.argv.includes('--force-source') ? '+' : '';
git(['push', remote, `${force}${srcCommit}:refs/heads/${srcBranch}`, 'refs/heads/dist:refs/heads/dist', `refs/tags/${tag}:refs/tags/${tag}`], { stdio: 'inherit' });

const url = git(['remote', 'get-url', remote]).replace(/^git@github\.com:/, 'https://github.com/').replace(/\.git$/, '');
const slug = url.replace('https://github.com/', '');
console.log(`\n@tdshift/ui ${version} released: ${url}/tree/${tag}`);
console.log(`install:  npm install "github:${slug}#semver:^${version}"`);
