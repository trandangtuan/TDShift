import type { CSSProperties, ReactNode } from 'react';
export declare function Spinner({ className }: {
    className?: string;
}): import("react").JSX.Element;
export declare function Skeleton({ className, style }: {
    className?: string;
    style?: CSSProperties;
}): import("react").JSX.Element;
type AlertKind = 'info' | 'success' | 'error' | 'warning';
export declare function Alert({ kind, children }: {
    kind?: AlertKind;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Badge({ tone, children }: {
    tone?: 'success' | 'danger' | 'neutral';
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Avatar({ name, size }: {
    name: string;
    size?: 'sm' | 'lg';
}): import("react").JSX.Element;
export interface Step {
    label: string;
    state: 'todo' | 'current' | 'done';
}
export declare function Steps({ steps, label }: {
    steps: Step[];
    label?: string;
}): import("react").JSX.Element;
export {};
