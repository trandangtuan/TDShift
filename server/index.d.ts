import type { IconName } from '../icons';

export declare const UI_ROOT: string;
export declare const staticMounts: { route: string; dir: string }[];
export declare function stylesheetHref(): string;
export declare function assetHref(name: string): string;
export declare function faviconLinks(): string;
export declare function escapeHtml(value: unknown): string;
export declare function icon(name: IconName, className?: string): string;
export declare function logo(opts?: { product?: string; tagline?: string; href?: string }): string;
export declare function button(opts: {
  label: string;
  type?: 'submit' | 'button';
  variant?: 'primary' | 'soft' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'lg';
  block?: boolean;
  pill?: boolean;
  icon?: IconName;
  iconEnd?: IconName;
  href?: string;
  name?: string;
  value?: string;
}): string;
export declare function field(opts: {
  label: string;
  name: string;
  type?: string;
  value?: string;
  autocomplete?: string;
  required?: boolean;
  minlength?: number;
  hint?: string;
  autofocus?: boolean;
  id?: string;
}): string;
export declare function hidden(name: string, value: string | undefined): string;
export declare function alert(kind: 'info' | 'success' | 'error' | 'warning', text: string | undefined): string;
export declare function appGrid(apps: { name: string; href: string; icon?: IconName }[]): string;
/** `sub` is trusted HTML (escape user data before passing it). */
export declare function authPage(opts: { title: string; heading?: string; sub?: string; body: string; product?: string; lang?: string }): string;
