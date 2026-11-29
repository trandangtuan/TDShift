import { type IconName } from '../icons.js';
export type { IconName };
export interface IconProps {
    name: IconName;
    size?: 'sm' | 'lg' | 'xl';
    fill?: boolean;
    className?: string;
    /** Text for screen readers; without it the icon is decorative. */
    label?: string;
}
export declare function Icon({ name, size, fill, className, label }: IconProps): import("react").JSX.Element;
export interface LogoProps {
    product: string;
    tagline?: string;
    href?: string;
}
export declare function Logo({ product, tagline, href }: LogoProps): import("react").JSX.Element;
