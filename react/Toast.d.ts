import { type ReactNode } from 'react';
/** Wrap the app once; then const toast = useToast(); toast('Đã lưu'). */
export declare function ToastProvider({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare const useToast: () => (text: string) => void;
