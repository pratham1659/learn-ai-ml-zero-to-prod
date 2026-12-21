import { Check, ChevronDown } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

export interface TokenizerSelectOption {
  value: string;
  label: string;
  group?: string;
  meta?: string;
  sub?: string;
}

interface TokenizerSelectProps {
  value: string;
  options: TokenizerSelectOption[];
  onChange: (value: string) => void;
  ariaLabel: string;
  variant?: 'default' | 'compact';
  align?: 'left' | 'right';
}

export function TokenizerSelect({
  value,
  options,
  onChange,
  ariaLabel,
  variant = 'default',
  align = 'right',
}: TokenizerSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selected = useMemo(
    () => options.find((o) => o.value === value) ?? options[0],
    [options, value]
  );

  const grouped = useMemo(() => {
    const map = new Map<string, TokenizerSelectOption[]>();
    for (const opt of options) {
      const key = opt.group ?? '';
      const arr = map.get(key) ?? [];
      arr.push(opt);
      map.set(key, arr);
    }
    return Array.from(map.entries());
  }, [options]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={`tokz-dd ${variant === 'compact' ? 'is-compact' : ''} ${open ? 'is-open' : ''}`}
    >
      <button
        type="button"
        className="tokz-dd__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="tokz-dd__value">
          <span className="tokz-dd__label">{selected?.label}</span>
          {variant === 'default' && selected?.meta && (
            <span className="tokz-dd__meta">{selected.meta}</span>
          )}
        </span>
        <ChevronDown size={variant === 'compact' ? 12 : 14} className="tokz-dd__chev" aria-hidden="true" />
      </button>

      {open && (
        <div
          className={`tokz-dd__menu ${align === 'left' ? 'is-left' : 'is-right'}`}
          role="listbox"
          aria-label={ariaLabel}
        >
          {grouped.map(([group, items]) => (
            <div key={group || 'default'} className="tokz-dd__group">
              {group && <div className="tokz-dd__group-label">{group}</div>}
              {items.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`tokz-dd__item ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                  >
                    <span className="tokz-dd__item-main">
                      <span className="tokz-dd__item-label">{opt.label}</span>
                      {opt.sub && <span className="tokz-dd__item-sub">{opt.sub}</span>}
                    </span>
                    <span className="tokz-dd__item-right">
                      {opt.meta && <span className="tokz-dd__item-meta">{opt.meta}</span>}
                      {isSelected && <Check size={12} className="tokz-dd__check" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
