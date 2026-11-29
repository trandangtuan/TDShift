import { type ReactNode } from 'react';
import { type IconName } from './Icon.js';
export interface SheetProps {
    open: boolean;
    onClose: () => void;
    title: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
}
/** Bottom sheet on phones, centred dialog on larger screens. */
export declare function Sheet({ open, onClose, title, children, footer }: SheetProps): import("react").ReactPortal | null;
export declare function ImageViewer({ src, alt, onClose, actions }: {
    src: string | null;
    alt: string;
    onClose: () => void;
    actions?: ReactNode;
}): import("react").ReactPortal | null;
export interface MenuItem {
    label: string;
    icon: IconName;
    href?: string;
    external?: boolean;
    /** POST a form to this URL (e.g. logout). */
    postTo?: string;
    danger?: boolean;
}
/** Avatar button with a dropdown: who is logged in + account links. */
export declare function AccountMenu({ name, email, items }: {
    name?: string | null;
    email: string;
    items: MenuItem[];
}): import("react").JSX.Element;
