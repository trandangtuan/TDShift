import { ICONS, type IconName } from '../icons.js';
import logoUrl from '../assets/logo.webp';
import { cx } from './cx';

export type { IconName };

export interface IconProps {
  name: IconName;
  size?: 'sm' | 'lg' | 'xl';
  fill?: boolean;
  className?: string;
  /** Text for screen readers; without it the icon is decorative. */
  label?: string;
}

export function Icon({ name, size, fill, className, label }: IconProps) {
  return (
    <svg
      className={cx('td-icon', size && `td-icon--${size}`, fill && 'td-icon--fill', className)}
      viewBox="0 0 24 24"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
      dangerouslySetInnerHTML={{ __html: (label ? `<title>${label}</title>` : '') + ICONS[name] }}
    />
  );
}

export interface LogoProps {
  product: string;
  tagline?: string;
  href?: string;
}

export function Logo({ product, tagline, href = '#/' }: LogoProps) {
  return (
    <a className="td-logo" href={href}>
      <img className="td-logo__mark" src={logoUrl} alt="" width={38} height={38} />
      <span className="td-logo__text">
        <span className="td-logo__name">
          TDShift <em>{product}</em>
        </span>
        {tagline && <span className="td-logo__tagline">{tagline}</span>}
      </span>
    </a>
  );
}
