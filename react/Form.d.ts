import { type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { type IconName } from './Icon.js';
/** Label + control + hint/error. The control gets the id automatically when it is <Input>/<Select>. */
export declare function Field({ label, hint, error, children, htmlFor }: {
    label: ReactNode;
    hint?: ReactNode;
    error?: ReactNode;
    children: ReactNode;
    htmlFor?: string;
}): import("react").JSX.Element;
export declare function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>): import("react").JSX.Element;
export declare function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>): import("react").JSX.Element;
export declare function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>): import("react").JSX.Element;
export interface SegmentedOption<T extends string> {
    value: T;
    label: ReactNode;
    note?: ReactNode;
}
export declare function Segmented<T extends string>({ options, value, onChange, label }: {
    options: SegmentedOption<T>[];
    value: T;
    onChange: (v: T) => void;
    label: string;
}): import("react").JSX.Element;
/** Expandable panel (native <details>): "Tùy chọn nâng cao". */
export declare function Disclosure({ icon, title, note, children, defaultOpen }: {
    icon?: IconName;
    title: ReactNode;
    note?: ReactNode;
    children: ReactNode;
    defaultOpen?: boolean;
}): import("react").JSX.Element;
export declare function useFieldId(prefix?: string): string;
export interface SliderProps {
    label: ReactNode;
    value: number;
    onChange: (v: number) => void;
    min?: number;
    max?: number;
    step?: number;
    /** How the value is shown next to the label, e.g. v => `${v} cm`. */
    format?: (v: number) => ReactNode;
    /** Words under both ends, e.g. ['Gầy', 'Đầy đặn']. */
    ends?: [ReactNode, ReactNode];
}
/** Range input with a label, the current value and optional end labels. */
export declare function Slider({ label, value, onChange, min, max, step, format, ends }: SliderProps): import("react").JSX.Element;
/** A few colour swatches plus a custom colour. Values are "#rrggbb". */
export declare function ColorPicker({ value, onChange, swatches, label }: {
    value: string;
    onChange: (v: string) => void;
    swatches: string[];
    label: string;
}): import("react").JSX.Element;
