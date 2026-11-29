import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { Icon, type IconName } from './Icon';
import { cx } from './cx';

/** Label + control + hint/error. The control gets the id automatically when it is <Input>/<Select>. */
export function Field({ label, hint, error, children, htmlFor }: { label: ReactNode; hint?: ReactNode; error?: ReactNode; children: ReactNode; htmlFor?: string }) {
  return (
    <div className={cx('td-field', error ? 'td-field--error' : false)}>
      <label className="td-label" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {error ? <span className="td-field__error">{error}</span> : hint && <span className="td-hint">{hint}</span>}
    </div>
  );
}

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...rest} className={cx('td-input', className)} />;
}

export function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...rest} className={cx('td-textarea', className)} />;
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...rest} className={cx('td-select', className)}>
      {children}
    </select>
  );
}

export interface SegmentedOption<T extends string> {
  value: T;
  label: ReactNode;
  note?: ReactNode;
}

export function Segmented<T extends string>({ options, value, onChange, label }: { options: SegmentedOption<T>[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div className="td-segmented" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
          {o.note && <small>{o.note}</small>}
        </button>
      ))}
    </div>
  );
}

/** Expandable panel (native <details>): "Tùy chọn nâng cao". */
export function Disclosure({ icon, title, note, children, defaultOpen }: { icon?: IconName; title: ReactNode; note?: ReactNode; children: ReactNode; defaultOpen?: boolean }) {
  return (
    <details className="td-disclosure" open={defaultOpen}>
      <summary>
        {icon && <Icon name={icon} />}
        <span>{title}</span>
        {note && <span className="td-muted">{note}</span>}
        <Icon name="chevron" className="td-disclosure__chev" />
      </summary>
      {children}
    </details>
  );
}

export function useFieldId(prefix = 'f') {
  return `${prefix}-${useId().replace(/:/g, '')}`;
}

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
export function Slider({ label, value, onChange, min = 0, max = 1, step = 0.01, format, ends }: SliderProps) {
  const id = useFieldId('sl');
  return (
    <div className="td-slider">
      <div className="td-slider__top">
        <label className="td-label" htmlFor={id}>{label}</label>
        <output htmlFor={id}>{format ? format(value) : value}</output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      {ends && <div className="td-slider__ends" aria-hidden="true"><span>{ends[0]}</span><span>{ends[1]}</span></div>}
    </div>
  );
}

/** A few colour swatches plus a custom colour. Values are "#rrggbb". */
export function ColorPicker({ value, onChange, swatches, label }: { value: string; onChange: (v: string) => void; swatches: string[]; label: string }) {
  return (
    <div className="td-colors" role="group" aria-label={label}>
      {swatches.map((c) => (
        <button key={c} type="button" className="td-color" style={{ background: c }} aria-pressed={c.toLowerCase() === value.toLowerCase()} aria-label={c} onClick={() => onChange(c)} />
      ))}
      <label className="td-color-custom" title="Màu khác" style={swatches.some((c) => c.toLowerCase() === value.toLowerCase()) ? undefined : { background: value, borderStyle: 'solid' }}>
        <Icon name="plus" size="sm" />
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} aria-label={`${label}: màu khác`} />
      </label>
    </div>
  );
}
