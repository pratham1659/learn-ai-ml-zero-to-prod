import { Check, Copy, Eye, EyeOff } from 'lucide-react';
import { Fragment, useState } from 'react';
import type { TokenizeResult } from '../../types/tokenizer';
import { encodeWhitespace } from '../../utils/tokenizer/tiktokenEngine';

interface TokenDisplayPaneProps {
  result: TokenizeResult;
  showWhitespace: boolean;
  onToggleWhitespace: () => void;
  hoveredIdx: number | null;
  onHoverIdx: (idx: number | null) => void;
  title?: string;
  compact?: boolean;
}

const TOKEN_PALETTE_COUNT = 6;

export function TokenDisplayPane({
  result,
  showWhitespace,
  onToggleWhitespace,
  hoveredIdx,
  onHoverIdx,
  title = 'Token Breakdown',
  compact = false,
}: TokenDisplayPaneProps) {
  const [copiedIds, setCopiedIds] = useState(false);

  const idsString = result.tokens.join(', ');
  const hoveredSeg = hoveredIdx !== null ? result.segments[hoveredIdx] : null;

  const handleCopyIds = async () => {
    if (!idsString) return;
    try {
      await navigator.clipboard.writeText(`[${idsString}]`);
      setCopiedIds(true);
      window.setTimeout(() => setCopiedIds(false), 1400);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="tokz-output-stack">
      <div className="rag-pane-card">
        <div className="rag-pane-card__head">
          <span className="rag-pane-card__title-group">
            <span>{title}</span>
            <span className="rag-pane-card__hint">
              {hoveredSeg
                ? `ID${hoveredSeg.tokens.length > 1 ? 's' : ''}: ${hoveredSeg.tokens.map((t) => t.id).join(', ')}`
                : 'Hover a token to inspect ID'}
            </span>
          </span>
          <div className="tokz-head-actions">
            <button
              type="button"
              className={`tokz-ws-toggle ${showWhitespace ? 'is-active' : ''}`}
              onClick={onToggleWhitespace}
              aria-pressed={showWhitespace}
              title="Toggle visible spaces, tabs, and newlines"
            >
              {showWhitespace ? <Eye size={12} /> : <EyeOff size={12} />}
              <span>Whitespace</span>
            </button>
            <span className="rag-mono-badge">{result.count} tok</span>
          </div>
        </div>

        <div className={`tokz-segments-box ${compact ? 'is-compact' : ''}`}>
          {result.segments.length === 0 ? (
            <div className="rag-empty-inline">Type or pick a sample to visualize tokens live.</div>
          ) : (
            <div className="tokz-segments-flow" aria-label="Color-coded tokens">
              {result.segments.map((seg, idx) => {
                const isActive = hoveredIdx === idx;
                const isDimmed = hoveredIdx !== null && !isActive;
                const colorSlot = idx % TOKEN_PALETTE_COUNT;
                const display =
                  showWhitespace || isActive ? encodeWhitespace(seg.text) : seg.text;

                return (
                  <span
                    key={`${idx}-${seg.tokens[0]?.idx ?? idx}`}
                    className={`tokz-seg ${seg.isSpecial ? 'is-special' : `c-${colorSlot}`} ${
                      isActive ? 'is-active' : ''
                    } ${isDimmed ? 'is-dimmed' : ''}`}
                    onMouseEnter={() => onHoverIdx(idx)}
                    onMouseLeave={() => onHoverIdx(null)}
                    title={
                      seg.isSpecial
                        ? `Special token · ID ${seg.tokens.map((t) => t.id).join(', ')}`
                        : `Token #${idx + 1} · ID ${seg.tokens.map((t) => t.id).join(', ')}`
                    }
                  >
                    {display}
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* WSQ warm charcoal Raw Token IDs view */}
      <div className="code-wrap tokz-ids-wrap">
        <div className="code-header">
          <span className="copy-file-pill">
            token_ids.json · {result.encoding} · {result.count} integers
          </span>
          <button
            type="button"
            className={`copy-btn ${copiedIds ? 'is-copied' : ''}`}
            disabled={result.count === 0}
            onClick={handleCopyIds}
          >
            {copiedIds ? <Check size={12} /> : <Copy size={12} />}
            {copiedIds ? 'Copied' : 'Copy IDs'}
          </button>
        </div>
        <pre className={`code-pre tokz-ids-pre ${compact ? 'is-compact' : ''}`}>
          <code>
            {result.count === 0 ? (
              <span className="tok-comment">{'[] // waiting for input'}</span>
            ) : (
              <>
                <span className="tok-bracket">[</span>
                {result.segments.map((seg, segIdx) => (
                  <Fragment key={segIdx}>
                    {seg.tokens.map((t, innerIdx) => {
                      const isActive = hoveredIdx === segIdx;
                      const isDimmed = hoveredIdx !== null && !isActive;
                      const isLast =
                        segIdx === result.segments.length - 1 &&
                        innerIdx === seg.tokens.length - 1;
                      return (
                        <Fragment key={t.idx}>
                          <span
                            className={`tokz-id-chip ${seg.isSpecial ? 'is-special' : `c-${segIdx % TOKEN_PALETTE_COUNT}`} ${
                              isActive ? 'is-active' : ''
                            } ${isDimmed ? 'is-dimmed' : ''}`}
                            onMouseEnter={() => onHoverIdx(segIdx)}
                            onMouseLeave={() => onHoverIdx(null)}
                          >
                            {t.id}
                          </span>
                          {!isLast && <span className="tok-punct">, </span>}
                        </Fragment>
                      );
                    })}
                  </Fragment>
                ))}
                <span className="tok-bracket">]</span>
              </>
            )}
          </code>
        </pre>
      </div>
    </div>
  );
}
