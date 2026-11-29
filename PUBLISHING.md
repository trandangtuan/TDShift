# Publishing @tdshift/ui

Inside this repository the services use the source of `packages/ui` directly (its `package.json` stays
`"private": true`, so it can never be published by mistake). Projects outside the repository install a built copy:
`build-npm.mjs` writes it to `packages/ui/npm/` (not kept, made again by every build), with the React components
compiled to plain JavaScript, TypeScript types, the CSS, fonts, icons, assets and server helpers.

## Each release (on GitHub, the way used now, 2026-11-29)

Other projects install it from https://github.com/trandangtuan/TDShift (see "Install" in `README.md`). That
repository is public and holds **only the UI library**, never the TDShift services:

| On GitHub | What |
|---|---|
| branch `1.1` | the source of `packages/ui` (split out of the TDShift repository with `git subtree split`) |
| branch `dist` | the built package (`packages/ui/npm/`), one commit per version |
| tags `v<version>` | point at `dist` commits; `npm install "github:trandangtuan/TDShift#semver:^0.1.0"` uses them |

```bash
cd packages/ui
npm version patch --no-git-tag-version   # or minor / major (see CHANGELOG.md for which), changes package.json
# write a "## <version> - <date>" section in CHANGELOG.md
git add -A . && git commit -m "ui: <version>"   # in the TDShift repository (kept on this machine)
npm run release:github                   # builds, checks, pushes 1.1 + dist + the tag
```

`release:github` refuses when `packages/ui` has changes that are not committed, when the tag already exists, when
`CHANGELOG.md` has no section for the version, or when the source commit would contain a service folder or `.env`.

The TDShift repository on this machine (all services) has **no remote of its own**. Its remote `github-ui` is the
UI repository, and the hook `.git/hooks/pre-push` lets only `ui-src` (the split), `dist` and `v*` tags go there, so
`git push github-ui main` cannot publish the services by mistake. Keep it that way, or give the services their own
**private** repository.

`npm run build:npm` only builds `npm/`; `npm run pack:npm` also makes `tdshift-ui-<version>.tgz` to look at or send.

## Later: a registry

To install with a plain `npm install @tdshift/ui` (and `npm update`), publish `./npm` to a registry with
`npm publish ./npm`. Settings shared by everyone go into `packages/ui/package.json`; `build-npm.mjs` copies
`license`, `author`, `repository`, `homepage` and `publishConfig` into the published package. Tokens go into
`~/.npmrc`, never into the repository.

### GitHub Packages

`packages/ui/package.json` already has `"publishConfig": { "registry": "https://npm.pkg.github.com" }`.

1. **Owner.** GitHub Packages only accepts a scope equal to the GitHub owner, so `@tdshift/...` must be published by
   the user or organisation named **`tdshift`** (not `trandangtuan`). Create a (free) organisation `tdshift` and
   move the repository there (Settings -> Transfer ownership).
2. **Repository.** Add `"repository": { "type": "git", "url": "https://github.com/tdshift/<repo>.git" }` to
   `packages/ui/package.json`, so the package gets the repository's visibility.
3. **Token of the publisher:** a token (classic) with `write:packages`, once:
   `npm config set //npm.pkg.github.com/:_authToken ghp_...`
4. **Users:** a token with `read:packages` and, in their project's `.npmrc`:
   ```
   @tdshift:registry=https://npm.pkg.github.com
   //npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
   ```

### Other registries

- **npmjs.com, public:** an npm organisation `tdshift`, a licence (`"license": "MIT"` and a `LICENSE` file; without
  one, others have no right to use the code) and `"publishConfig": { "access": "public" }`.
- **Own registry (Verdaccio)**: see below.

### Own registry (Verdaccio), for the team

1. Run Verdaccio (`verdaccio/verdaccio` Docker image), for example deployed on TDShift as `npm.tdshift.info`, with
   logins turned on and `@tdshift/*` limited to `$authenticated` in its `config.yaml`.
2. `npm adduser --registry https://npm.tdshift.info`, then add
   `"publishConfig": { "registry": "https://npm.tdshift.info" }`.
3. Users: `@tdshift:registry=https://npm.tdshift.info` in `.npmrc`, then `npm login --registry https://npm.tdshift.info`.

## What the build checks were (2026-11-29)

In a clean project outside the repository, the packed `.tgz` installed with React 19 and:
- Node imports `@tdshift/ui/react`, `/server` and `/icons`, and `renderToString` renders `AppShell`, `Card`, `Button`;
- TypeScript (`strict`, `moduleResolution` `nodenext` and `bundler`) accepts the types and rejects a wrong icon name;
- `vite build` bundles the components, `styles.css` and the 15 font files.
