import type { CSSProperties, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { cx } from './cx';

export function Spinner({ className }: { className?: string }) {
  return <span className={cx('td-spinner', className)} role="presentation" />;
}

export function Skeleton({ className, style }: { className?: string; style?: CSSProperties }) {
  return <div className={cx('td-skeleton', className)} style={style} aria-hidden="true" />;
}

type AlertKind = 'info' | 'success' | 'error' | 'warning';
const ALERT_ICON: Record<AlertKind, IconName> = { info: 'info', success: 'check', error: 'alert', warning: 'alert' };

export function Alert({ kind = 'info', children }: { kind?: AlertKind; children: ReactNode }) {
  return (
    <div className={`td-alert td-alert--${kind}`} role={kind === 'error' ? 'alert' : 'status'}>
      <Icon name={ALERT_ICON[kind]} />
      <span>{children}</span>
    </div>
  );
}

export function Badge({ tone, children }: { tone?: 'success' | 'danger' | 'neutral'; children: ReactNode }) {
  return <span className={cx('td-badge', tone && `td-badge--${tone}`)}>{children}</span>;
}

export function Avatar({ name, size }: { name: string; size?: 'sm' | 'lg' }) {
  return (
    <span className={cx('td-avatar', size && `td-avatar--${size}`)} aria-hidden="true">
      {(name.trim()[0] ?? '?').toUpperCase()}
    </span>
  );
}

export interface Step {
  label: string;
  state: 'todo' | 'current' | 'done';
}

export function Steps({ steps, label = 'Các bước' }: { steps: Step[]; label?: string }) {
  return (
    <ol className="td-steps" aria-label={label}>
      {steps.map((s, i) => (
        <li key={s.label} data-state={s.state} aria-current={s.state === 'current' ? 'step' : undefined}>
          <span className="td-steps__dot">{s.state === 'done' ? <Icon name="check" size="sm" /> : i + 1}</span>
          {s.label}
        </li>
      ))}
    </ol>
  );
}
