# @tdshift/ui

The TDShift design system: colour and size tokens, CSS components (`td-*` classes), the Be Vietnam Pro font
(Vietnamese + Latin), icons, React components and server-side HTML helpers. Every TDShift service uses it, so they
all look the same. All components are shown at **https://fit.tdshift.info/#/ui**.

## Install

Straight from GitHub (no registry, no token). Each version is a tag `v<version>` on the branch `dist`, which holds
the built package:

```bash
npm install "github:trandangtuan/TDShift#semver:^0.1.0"   # newest 0.1.x
npm install "github:trandangtuan/TDShift#v0.1.0"          # exactly 0.1.0
```

It is installed as `@tdshift/ui` (`"@tdshift/ui": "github:trandangtuan/TDShift#semver:^0.1.0"` in `package.json`).
To move to a newer version, run the same command again, with a new range for a new minor or major version (read
`CHANGELOG.md` first). The versions are listed at https://github.com/trandangtuan/TDShift/tags.

The branch `1.1` is the source; do not install it (it must be built first).

React is a peer dependency (React 19). It is only needed for `@tdshift/ui/react`.

## Use with React (Vite, Next.js, webpack...)

```tsx
import '@tdshift/ui/styles.css'; // once, in the app entry
import { AppShell, Button, Card, ToastProvider } from '@tdshift/ui/react';

export function App() {
  return (
    <ToastProvider>
      <AppShell product="My app" nav={[{ href: '#/', label: 'Trang chủ', icon: 'home' }]}>
        <Card>
          <Button icon="check">Lưu</Button>
        </Card>
      </AppShell>
    </ToastProvider>
  );
}
```

Components: `AppShell`, `AccountMenu`, `Logo`, `Icon`, `Button`, `ButtonLink`, `IconButton`, `LinkButton`, `Card`,
`SectionHeader`, `PageTitle`, `EmptyState`, `KeyValue`, `Features`, `Field`, `Input`, `Select`, `Textarea`,
`Segmented`, `Slider`, `ColorPicker`, `Disclosure`, `Alert`, `Badge`, `Avatar`, `Spinner`, `Skeleton`, `Steps`,
`Sheet`, `ImageViewer`, `ToastProvider`/`useToast`, `SelectableTile`, `AddTile`, `Dropzone`, `ProductCard`,
`ProductGrid`, `Price`/`formatPrice`, `Tabs`, `ChoiceChips`, `ChipsInput`, `ImageInput`, `cx`.
The props are in the TypeScript types that ship with the package.

## Use without React

- **Only the CSS:** `import '@tdshift/ui/styles.css'` in a bundler, or link the single prebuilt file
  `node_modules/@tdshift/ui/dist/tdshift-ui.css` (export `@tdshift/ui/bundle.css`). It loads the fonts from
  `../fonts/`, so serve the `dist` and `fonts` folders side by side. Then write the `td-*` classes yourself.
- **Icons as SVG strings:** `import { iconSvg, ICONS } from '@tdshift/ui/icons'`.
- **Server-rendered pages (Node, Express):** `@tdshift/ui/server` builds the same HTML as the React components.

```js
import express from 'express';
import { staticMounts, authPage, field, button, alert } from '@tdshift/ui/server';

const app = express();
for (const m of staticMounts) app.use(m.route, express.static(m.dir, { immutable: true, maxAge: '1y' }));
app.get('/login', (req, res) => res.send(authPage({
  title: 'Đăng nhập',
  body: field({ name: 'email', label: 'E-mail', type: 'email' }) + button({ label: 'Tiếp tục', type: 'submit' }),
})));
```

## Theme

Colours, radii, spacing and fonts are CSS variables (`--td-*`, in `css/tokens.css`). Override them after the
stylesheet to change the look without touching the components:

```css
:root { --td-primary-500: #14b8a6; --td-primary-600: #0f766e; }
```

## Licences

The Be Vietnam Pro font files are under the SIL Open Font License 1.1 (`fonts/OFL.txt`).
