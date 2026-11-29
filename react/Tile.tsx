import { useState, type DragEvent, type ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { cx } from './cx';

/** Image that can be selected (aria-pressed), with an optional corner action. */
export function SelectableTile({ src, alt, selected, onToggle, action, className }: { src: string; alt: string; selected: boolean; onToggle: () => void; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('td-tile', className)} role="button" tabIndex={0} aria-pressed={selected} aria-label={alt}
      onClick={(e) => !(e.target as HTMLElement).closest('.td-tile__action') && onToggle()}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggle();
        }
      }}>
      <img src={src} alt="" loading="lazy" />
      <span className="td-tile__check">
        <Icon name="check" />
      </span>
      {action && <span className="td-tile__action">{action}</span>}
    </div>
  );
}

/** Highlights while files are dragged over it and passes dropped files on. */
export function useFileDrop(onFiles: (files: File[]) => void) {
  const [over, setOver] = useState(false);
  return {
    over,
    props: {
      onDragOver: (e: DragEvent) => {
        e.preventDefault();
        setOver(true);
      },
      onDragLeave: () => setOver(false),
      onDrop: (e: DragEvent) => {
        e.preventDefault();
        setOver(false);
        onFiles([...e.dataTransfer.files]);
      },
    },
  };
}

export function AddTile({ label, onClick, onFiles, icon = 'plus', className }: { label: string; onClick: () => void; onFiles?: (f: File[]) => void; icon?: IconName; className?: string }) {
  const drop = useFileDrop(onFiles ?? (() => {}));
  return (
    <button type="button" className={cx('td-tile', 'td-tile--add', drop.over && 'is-dragover', className)} onClick={onClick} {...(onFiles ? drop.props : {})}>
      <Icon name={icon} />
      <span>{label}</span>
    </button>
  );
}

export function Dropzone({ title, hint, icon = 'upload', onClick, onFiles }: { title: string; hint?: string; icon?: IconName; onClick: () => void; onFiles: (f: File[]) => void }) {
  const drop = useFileDrop(onFiles);
  return (
    <button type="button" className={cx('td-dropzone', drop.over && 'is-dragover')} onClick={onClick} {...drop.props}>
      <Icon name={icon} size="xl" />
      <b>{title}</b>
      {hint && <small>{hint}</small>}
    </button>
  );
}
