import { type ReactNode } from 'react';
/** 199000 -> "199.000 ₫" */
export declare const formatPrice: (n: number) => string;
export declare function Price({ value }: {
    value: number;
}): import("react").JSX.Element;
export interface ProductCardProps {
    image: string;
    name: string;
    price: number;
    meta?: ReactNode;
    badge?: ReactNode;
    corner?: ReactNode;
    selected?: boolean;
    onClick?: () => void;
}
/** Product tile: image, name, price, extra line (shop / sizes). Clickable when onClick is given. */
export declare function ProductCard({ image, name, price, meta, badge, corner, selected, onClick }: ProductCardProps): import("react").JSX.Element;
export declare function ProductGrid({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export interface TabItem<T extends string> {
    value: T;
    label: ReactNode;
    count?: number;
}
/** Scrollable row of pill tabs, e.g. product groups. */
export declare function Tabs<T extends string>({ items, value, onChange, label }: {
    items: TabItem<T>[];
    value: T;
    onChange: (v: T) => void;
    label: string;
}): import("react").JSX.Element;
/** Pick one value from a few options shown as chips (e.g. a size). */
export declare function ChoiceChips({ options, value, onChange, label }: {
    options: string[];
    value: string | null;
    onChange: (v: string) => void;
    label: string;
}): import("react").JSX.Element;
/** Type a value and press Enter (or comma) to add it; × removes it. */
export declare function ChipsInput({ value, onChange, placeholder, id, max }: {
    value: string[];
    onChange: (v: string[]) => void;
    placeholder?: string;
    id?: string;
    max?: number;
}): import("react").JSX.Element;
/** Choose an image (click or drop) and show it; "Đổi ảnh" picks another. */
export declare function ImageInput({ src, onFile, title, hint }: {
    src?: string | null;
    onFile: (f: File) => void;
    title?: string;
    hint?: string;
}): import("react").JSX.Element;
