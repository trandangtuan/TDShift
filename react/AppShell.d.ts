import { type ReactNode } from 'react';
import { type IconName } from './Icon.js';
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
export declare function AppShell({ product, tagline, nav, end, children }: AppShellProps): import("react").JSX.Element;
