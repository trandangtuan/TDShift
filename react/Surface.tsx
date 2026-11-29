import type { HTMLAttributes, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { cx } from './cx';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  tone?: 'default' | 'flat' | 'tint';
  title?: ReactNode;
}

export function Card({ tone = 'default', title, className, children, ...rest }: CardProps) {
  return (
    <section {...rest} className={cx('td-card', tone !== 'default' && `td-card--${tone}`, className)}>
      {title && <h3 className="td-card__title">{title}</h3>}
      {children}
    </section>
  );
}

export function SectionHeader({ icon, title, action, as: Tag = 'h2' }: { icon?: IconName; title: ReactNode; action?: ReactNode; as?: 'h2' | 'h3' }) {
  return (
    <div className="td-section-head">
      <Tag className="td-section-head__title">
        {icon && <Icon name={icon} fill={icon === 'shirt' || icon === 'palette'} />}
        {title}
      </Tag>
      {action}
    </div>
  );
}

export function PageTitle({ title, sub, action }: { title: ReactNode; sub?: ReactNode; action?: ReactNode }) {
  return (
    <header>
      <div className="td-row td-row--between">
        <h1 className="td-page-title">{title}</h1>
        {action}
      </div>
      {sub && <p className="td-page-sub">{sub}</p>}
    </header>
  );
}

export function EmptyState({ icon, title, children, action }: { icon: IconName; title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className="td-empty">
      <span className="td-empty__icon">
        <Icon name={icon} size="lg" />
      </span>
      <p className="td-empty__title">{title}</p>
      {children && <p>{children}</p>}
      {action}
    </div>
  );
}

export function KeyValue({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <p className="td-kv">
      <span>{label}</span>
      <b>{children}</b>
    </p>
  );
}

export function Features({ items }: { items: { icon: IconName; title: string; note: string }[] }) {
  return (
    <section className="td-features" aria-label="Điểm nổi bật">
      {items.map((f) => (
        <div key={f.title}>
          <Icon name={f.icon} />
          {f.title}
          <small>{f.note}</small>
        </div>
      ))}
    </section>
  );
}
