import { useEffect, useState, type ReactNode } from 'react';
import { Icon, Logo, type IconName } from './Icon';
import { cx } from './cx';

export interface NavItem {
  href: string;
  label: string;
  icon: IconName;
  current?: boolean;
}

export interface AppShellProps {
  product: string;
  tagline?: string;
  nav: NavItem[];
  /** Right side of the header, e.g. <AccountMenu/>. */
  end?: ReactNode;
  children: ReactNode;
}

/** Header (logo, top navigation on desktop, account) + content + bottom tab bar on phones. */
export function AppShell({ product, tagline, nav, end, children }: AppShellProps) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = (place: 'top' | 'bottom') =>
    nav.map((n) => (
      <a key={`${place}-${n.href}`} href={n.href} aria-current={n.current ? 'page' : undefined}>
        <Icon name={n.icon} />
        {n.label}
      </a>
    ));

  return (
    <div className="td-app">
      <header className={cx('td-header', scrolled && 'is-scrolled')}>
        <div className="td-header__inner">
          <Logo product={product} tagline={tagline} href={nav[0]?.href ?? '#/'} />
          <nav className="td-header__nav" aria-label="Điều hướng chính">
            {links('top')}
          </nav>
          <div className="td-header__end">{end}</div>
        </div>
      </header>
      <main className="td-main">{children}</main>
      <nav className="td-tabbar" aria-label="Điều hướng">
        {links('bottom')}
      </nav>
    </div>
  );
}
