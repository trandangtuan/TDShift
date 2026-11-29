import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Icon } from './Icon';
import { Dropzone } from './Tile';
import { Button } from './Button';
import { cx } from './cx';

const vnd = new Intl.NumberFormat('vi-VN');
/** 199000 -> "199.000 ₫" */
export const formatPrice = (n: number) => `${vnd.format(n)} ₫`;

export function Price({ value }: { value: number }) {
  return <span className="td-price">{formatPrice(value)}</span>;
}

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
export function ProductCard({ image, name, price, meta, badge, corner, selected, onClick }: ProductCardProps) {
  const body = (
    <>
      <span className="td-product__media">
        <img src={image} alt="" loading="lazy" />
        {badge && <span className="td-product__badge">{badge}</span>}
        {corner && <span className="td-product__corner">{corner}</span>}
      </span>
      <span className="td-product__body">
        <span className="td-product__name">{name}</span>
        <Price value={price} />
        {meta && <span className="td-product__meta">{meta}</span>}
      </span>
    </>
  );
  return onClick ? (
    <button type="button" className="td-product" onClick={onClick} aria-pressed={selected === undefined ? undefined : selected} aria-label={`${name}, ${formatPrice(price)}`}>
      {body}
    </button>
  ) : (
    <div className="td-product">{body}</div>
  );
}

export function ProductGrid({ children }: { children: ReactNode }) {
  return <div className="td-product-grid">{children}</div>;
}

export interface TabItem<T extends string> {
  value: T;
  label: ReactNode;
  count?: number;
}

/** Scrollable row of pill tabs, e.g. product groups. */
export function Tabs<T extends string>({ items, value, onChange, label }: { items: TabItem<T>[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div className="td-tabs" role="tablist" aria-label={label}>
      {items.map((t) => (
        <button key={t.value} type="button" role="tab" aria-selected={t.value === value} onClick={() => onChange(t.value)}>
          {t.label}
          {t.count !== undefined && <small>{t.count}</small>}
        </button>
      ))}
    </div>
  );
}

/** Pick one value from a few options shown as chips (e.g. a size). */
export function ChoiceChips({ options, value, onChange, label }: { options: string[]; value: string | null; onChange: (v: string) => void; label: string }) {
  return (
    <div className="td-chips" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" className="td-chip" aria-pressed={o === value} onClick={() => onChange(o)}>
          {o}
        </button>
      ))}
    </div>
  );
}

/** Type a value and press Enter (or comma) to add it; × removes it. */
export function ChipsInput({ value, onChange, placeholder, id, max = 20 }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string; id?: string; max?: number }) {
  const [text, setText] = useState('');
  const add = (raw: string) => {
    const parts = raw.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length) onChange([...new Set([...value, ...parts])].slice(0, max));
    setText('');
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      add(text);
    } else if (e.key === 'Backspace' && !text && value.length) onChange(value.slice(0, -1));
  };
  return (
    <div className="td-chips-input">
      {value.map((v) => (
        <span key={v} className="td-chip">
          {v}
          <button type="button" className="td-chip__x" aria-label={`Xoá ${v}`} onClick={() => onChange(value.filter((x) => x !== v))}>
            <Icon name="x" />
          </button>
        </span>
      ))}
      <input id={id} value={text} placeholder={value.length ? '' : placeholder} onChange={(e) => setText(e.target.value)} onKeyDown={onKey} onBlur={() => text && add(text)} />
    </div>
  );
}

/** Choose an image (click or drop) and show it; "Đổi ảnh" picks another. */
export function ImageInput({ src, onFile, title = 'Tải ảnh lên', hint }: { src?: string | null; onFile: (f: File) => void; title?: string; hint?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const pick = () => input.current?.click();
  return (
    <div className={cx('td-image-input')}>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => {
        const f = e.target.files?.[0];
        if (f) onFile(f);
        e.target.value = '';
      }} />
      {src ? (
        <>
          <img src={src} alt="" />
          <Button size="sm" variant="outline" icon="swap" className="td-image-input__change" onClick={pick}>Đổi ảnh</Button>
        </>
      ) : (
        <Dropzone title={title} hint={hint} icon="image" onClick={pick} onFiles={(f) => f[0] && onFile(f[0])} />
      )}
    </div>
  );
}
