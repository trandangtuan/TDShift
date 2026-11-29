// Builds the publishable copy of @tdshift/ui in ./npm, for projects outside this repository.
//   node build-npm.mjs          then   npm publish ./npm   (or npm pack ./npm)
//
// Inside the repository the services keep using the source (react/*.tsx through Vite), so nothing changes for them.
// The copy in ./npm differs only where an outside project needs it:
//   react/index.js     the components compiled to plain ES modules (JSX already turned into react/jsx-runtime calls),
//                      icons and the logo inlined, so any bundler (Vite, webpack, Next.js...) or Node can import it
//   react/*.d.ts       TypeScript types, with ".js" on relative imports so "moduleResolution: nodenext" works too
//   package.json       no "private", no scripts or devDependencies; exports point at the compiled files
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'npm');
const require = createRequire(import.meta.url);
const src = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

// 1. fonts + dist/tdshift-ui.css (the normal build)
await import('./build.mjs');

// 2. a clean output folder
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'react'), { recursive: true });

// 3. React components -> one ES module
await esbuild.build({
  entryPoints: [path.join(root, 'react', 'index.ts')],
  outfile: path.join(out, 'react', 'index.js'),
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  jsx: 'automatic',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  loader: { '.webp': 'dataurl' }, // the logo (14 KB): a data URL works in every bundler, without asset config
  legalComments: 'none',
  logLevel: 'warning',
});

// 4. types
const tsconfig = path.join(out, 'tsconfig.types.json');
const assetTypes = path.join(out, 'assets.types.d.ts'); // what Vite's client types say about `import x from '*.webp'`
fs.writeFileSync(assetTypes, "declare module '*.webp' { const src: string; export default src; }\n");
fs.writeFileSync(tsconfig, JSON.stringify({
  compilerOptions: {
    target: 'ES2022', module: 'ESNext', moduleResolution: 'Bundler', jsx: 'react-jsx', lib: ['ES2023', 'DOM', 'DOM.Iterable'],
    strict: true, skipLibCheck: true, declaration: true, emitDeclarationOnly: true,
    rootDir: path.join(root, 'react'), outDir: path.join(out, 'react'), types: [],
  },
  files: [assetTypes],
  include: [path.join(root, 'react')],
}, null, 2));
try {
  const tsc = path.join(path.dirname(require.resolve('typescript/package.json')), 'bin', 'tsc');
  execFileSync(process.execPath, [tsc, '-p', tsconfig], { stdio: 'inherit' });
} finally {
  fs.rmSync(tsconfig, { force: true });
  fs.rmSync(assetTypes, { force: true });
}
for (const f of fs.readdirSync(path.join(out, 'react')).filter((f) => f.endsWith('.d.ts'))) {
  const file = path.join(out, 'react', f);
  const dts = fs.readFileSync(file, 'utf8')
    .replace(/(from\s+|import\()(['"])(\.\.?\/[^'"]+?)\2/g, (m, pre, q, spec) => (path.extname(spec) ? m : `${pre}${q}${spec}.js${q}`));
  fs.writeFileSync(file, dts);
}

// 5. files used as they are
const NOT_PUBLISHED = new Set(['logo-master.png']); // the large source image of the logo, used by no code
for (const dir of ['css', 'fonts', 'assets', 'dist', 'server']) {
  fs.cpSync(path.join(root, dir), path.join(out, dir), { recursive: true, filter: (f) => !NOT_PUBLISHED.has(path.basename(f)) });
}
for (const f of ['icons.js', 'icons.d.ts', 'README.md', 'CHANGELOG.md', 'LICENSE']) {
  if (fs.existsSync(path.join(root, f))) fs.copyFileSync(path.join(root, f), path.join(out, f));
}
// Be Vietnam Pro is under the SIL Open Font License, which must travel with the font files
fs.copyFileSync(path.join(path.dirname(require.resolve('@fontsource/be-vietnam-pro/package.json')), 'LICENSE'), path.join(out, 'fonts', 'OFL.txt'));

// 6. package.json of the published package
const pkg = {
  name: src.name,
  version: src.version,
  description: src.description,
  license: src.license ?? 'UNLICENSED',
  ...(src.author && { author: src.author }),
  ...(src.repository && { repository: src.repository }),
  ...(src.homepage && { homepage: src.homepage }),
  keywords: ['tdshift', 'design-system', 'react', 'css', 'components', 'vietnamese'],
  type: 'module',
  sideEffects: ['*.css'],
  exports: {
    './styles.css': './css/index.css',
    './bundle.css': './dist/tdshift-ui.css',
    './react': { types: './react/index.d.ts', default: './react/index.js' },
    './icons': { types: './icons.d.ts', default: './icons.js' },
    './server': { types: './server/index.d.ts', default: './server/index.js' },
    './assets/*': './assets/*',
    './package.json': './package.json',
  },
  peerDependencies: { react: '^19.0.0', 'react-dom': '^19.0.0' },
  peerDependenciesMeta: { react: { optional: true }, 'react-dom': { optional: true } },
  ...(src.publishConfig && { publishConfig: src.publishConfig }),
};
fs.writeFileSync(path.join(out, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');

const size = fs.statSync(path.join(out, 'react', 'index.js')).size;
console.log(`@tdshift/ui ${pkg.version} ready to publish in ${path.relative(process.cwd(), out) || '.'}/ (react/index.js ${(size / 1024).toFixed(1)} KB)`);
if (pkg.publishConfig?.registry?.includes('npm.pkg.github.com') && !pkg.repository) {
  console.log('  note: no "repository" in packages/ui/package.json, so on GitHub Packages the package is linked to no repository (private, access given one by one).');
}
if (pkg.license === 'UNLICENSED' && !pkg.publishConfig?.registry?.includes('npm.pkg.github.com')) console.log('  note: no "license" in packages/ui/package.json, so others get no right to use it. Add one before a public publish.');
