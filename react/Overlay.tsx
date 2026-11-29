import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { IconButton } from './Button';
import { Icon, type IconName } from './Icon';
import { Avatar } from './Feedback';

/** Closes on Escape, locks page scroll and returns focus when the overlay closes. */
function useModal(open: boolean, onClose: () => void) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      before?.focus?.();
    };
  }, [open, onClose]);
  return panel;
}

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

/** Bottom sheet on phones, centred dialog on larger screens. */
export function Sheet({ open, onClose, title, children, footer }: SheetProps) {
  const panel = useModal(open, onClose);
  if (!open) return null;
  return createPortal(
    <div className="td-sheet-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="td-sheet" role="dialog" aria-modal="true" aria-label={typeof title === 'string' ? title : undefined} tabIndex={-1} ref={panel}>
        <div className="td-sheet__head">
          <h2 className="td-sheet__title">{title}</h2>
          <IconButton icon="x" label="Đóng" onClick={onClose} />
        </div>
        <div className="td-sheet__body">{children}</div>
        {footer && <div className="td-sheet__foot">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}

export function ImageViewer({ src, alt, onClose, actions }: { src: string | null; alt: string; onClose: () => void; actions?: ReactNode }) {
  const panel = useModal(Boolean(src), onClose);
  if (!src) return null;
  return createPortal(
    <div className="td-viewer" role="dialog" aria-modal="true" aria-label={alt} tabIndex={-1} ref={panel} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <IconButton icon="x" label="Đóng" onClick={onClose} className="td-viewer__close" />
      <img src={src} alt={alt} />
      {actions}
    </div>,
    document.body,
  );
}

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
export function AccountMenu({ name, email, items }: { name?: string | null; email: string; items: MenuItem[] }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <div className="td-menu" ref={root}>
      <button type="button" className="td-icon-btn" aria-haspopup="menu" aria-expanded={open} aria-label={`Tài khoản: ${email}`} onClick={() => setOpen((v) => !v)}>
        <Avatar name={name || email} />
      </button>
      {open && (
        <div className="td-menu__panel" role="menu">
          <div className="td-menu__head">
            {name && <b>{name}</b>}
            <span>{email}</span>
          </div>
          {items.map((it) =>
            it.postTo ? (
              <form key={it.label} method="post" action={it.postTo}>
                <button type="submit" role="menuitem" className={`td-menu__item${it.danger ? ' td-menu__item--danger' : ''}`}>
                  <Icon name={it.icon} />
                  {it.label}
                </button>
              </form>
            ) : (
              <a key={it.label} role="menuitem" className="td-menu__item" href={it.href} {...(it.external ? { target: '_blank', rel: 'noopener' } : {})} onClick={() => setOpen(false)}>
                <Icon name={it.icon} />
                {it.label}
                {it.external && <Icon name="external" size="sm" className="td-muted" />}
              </a>
            ),
          )}
        </div>
      )}
    </div>
  );
}
