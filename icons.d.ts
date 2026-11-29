export type IconName =
  | 'menu' | 'user' | 'minus' | 'share' | 'bookmark' | 'bookmark-filled' | 'swap' | 'x' | 'check' | 'plus' | 'upload' | 'shirt' | 'chevron' | 'grid' | 'arrow'
  | 'palette' | 'wand' | 'sparkle' | 'zap' | 'shield' | 'gem' | 'home' | 'image' | 'clock' | 'settings'
  | 'download' | 'trash' | 'logout' | 'alert' | 'info' | 'mail' | 'lock' | 'key' | 'external' | 'apps' | 'hanger'
  | 'terminal' | 'play' | 'stop' | 'users' | 'expand' | 'shrink' | 'code' | 'copy';
export declare const ICONS: Record<IconName, string>;
export declare function iconSvg(name: IconName, className?: string): string;
