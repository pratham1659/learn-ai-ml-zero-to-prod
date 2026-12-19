import { Braces } from 'lucide-react';

interface StateInspectorProps {
  state: Record<string, unknown>;
  changedKeys?: string[];
}

function renderValue(val: unknown) {
  if (typeof val === 'string') return <span className="tok-string">"{val}"</span>;
  if (typeof val === 'number') return <span className="tok-number">{val}</span>;
  if (typeof val === 'boolean') return <span className="tok-keyword-ctrl">{String(val)}</span>;
  if (val === null) return <span className="tok-keyword-def">null</span>;
  if (Array.isArray(val)) {
    if (val.length === 0) return <span className="tok-bracket">[]</span>;
    return (
      <span className="tok-variable">
        [{val.map((v) => (typeof v === 'string' ? `"${v}"` : JSON.stringify(v))).join(', ')}]
      </span>
    );
  }
  return <span className="tok-variable">{JSON.stringify(val)}</span>;
}

export function StateInspector({ state, changedKeys = [] }: StateInspectorProps) {
  const changed = new Set(changedKeys);
  const entries = Object.entries(state);

  return (
    <div className="wsq-side-card state-card" aria-live="polite">
      <div className="state-card__head">
        <span className="state-card__title">
          <Braces size={14} color="var(--accent)" aria-hidden="true" />
          Live State
        </span>
        <div className="state-card__badges">
          {changedKeys.length > 0 && (
            <span className="state-card__updated">{changedKeys.length} updated</span>
          )}
          <span className="state-card__lang">json</span>
        </div>
      </div>

      <div className="state-card__body">
        {entries.length === 0 ? (
          <div className="state-card__empty">
            <span className="tok-comment">{'// empty state {}'}</span>
          </div>
        ) : (
          entries.map(([key, val]) => {
            const isChanged = changed.has(key);
            return (
              <div key={key} className={`state-row ${isChanged ? 'is-changed' : ''}`}>
                <span className="state-key">
                  {key}
                  <span className="tok-punct">:</span>
                </span>
                <span className="state-val">{renderValue(val)}</span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
