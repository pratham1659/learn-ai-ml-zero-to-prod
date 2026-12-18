interface StateInspectorProps {
  state: Record<string, unknown>;
  changedKeys?: string[];
}

function formatValue(val: unknown): string {
  if (typeof val === 'string') return `"${val}"`;
  if (Array.isArray(val)) {
    if (val.length === 0) return '[]';
    return `[${val.map((v) => (typeof v === 'string' ? `"${v}"` : JSON.stringify(v))).join(', ')}]`;
  }
  if (typeof val === 'object' && val !== null) return JSON.stringify(val);
  return String(val);
}

export function StateInspector({ state, changedKeys = [] }: StateInspectorProps) {
  const changed = new Set(changedKeys);
  const entries = Object.entries(state);

  return (
    <div className="state-inspector" aria-live="polite">
      <div className="state-inspector__title">
        <span>Live State Snapshot</span>
        {changedKeys.length > 0 && (
          <span style={{ color: 'var(--ok-ink)', fontWeight: 700 }}>
            {changedKeys.length} updated
          </span>
        )}
      </div>
      {entries.length === 0 ? (
        <div style={{ color: 'var(--muted)' }}>{'{}'}</div>
      ) : (
        entries.map(([key, val]) => {
          const isChanged = changed.has(key);
          return (
            <div key={key} className={`state-row ${isChanged ? 'is-changed' : ''}`}>
              <span className="state-key">{key}:</span>
              <span className="state-val">{formatValue(val)}</span>
            </div>
          );
        })
      )}
    </div>
  );
}
