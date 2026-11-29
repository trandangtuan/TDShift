import { type DragEvent, type ReactNode } from 'react';
import { type IconName } from './Icon.js';
/** Image that can be selected (aria-pressed), with an optional corner action. */
export declare function SelectableTile({ src, alt, selected, onToggle, action, className }: {
    src: string;
    alt: string;
    selected: boolean;
    onToggle: () => void;
    action?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
/** Highlights while files are dragged over it and passes dropped files on. */
export declare function useFileDrop(onFiles: (files: File[]) => void): {
    over: boolean;
    props: {
        onDragOver: (e: DragEvent) => void;
        onDragLeave: () => void;
        onDrop: (e: DragEvent) => void;
    };
};
export declare function AddTile({ label, onClick, onFiles, icon, className }: {
    label: string;
    onClick: () => void;
    onFiles?: (f: File[]) => void;
    icon?: IconName;
    className?: string;
}): import("react").JSX.Element;
export declare function Dropzone({ title, hint, icon, onClick, onFiles }: {
    title: string;
    hint?: string;
    icon?: IconName;
    onClick: () => void;
    onFiles: (f: File[]) => void;
}): import("react").JSX.Element;
