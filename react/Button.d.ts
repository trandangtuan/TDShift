import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { type IconName } from './Icon.js';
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
export type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;
export declare function Button({ variant, size, block, pill, icon, iconEnd, loading, children, className, type, disabled, ...rest }: ButtonProps): import("react").JSX.Element;
export type ButtonLinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>;
export declare function ButtonLink({ variant, size, block, pill, icon, iconEnd, children, className, ...rest }: ButtonLinkProps): import("react").JSX.Element;
export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    icon: IconName;
    /** Required: the button has no visible text. */
    label: string;
    tone?: 'plain' | 'surface' | 'dark';
}
export declare function IconButton({ icon, label, tone, className, type, ...rest }: IconButtonProps): import("react").JSX.Element;
export interface LinkButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    icon?: IconName;
    danger?: boolean;
}
/** Text-only action, e.g. "Thay đổi ⇄". */
export declare function LinkButton({ icon, danger, children, className, type, ...rest }: LinkButtonProps): import("react").JSX.Element;
export {};
