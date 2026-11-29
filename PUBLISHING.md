# Publishing @tdshift/ui

Inside this repository the services use the source of `packages/ui` directly (its `package.json` stays
`"private": true`, so it can never be published by mistake). Projects outside the repository install a built copy:
`build-npm.mjs` writes it to `packages/ui/npm/` (not kept, made again by every build), with the React components
compiled to plain JavaScript, TypeScript types, the CSS, fonts, icons, assets and server helpers.

## Each release

```bash
cd packages/ui
npm version patch --no-git-tag-version   # or minor / major (see CHANGELOG.md for which), changes package.json
# write what changed in CHANGELOG.md
npm run pack:npm                         # builds npm/ and makes tdshift-ui-<version>.tgz to look at or send
npm publish ./npm                        # to the registry chosen below
```

`npm run build:npm` only builds `npm/`. `npm publish` refuses a version that is already published, so raise the
version every time.

## Choosing the registry (once)

Settings shared by everyone go into `packages/ui/package.json`; `build-npm.mjs` copies `license`, `author`,
`repository`, `homepage` and `publishConfig` into the published package. Tokens go into `~/.npmrc`, never into the
repository.

### GitHub Packages (the registry used, chosen 2026-11-29)

`packages/ui/package.json` already has `"publishConfig": { "registry": "https://npm.pkg.github.com" }`.

1. **Owner.** GitHub Packages only accepts a scope equal to the GitHub owner, so `@tdshift/...` must be published by
   the user or organisation named **`tdshift`**. Create a (free) organisation `tdshift` on GitHub and add the team.
2. **Repository** (recommended). Add to `packages/ui/package.json`
   `"repository": { "type": "git", "url": "https://github.com/tdshift/<repo>.git", "directory": "packages/ui" }`.
   The package is then linked to that repository: it gets the repository's visibility, and people who can read
   the repository can install it. Without it the package is private and access is given one by one on its page.
3. **Token of the publisher.** A token (classic) with `write:packages` (and `read:packages`), once, in `~/.npmrc`
   (not in the repository):
   ```bash
   npm config set //npm.pkg.github.com/:_authToken ghp_...
   ```
4. **Publish** as in "Each release" above. The package then appears under https://github.com/orgs/tdshift/packages.
5. **Users:** see "Install" in `README.md` (a token with `read:packages` and a project `.npmrc`).
   A private package can be given to people outside the organisation on its page: Package settings → Manage access.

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
