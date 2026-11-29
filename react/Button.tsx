import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { Spinner } from './Feedback';
import { cx } from './cx';

type Variant = 'primary' | 'soft' | 'outline' | 'ghost' | 'danger';

interface CommonProps {
  variant?: Variant;
  size?: 'sm' | 'lg';
  block?: boolean;
  pill?: boolean;
  icon?: IconName;
  iconEnd?: IconName;
  loading?: boolean;
  children?: ReactNode;
}

const classes = (p: CommonProps, extra?: string) =>
  cx('td-btn', `td-btn--${p.variant ?? 'outline'}`, p.size && `td-btn--${p.size}`, p.block && 'td-btn--block', p.pill && 'td-btn--pill', extra);

function Inner({ icon, iconEnd, loading, children }: CommonProps) {
  return (
    <>
      {loading ? <Spinner /> : icon && <Icon name={icon} />}
      {children !== undefined && <span>{children}</span>}
      {iconEnd && !loading && <Icon name={iconEnd} />}
    </>
  );
}

export type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ variant, size, block, pill, icon, iconEnd, loading, children, className, type = 'button', disabled, ...rest }: ButtonProps) {
  return (
    <button {...rest} type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={classes({ variant, size, block, pill }, className)}>
      <Inner icon={icon} iconEnd={iconEnd} loading={loading}>{children}</Inner>
    </button>
  );
}

export type ButtonLinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>;

export function ButtonLink({ variant, size, block, pill, icon, iconEnd, children, className, ...rest }: ButtonLinkProps) {
  return (
    <a {...rest} className={classes({ variant, size, block, pill }, className)}>
      <Inner icon={icon} iconEnd={iconEnd}>{children}</Inner>
    </a>
  );
}

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: IconName;
  /** Required: the button has no visible text. */
  label: string;
  tone?: 'plain' | 'surface' | 'dark';
}

export function IconButton({ icon, label, tone = 'plain', className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button {...rest} type={type} aria-label={label} title={label} className={cx('td-icon-btn', tone !== 'plain' && `td-icon-btn--${tone}`, className)}>
      <Icon name={icon} />
    </button>
  );
}

export interface LinkButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: IconName;
  danger?: boolean;
}

/** Text-only action, e.g. "Thay đổi ⇄". */
export function LinkButton({ icon, danger, children, className, type = 'button', ...rest }: LinkButtonProps) {
  return (
    <button {...rest} type={type} className={cx('td-link-btn', danger && 'td-link-btn--danger', className)}>
      {children}
      {icon && <Icon name={icon} />}
    </button>
  );
}
