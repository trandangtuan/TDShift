import type { HTMLAttributes, ReactNode } from 'react';
import { type IconName } from './Icon.js';
export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    tone?: 'default' | 'flat' | 'tint';
    title?: ReactNode;
}
export declare function Card({ tone, title, className, children, ...rest }: CardProps): import("react").JSX.Element;
export declare function SectionHeader({ icon, title, action, as: Tag }: {
    icon?: IconName;
    title: ReactNode;
    action?: ReactNode;
    as?: 'h2' | 'h3';
}): import("react").JSX.Element;
export declare function PageTitle({ title, sub, action }: {
    title: ReactNode;
    sub?: ReactNode;
    action?: ReactNode;
}): import("react").JSX.Element;
export declare function EmptyState({ icon, title, children, action }: {
    icon: IconName;
    title: ReactNode;
    children?: ReactNode;
    action?: ReactNode;
}): import("react").JSX.Element;
export declare function KeyValue({ label, children }: {
    label: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Features({ items }: {
    items: {
        icon: IconName;
        title: string;
        note: string;
    }[];
}): import("react").JSX.Element;
