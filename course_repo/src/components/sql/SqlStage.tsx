import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Database,
  FileCode2,
  Focus,
  Globe,
  Lock,
  Maximize2,
  Minus,
  PanelLeftOpen,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Table2,
  Unlock,
} from 'lucide-react';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { SqlCellValue, SqlStageData, SqlStageStep } from '../../types/sql';
import { tokenizeSql } from '../../utils/highlightSql';

interface SqlStageProps {
  moduleOrder: number;
  moduleTitle: string;
  lessonTitle: string;
  sqlLab: SqlStageData;
  step: SqlStageStep;
  stepIndex: number;
  totalSteps: number;
  isPlaying: boolean;
  hasPrevLesson: boolean;
  hasNextLesson: boolean;
  nextLessonTitle?: string;
  onPrevStep: () => void;
  onNextStep: () => void;
  onJumpStep: (idx: number) => void;
  onTogglePlay: () => void;
  onResetSteps: () => void;
  onPrevLesson: () => void;
  onNextLesson: () => void;
  onToggleSidebar?: () => void;
}

const EXEC_LINE_RULES: { label: string; re: RegExp }[] = [
  { label: 'BEGIN', re: /^BEGIN\b/ },
  { label: 'EXPLAIN', re: /^EXPLAIN\b/ },
  { label: 'WITH', re: /^WITH\b/ },
  { label: 'CREATE', re: /^CREATE\s+(?:TABLE|INDEX)\b/ },
  { label: 'INSERT', re: /^INSERT\s+INTO\b/ },
  { label: 'VALUES', re: /^VALUES\b/ },
  { label: 'UPDATE', re: /^UPDATE\b/ },
  { label: 'DELETE', re: /^DELETE\s+FROM\b/ },
  { label: 'LOCK', re: /^FOR\s+UPDATE\b/ },
  { label: 'ON CONFLICT', re: /^ON\s+CONFLICT\b/ },
  { label: 'SET', re: /^(?:DO\s+UPDATE\s+)?SET\b/ },
  { label: 'SELECT', re: /^SELECT\b/ },
  { label: 'FROM', re: /^FROM\b/ },
  { label: 'JOIN', re: /^(?:INNER|LEFT|RIGHT|FULL|CROSS)?\s*JOIN\b/ },
  { label: 'WHERE', re: /^WHERE\b/ },
  { label: 'GROUP BY', re: /^GROUP\s+BY\b/ },
  { label: 'HAVING', re: /^HAVING\b/ },
  { label: 'ORDER BY', re: /^ORDER\s+BY\b/ },
  { label: 'LIMIT', re: /^LIMIT\b/ },
  { label: 'RETURNING', re: /^RETURNING\b/ },
  { label: 'COMMIT', re: /^COMMIT\b/ },
  { label: 'ROLLBACK', re: /^ROLLBACK\b/ },
];

const EXEC_PRIORITY = [
  'BEGIN',
  'EXPLAIN',
  'WITH',
  'CREATE',
  'INSERT',
  'VALUES',
  'UPDATE',
  'DELETE',
  'FROM',
  'JOIN',
  'WHERE',
  'LOCK',
  'GROUP BY',
  'HAVING',
  'ON CONFLICT',
  'SET',
  'SELECT',
  'ORDER BY',
  'LIMIT',
  'RETURNING',
  'COMMIT',
  'ROLLBACK',
];

function analyzeSqlExecution(lines: string[]) {
  const lineStage: (string | null)[] = [];
  const present = new Set<string>();
  let current: string | null = null;
  let parenDepth = 0;

  for (const raw of lines) {
    const cleaned = raw
      .replace(/--.*$/, '')
      .replace(/'(?:''|[^'])*'/g, "''")
      .trim()
      .toUpperCase();

    if (!cleaned) {
      lineStage.push(null);
      if (parenDepth === 0) current = null;
      continue;
    }

    if (parenDepth === 0) {
      const matched = EXEC_LINE_RULES.find((rule) => rule.re.test(cleaned));
      if (matched) {
        current = matched.label;
        present.add(matched.label);
      }
    }

    lineStage.push(current);

    for (const ch of cleaned) {
      if (ch === '(') parenDepth += 1;
      else if (ch === ')' && parenDepth > 0) parenDepth -= 1;
    }
    if (cleaned.endsWith(';') && parenDepth === 0) {
      current = null;
    }
  }

  const order = EXEC_PRIORITY.filter((stage) => present.has(stage));
  return {
    lineStage,
    order: order.length > 0 ? order : ['RUN'],
  };
}

interface LinkLine {
  key: string;
  d: string;
  tone: 'a' | 'b' | 'c';
}

function summarizeSqlPill(sql: string): string {
  const raw = sql
    .split('\n')
    .filter((l) => !l.trim().startsWith('--'))
    .map((l) => l.trim())
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .replace(/;$/, '');
  return raw || 'RUN SQL';
}

function renderVal(val: SqlCellValue) {
  if (val === null) return <span className="sql-null">NULL</span>;
  if (typeof val === 'boolean') return <span className="sql-bool">{val ? 'true' : 'false'}</span>;
  return String(val);
}

export function SqlStage({
  moduleOrder,
  moduleTitle,
  lessonTitle,
  sqlLab,
  step,
  stepIndex,
  totalSteps,
  isPlaying,
  hasPrevLesson,
  hasNextLesson,
  nextLessonTitle,
  onPrevStep,
  onNextStep,
  onJumpStep,
  onTogglePlay,
  onResetSteps,
  onPrevLesson,
  onNextLesson,
  onToggleSidebar,
}: SqlStageProps) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [locked, setLocked] = useState(true);
  const [copiedSql, setCopiedSql] = useState(false);
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const sceneClipRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<{ x: number; y: number; px: number; py: number; active: boolean; moved: boolean }>({
    x: 0,
    y: 0,
    px: 0,
    py: 0,
    active: false,
    moved: false,
  });

  // Smooth wheel / trackpad pinch zoom (disabled when locked so page scrolls normally)
  useEffect(() => {
    const el = canvasRef.current;
    if (!el || locked) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.ctrlKey || Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
        const delta = e.ctrlKey ? -e.deltaY * 0.01 : -e.deltaY * 0.0025;
        setZoom((z) => Math.min(2.2, Math.max(0.5, Number((z + delta).toFixed(3)))));
      } else {
        setPan((p) => ({ x: p.x - e.deltaX, y: p.y - e.deltaY }));
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [locked]);

  // Build normalized token matcher so clicking a row in ANY view spotlights it everywhere
  const toggleSpotlight = (label: string) => {
    const norm = label.trim().toLowerCase();
    if (!norm) return;
    setSelectedKey((prev) => (prev === norm ? null : norm));
  };

  const rowMatchesKey = (cells: SqlCellValue[]) => {
    if (!selectedKey) return false;
    return cells.some((c) => c !== null && String(c).trim().toLowerCase() === selectedKey);
  };

  const appItemMatchesKey = (title: string, meta: string) => {
    if (!selectedKey) return false;
    const t = title.trim().toLowerCase();
    const m = meta.trim().toLowerCase();
    return t === selectedKey || t.includes(selectedKey) || m.includes(selectedKey);
  };

  const pickRowKey = (cells: SqlCellValue[]) => {
    // Prefer first non-empty string cell (e.g. "Search", "Login", "Pay"), else first cell
    const strCell = cells.find((c) => typeof c === 'string' && c.trim().length > 0);
    return String(strCell ?? cells[0] ?? '').trim();
  };

  useEffect(() => {
    setSelectedKey(null);
  }, [sqlLab.filename, stepIndex]);

  useEffect(() => {
    if (!selectedKey) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedKey(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedKey]);

  const sqlLines = useMemo(() => sqlLab.sql.split('\n'), [sqlLab.sql]);
  const activeLineSet = useMemo(() => new Set(step.activeLines), [step.activeLines]);
  const hasActiveLines = step.activeLines.length > 0;
  const isIdleNoQuery = stepIndex === 0 && !hasActiveLines && step.result.rows.length === 0;
  const displayedSqlLines = useMemo(
    () =>
      isIdleNoQuery
        ? ['-- the page is open,', "-- but it hasn't asked for anything yet"]
        : sqlLines,
    [isIdleNoQuery, sqlLines]
  );
  const sqlPreRef = useRef<HTMLPreElement>(null);

  const execInfo = useMemo(() => analyzeSqlExecution(sqlLines), [sqlLines]);
  const execOrder = execInfo.order;

  const activeExecStages = useMemo(() => {
    const active = new Set<string>();
    for (const ln of step.activeLines) {
      const stage = execInfo.lineStage[ln - 1];
      if (stage) active.add(stage);
    }
    return active;
  }, [step.activeLines, execInfo.lineStage]);

  const activeExecLabel = useMemo(() => {
    const ordered = execOrder.filter((stage) => activeExecStages.has(stage));
    if (ordered.length === 0) return null;
    if (ordered.length === 1) return ordered[0];
    return `${ordered[0]} +${ordered.length - 1}`;
  }, [execOrder, activeExecStages]);

  const firstActiveExecIdx = useMemo(
    () => execOrder.findIndex((stage) => activeExecStages.has(stage)),
    [execOrder, activeExecStages]
  );

  // Scroll only the internal SQL code box so the active line stays visible
  // without scrolling the whole page down (especially on mobile).
  useEffect(() => {
    const pre = sqlPreRef.current;
    if (!pre || !hasActiveLines) return;
    const activeEl = pre.querySelector('.sql-line.is-active') as HTMLElement | null;
    if (!activeEl) return;
    const top = activeEl.offsetTop;
    const bottom = top + activeEl.offsetHeight;
    if (top < pre.scrollTop) {
      pre.scrollTo({ top: Math.max(0, top - 8), behavior: 'smooth' });
    } else if (bottom > pre.scrollTop + pre.clientHeight) {
      pre.scrollTo({ top: bottom - pre.clientHeight + 8, behavior: 'smooth' });
    }
  }, [stepIndex, sqlLab.filename, hasActiveLines]);

  const copySql = async () => {
    try {
      await navigator.clipboard.writeText(sqlLab.sql);
      setCopiedSql(true);
      setTimeout(() => setCopiedSql(false), 1500);
    } catch {
      /* ignore */
    }
  };

  const flowRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const [joinLines, setJoinLines] = useState<LinkLine[]>([]);

  const primaryTable = sqlLab.tables[0];
  const secondaryTable = sqlLab.tables[1];

  const modNum = String(moduleOrder).padStart(2, '0');
  const stepBadgeText = step.badge ?? (stepIndex === 0 ? 'SCAN' : stepIndex === totalSteps - 1 ? 'QUERY' : 'RUN');

  const autoAdjustView = useCallback((maxScale = 1.15) => {
    const clip = sceneClipRef.current;
    const scene = sceneRef.current;
    if (!clip || !scene) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
      return;
    }
    const dockEl = canvasRef.current?.querySelector('.wsq-dock') as HTMLElement | null;
    const clipRect = clip.getBoundingClientRect();
    const dockRect = dockEl?.getBoundingClientRect();
    const dockOverlap = dockRect ? Math.max(0, clipRect.bottom - dockRect.top) + 10 : 54;

    const style = window.getComputedStyle(clip);
    const padLeft = parseFloat(style.paddingLeft) || 0;
    const padRight = parseFloat(style.paddingRight) || 0;
    const padTop = Math.max(parseFloat(style.paddingTop) || 0, 8);
    const padBottom = Math.max(parseFloat(style.paddingBottom) || 0, dockOverlap);

    const availW = Math.max(120, clip.clientWidth - padLeft - padRight);
    const availH = Math.max(120, clip.clientHeight - padTop - padBottom);
    const sceneW = Math.max(1, scene.offsetWidth);
    const sceneH = Math.max(1, scene.offsetHeight);
    const nextZoom = Math.min(
      maxScale,
      Math.max(0.45, Number(Math.min(availW / sceneW, availH / sceneH).toFixed(3)))
    );

    const targetCenterY = padTop + availH / 2;
    const unscaledCenterY = scene.offsetTop + sceneH / 2;
    const nextY = Math.round(targetCenterY - unscaledCenterY);

    setZoom(nextZoom);
    setPan({ x: 0, y: nextY });
  }, []);

  // Auto-fit & center the content by default on load, lesson switch, and resize
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => autoAdjustView(1));
    const onResize = () => autoAdjustView(1);
    window.addEventListener('resize', onResize);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [sqlLab.filename, autoAdjustView]);

  // Keep mobile content neatly fitted inside the canvas when step rows change (while locked)
  useEffect(() => {
    if (!locked || window.innerWidth > 820) return;
    const raf = window.requestAnimationFrame(() => autoAdjustView(1));
    return () => window.cancelAnimationFrame(raf);
  }, [stepIndex, locked, autoAdjustView]);

  const setRowRef = (tableId: string, rowId: string) => (el: HTMLDivElement | null) => {
    const key = `${tableId}:${rowId}`;
    if (el) rowRefs.current.set(key, el);
    else rowRefs.current.delete(key);
  };

  // Overhead request / response pill summary (matches floating pill in video)
  const wirePill = useMemo(() => {
    if (step.result.rows.length > 0) {
      const rCount = step.result.rows.length;
      const cCount = step.app?.items?.length ?? Math.min(rCount, 6);
      return {
        mode: 'res' as const,
        text: `${rCount} row${rCount === 1 ? '' : 's'} → ${cCount} card${cCount === 1 ? '' : 's'}`,
      };
    }
    if (step.activeLines.length > 0) {
      return {
        mode: 'req' as const,
        text: summarizeSqlPill(sqlLab.sql),
      };
    }
    return null;
  }, [step.result.rows.length, step.app?.items?.length, step.activeLines, sqlLab.sql]);

  const showNotOnPagePill = useMemo(() => {
    if (step.result.rows.length > 0) return false;
    const states = Object.values(step.rowStates ?? {}).flatMap((m) => Object.values(m));
    return states.some((st) => st === 'dropped' || st === 'shake' || st === 'active');
  }, [step.result.rows.length, step.rowStates]);

  useLayoutEffect(() => {
    const container = flowRef.current;
    const links = step.joinLinks ?? [];
    if (!container || links.length === 0) {
      setJoinLines([]);
      return;
    }

    const compute = () => {
      const box = container.getBoundingClientRect();
      const s = zoom || 1;
      const next: LinkLine[] = [];
      for (let i = 0; i < links.length; i++) {
        const lnk = links[i];
        const aEl = rowRefs.current.get(`${lnk.fromTable}:${lnk.fromRowId}`);
        const bEl = rowRefs.current.get(`${lnk.toTable}:${lnk.toRowId}`);
        if (!aEl || !bEl) continue;

        const a = aEl.getBoundingClientRect();
        const b = bEl.getBoundingClientRect();
        const leftFirst = a.left < b.left;
        const x1 = ((leftFirst ? a.right : a.left) - box.left) / s;
        const y1 = (a.top + a.height / 2 - box.top) / s;
        const x2 = ((leftFirst ? b.left : b.right) - box.left) / s;
        const y2 = (b.top + b.height / 2 - box.top) / s;
        const midX = (x1 + x2) / 2;

        next.push({
          key: `${stepIndex}-${i}-${lnk.fromRowId}-${lnk.toRowId}`,
          d: `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`,
          tone: lnk.tone ?? 'c',
        });
      }
      setJoinLines(next);
    };

    compute();
    const ro = new ResizeObserver(compute);
    ro.observe(container);
    window.addEventListener('resize', compute);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', compute);
    };
  }, [step.joinLinks, stepIndex, zoom]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (locked || e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('.wsq-dock') || target.closest('.wsq-canvas-top')) return;
    dragStart.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, active: true, moved: false };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStart.current.active) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    if (!dragStart.current.moved && Math.hypot(dx, dy) > 4) {
      dragStart.current.moved = true;
      setDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    if (dragStart.current.moved) {
      setPan({ x: dragStart.current.px + dx, y: dragStart.current.py + dy });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStart.current.moved) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    dragStart.current.active = false;
    setDragging(false);
  };

  const fitView = () => {
    if (locked) return;
    autoAdjustView(1);
  };

  const zoomOut = () => {
    if (locked) return;
    setZoom((z) => Math.max(0.5, Number((z - 0.15).toFixed(2))));
  };
  const zoomIn = () => {
    if (locked) return;
    setZoom((z) => Math.min(2.2, Number((z + 0.15).toFixed(2))));
  };

  const appItems = step.app?.items ?? step.result.rows.slice(0, 6).map((r) => ({
    title: String(r.cells[0] ?? 'row'),
    meta: r.cells.slice(1).map((v) => (v === null ? 'NULL' : String(v))).join(' · ') || 'matched',
    badge: r.barPct !== undefined ? `${r.barPct}%` : undefined,
    tone: 'a' as const,
  }));

  return (
    <div className="wsq-shell">
      {/* Main Blueprint Stage + Right Narrative / Result Sidebar */}
      <div className="wsq-workspace">
        <div
          ref={canvasRef}
          className={`wsq-canvas ${dragging ? 'is-dragging' : ''} ${locked ? 'is-locked' : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={fitView}
        >
          {/* GPU-composited blueprint grid (zero repaint on pan) */}
          <div
            className="wsq-grid-bg"
            style={{
              transform: `translate3d(${pan.x % 100}px, ${pan.y % 100}px, 0)`,
            }}
            aria-hidden="true"
          />
          {/* Floating Top Bar: Lesson Context + Color Legend */}
          <div className="wsq-canvas-top">
            <div
              className="collapsed-pill collapsed-pill--static"
              onClick={() => {
                if (onToggleSidebar && window.innerWidth <= 820) onToggleSidebar();
              }}
              role={onToggleSidebar ? 'button' : undefined}
              tabIndex={onToggleSidebar ? 0 : undefined}
              aria-label={onToggleSidebar ? 'Toggle course sidebar' : undefined}
              title={onToggleSidebar ? 'Open course menu' : undefined}
              onKeyDown={(e) => {
                if (onToggleSidebar && window.innerWidth <= 820 && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onToggleSidebar();
                }
              }}
            >
              {onToggleSidebar && (
                <span className="collapsed-pill__icon collapsed-pill__mobile-toggle" aria-hidden="true">
                  <PanelLeftOpen size={11} />
                </span>
              )}
              <span className="collapsed-pill__num">{modNum}</span>
              <span className="collapsed-pill__mod">{moduleTitle}</span>
              <ChevronRight size={13} className="collapsed-pill__sep" aria-hidden="true" />
              <span className="collapsed-pill__lesson">{lessonTitle}</span>
            </div>

            <div className="wsq-legend">
              <span className="wsq-legend__item">
                <span className="wsq-swatch wsq-swatch--a" />
                {primaryTable?.name ?? 'table'}
              </span>
              {secondaryTable && (
                <span className="wsq-legend__item">
                  <span className="wsq-swatch wsq-swatch--b" />
                  {secondaryTable.name}
                </span>
              )}
              <span className="wsq-legend__item">
                <span className="wsq-swatch wsq-swatch--ink" />
                picked by query
              </span>
            </div>
          </div>

          {/* Pan/Zoom Inner Blueprint Scene */}
          <div ref={sceneClipRef} className="wsq-scene-clip">
            <div
              ref={sceneRef}
              className="wsq-scene"
              style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }}
            >
              {/* Overhead Query / Response Wire Pill (APP <-> DATABASE) */}
              <div className={`wsq-wire-lane ${wirePill ? `is-${wirePill.mode}` : ''}`} aria-hidden={!wirePill}>
                <div className="wsq-wire-track" />
                {wirePill && (
                  <div
                    key={`${stepIndex}-${wirePill.mode}-${wirePill.text}`}
                    className={`wsq-wire-pill wsq-wire-pill--${wirePill.mode}`}
                  >
                    <span className="wsq-wire-pill__icon" aria-hidden="true">
                      {wirePill.mode === 'req' ? <ArrowLeft size={10} strokeWidth={2.6} /> : <ArrowRight size={10} strokeWidth={2.6} />}
                    </span>
                    <span className="wsq-wire-pill__text">{wirePill.text}</span>
                  </div>
                )}
              </div>

              {/* 3-Column Horizontal Flow: DATABASE -> QUERY RESULT -> APP */}
              <div className="wsq-columns" ref={flowRef}>
                {/* Animated data-flow pipes between columns when query returns rows */}
                {step.result.rows.length > 0 && (
                  <svg
                    className="wsq-pipes-svg"
                    viewBox="0 0 900 320"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      id="wsq-pipe-db-res"
                      d="M 294 148 C 310 148, 304 148, 320 148"
                      className="wsq-pipe-line wsq-pipe-line--a"
                    />
                    <path
                      id="wsq-pipe-res-app"
                      d="M 588 148 C 604 148, 598 148, 614 148"
                      className="wsq-pipe-line wsq-pipe-line--b"
                    />
                    <circle r="5" fill="var(--role-a)" stroke="var(--ink)" strokeWidth="1.2">
                      <animateMotion dur="0.9s" repeatCount="indefinite" path="M 294 148 L 320 148" />
                    </circle>
                    <circle r="5" fill="var(--role-b)" stroke="var(--ink)" strokeWidth="1.2">
                      <animateMotion dur="0.9s" begin="0.35s" repeatCount="indefinite" path="M 588 148 L 614 148" />
                    </circle>
                  </svg>
                )}

                {joinLines.length > 0 && (
                  <svg className="sql-join-svg" aria-hidden="true">
                    {joinLines.map((l) => (
                      <path
                        key={l.key}
                        d={l.d}
                        className={`sql-join-path sql-join-path--${l.tone}`}
                      />
                    ))}
                  </svg>
                )}

                {/* Column 1: DATABASE table(s) */}
                <div className="wsq-col-slot">
                  <span className="wsq-slot-label">DATABASE</span>
                  <div className="wsq-db-stack">
                    {sqlLab.tables.map((tbl) => {
                      const rMap = step.rowStates?.[tbl.id] ?? {};
                      const activeCols = new Set(step.activeCols?.[tbl.id] ?? []);
                      return (
                        <div key={tbl.id} className={`wsq-db-card wsq-role-${tbl.role}`}>
                          <div className="wsq-db-card__head">
                            <span className="wsq-db-icon" aria-hidden="true">
                              <Database size={11} />
                            </span>
                            <span className="wsq-db-name">{tbl.name}</span>
                            <span className="wsq-rows-chip">{tbl.rows.length} rows</span>
                          </div>

                          <div
                            className="wsq-row-cols"
                            style={{ gridTemplateColumns: `repeat(${tbl.columns.length}, minmax(0, 1fr))` }}
                          >
                            {tbl.columns.map((c) => (
                              <span key={c} className={activeCols.has(c) ? 'is-col-hi' : undefined}>
                                {c}
                              </span>
                            ))}
                          </div>

                          <div className="wsq-row-pills">
                            {tbl.rows.map((row, ri) => {
                              const st = rMap[row.id] ?? 'idle';
                              const isSpot = rowMatchesKey(row.cells);
                              const isSpotDim = Boolean(selectedKey) && !isSpot;
                              return (
                                <div
                                  key={row.id}
                                  ref={setRowRef(tbl.id, row.id)}
                                  className={`wsq-row-pill wsq-row--${st} ${isSpot ? 'is-spotlight' : ''} ${
                                    isSpotDim ? 'is-spot-dim' : ''
                                  }`}
                                  style={{
                                    gridTemplateColumns: `repeat(${tbl.columns.length}, minmax(0, 1fr))`,
                                    animationDelay: st === 'scan' ? `${ri * 75}ms` : '0ms',
                                  }}
                                  onClick={() => toggleSpotlight(pickRowKey(row.cells))}
                                  role="button"
                                  tabIndex={0}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                      e.preventDefault();
                                      toggleSpotlight(pickRowKey(row.cells));
                                    }
                                  }}
                                  title="Click to highlight this row across all views"
                                >
                                  {row.cells.map((v, ci) => (
                                    <span key={ci} className="wsq-cell-trunc">
                                      {renderVal(v)}
                                    </span>
                                  ))}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                    {showNotOnPagePill && (
                      <div className="wsq-not-on-page-wrap">
                        <span className="wsq-not-on-page">not on the page</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Column 2: QUERY RESULT */}
                <div className="wsq-col-slot">
                  <span className="wsq-slot-label">QUERY RESULT</span>
                  <div className="wsq-db-card wsq-role-ink">
                    <div className="wsq-db-card__head">
                      <span className="wsq-db-icon wsq-db-icon--ink" aria-hidden="true">
                        <Table2 size={11} />
                      </span>
                      <span className="wsq-db-name">result</span>
                      <span className="wsq-rows-chip">
                        {step.result.rows.length === 0 ? 'no query yet' : `${step.result.rows.length} rows`}
                      </span>
                    </div>

                    {step.result.rows.length === 0 ? (
                      <div className="wsq-empty-result-box">
                        {step.result.emptyNote ?? 'Run a query to fill the result'}
                      </div>
                    ) : (
                      <>
                        <div
                          className="wsq-row-cols"
                          style={{ gridTemplateColumns: `repeat(${step.result.columns.length}, minmax(0, 1fr))` }}
                        >
                          {step.result.columns.map((c) => (
                            <span key={c}>{c}</span>
                          ))}
                        </div>

                        <div className="wsq-row-pills">
                          {step.result.rows.map((row, ri) => {
                            const flash = new Set(row.flashCols ?? []);
                            const fill = new Set(row.fillCols ?? []);
                            const isSpot = rowMatchesKey(row.cells);
                            const isSpotDim = Boolean(selectedKey) && !isSpot;
                            return (
                              <div
                                key={`${stepIndex}-qr-${row.id}`}
                                className={`wsq-row-pill wsq-row-cascade wsq-row--${row.state ?? 'idle'} ${
                                  isSpot ? 'is-spotlight' : ''
                                } ${isSpotDim ? 'is-spot-dim' : ''}`}
                                style={{
                                  gridTemplateColumns: `repeat(${step.result.columns.length}, minmax(0, 1fr))`,
                                  animationDelay: `${ri * 40}ms`,
                                }}
                                onClick={() => toggleSpotlight(pickRowKey(row.cells))}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    toggleSpotlight(pickRowKey(row.cells));
                                  }
                                }}
                                title="Click to highlight this row across all views"
                              >
                                {row.cells.map((v, ci) => (
                                  <span
                                    key={ci}
                                    className={`wsq-cell-trunc ${flash.has(ci) ? 'is-rr-flash' : ''} ${fill.has(ci) ? 'is-fill-in' : ''}`}
                                  >
                                    {renderVal(v)}
                                  </span>
                                ))}
                              </div>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Column 3: APP Mock Browser Preview */}
                <div className="wsq-col-slot">
                  <span className="wsq-slot-label">APP</span>
                  <div className="wsq-callout">
                    {step.result.rows.length === 0 ? (
                      <>
                        <RefreshCw size={11} color="var(--muted)" />
                        <span>nothing loaded yet</span>
                      </>
                    ) : (
                      <>
                        <Check size={12} strokeWidth={2.8} color="var(--ok-ink)" />
                        <span>
                          {step.result.rows.length} row{step.result.rows.length === 1 ? '' : 's'} →{' '}
                          {appItems.length} card{appItems.length === 1 ? '' : 's'}
                        </span>
                      </>
                    )}
                  </div>

                  <div className="wsq-app-frame">
                    <div className="wsq-app-chrome">
                      <div className="wsq-chrome-dots" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </div>
                      <span className="wsq-url-pill">
                        <Globe size={9} aria-hidden="true" />
                        {step.app?.endpoint ?? `shop.app/${primaryTable?.name ?? 'query'}`}
                      </span>
                    </div>

                    <div className="wsq-app-body">
                      <div className="wsq-app-h1">{step.app?.title ?? `${primaryTable?.name ?? 'Query'} View`}</div>
                      <div className="wsq-app-sub">
                        {step.result.rows.length === 0 ? 'Loading...' : `${appItems.length} items`}
                      </div>
                      <span className="wsq-app-filter-chip">All</span>

                      <div className="wsq-app-cards">
                        {step.result.rows.length === 0 ? (
                          <>
                            {[0, 1, 2, 3].map((n) => (
                              <div key={n} className="wsq-skeleton-card" aria-hidden="true">
                                <span className="wsq-sk-dot" />
                                <span className="wsq-sk-line" />
                                <span className="wsq-sk-pill" />
                              </div>
                            ))}
                            <div className="wsq-waiting-note">
                              <RefreshCw size={10} /> waiting for data...
                            </div>
                          </>
                        ) : (
                          appItems.map((item, idx) => {
                            const isSpot = appItemMatchesKey(item.title, item.meta);
                            const isSpotDim = Boolean(selectedKey) && !isSpot;
                            return (
                            <div
                              key={`${stepIndex}-card-${idx}`}
                              className={`wsq-mini-card ${isSpot ? 'is-spotlight' : ''} ${
                                isSpotDim ? 'is-spot-dim' : ''
                              }`}
                              style={{ animationDelay: `${85 + idx * 45}ms` }}
                              onClick={() => toggleSpotlight(item.title)}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  toggleSpotlight(item.title);
                                }
                              }}
                              title="Click to highlight this item across all views"
                            >
                              <span className={`wsq-mini-avatar wsq-av--${item.tone ?? 'a'}`}>
                                {item.title.slice(0, 1).toUpperCase()}
                              </span>
                              <div className="wsq-mini-text">
                                <div className="wsq-mini-title">{item.title}</div>
                                <div className="wsq-mini-meta">{item.meta}</div>
                              </div>
                              {item.badge && (
                                <span className={`sql-app-badge sql-app-badge--${item.tone ?? 'a'}`}>
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            );
                          })
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <span className="wsq-pan-hint">
            {locked
              ? 'pan & zoom locked · click lock icon to unlock'
              : 'drag to pan · scroll to zoom · double-click to fit'}
          </span>

          {/* Floating Bottom-Right Play / Zoom / Lock Dock */}
          <div className="wsq-dock" role="toolbar" aria-label="Canvas playback and zoom controls">
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={onTogglePlay}
              title={isPlaying ? 'Pause' : 'Play'}
              aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={onResetSteps}
              title="Replay from step 1"
              aria-label="Replay walkthrough"
            >
              <RotateCcw size={13} />
            </button>
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={() => autoAdjustView(1.15)}
              title="Auto-adjust view to fit"
              aria-label="Auto-adjust view to fit"
            >
              <Focus size={14} />
            </button>
            <span className="wsq-dock-sep" aria-hidden="true" />
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={zoomOut}
              disabled={locked || zoom <= 0.5}
              title="Zoom out"
              aria-label="Zoom out"
            >
              <Minus size={14} />
            </button>
            <button
              type="button"
              className="wsq-dock-pct"
              onClick={fitView}
              disabled={locked}
              title="Reset zoom & position (100%)"
              aria-label="Reset zoom to 100%"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={fitView}
              disabled={locked}
              title="Fit view"
              aria-label="Fit view"
            >
              <Maximize2 size={12} />
            </button>
            <button
              type="button"
              className="wsq-dock-btn"
              onClick={zoomIn}
              disabled={locked || zoom >= 2.2}
              title="Zoom in"
              aria-label="Zoom in"
            >
              <Plus size={14} />
            </button>
            <button
              type="button"
              className={`wsq-dock-btn ${locked ? 'is-locked' : ''}`}
              onClick={() => setLocked((l) => !l)}
              aria-pressed={locked}
              title={locked ? 'Unlock pan & zoom' : 'Lock pan & zoom'}
              aria-label={locked ? 'Unlock pan & zoom' : 'Lock pan & zoom'}
            >
              {locked ? <Lock size={13} /> : <Unlock size={13} />}
            </button>
          </div>
        </div>

        {/* Right Side: Narrative Card + Result Set Table */}
        <div className="wsq-side">
          <div className="wsq-side-card wsq-narrative-in" key={`narr-${stepIndex}`}>
            <div className="wsq-step-meta">
              <span className="wsq-step-counter">
                STEP {stepIndex + 1} / {totalSteps}
              </span>
              <span className="wsq-step-tag">{stepBadgeText}</span>
            </div>

            <h2 className="wsq-side-title">{step.title}</h2>
            <p className="wsq-side-caption">{step.caption}</p>

            <div className="wsq-side-nav">
              <button
                type="button"
                className="btn-secondary"
                style={{ height: 38 }}
                disabled={stepIndex === 0 && !hasPrevLesson}
                onClick={() => (stepIndex > 0 ? onPrevStep() : onPrevLesson())}
              >
                <ArrowLeft size={14} /> Back
              </button>

              {stepIndex < totalSteps - 1 ? (
                <button
                  type="button"
                  className="btn-primary"
                  style={{ height: 38, flex: 1, fontSize: 13 }}
                  onClick={onNextStep}
                >
                  Next step <ArrowRight size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-primary"
                  style={{ height: 38, flex: 1, fontSize: 13 }}
                  disabled={!hasNextLesson}
                  onClick={onNextLesson}
                >
                  {nextLessonTitle ? `Next: ${nextLessonTitle.slice(0, 14)}` : 'Finished'}
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>

          <div className="wsq-side-card wsq-result-side">
            <div className="wsq-result-side__head">
              <span className="wsq-result-side__title">
                <Table2 size={14} color="var(--accent)" />
                Result set
              </span>
              <span className="wsq-count-dark">
                {step.result.rows.length === 0 ? 'no query' : `${step.result.rows.length} rows`}
              </span>
            </div>

            <div className="sql-table-scroll">
              {step.result.rows.length === 0 ? (
                <div className="wsq-dashed-empty">
                  {step.result.emptyNote ?? 'No query yet. The tables are just sitting there.'}
                </div>
              ) : (
                <table className="sql-table">
                  <thead>
                    <tr>
                      {step.result.columns.map((c) => (
                        <th key={c}>{c.toUpperCase()}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {step.result.rows.map((row) => {
                      const flash = new Set(row.flashCols ?? []);
                      const isSpot = rowMatchesKey(row.cells);
                      const isSpotDim = Boolean(selectedKey) && !isSpot;
                      return (
                        <tr
                          key={`${stepIndex}-side-${row.id}`}
                          className={`sql-row sql-row--clickable sql-row--${row.state ?? 'idle'} ${
                            isSpot ? 'is-spotlight-row' : ''
                          } ${isSpotDim ? 'is-spot-dim' : ''}`}
                          onClick={() => toggleSpotlight(pickRowKey(row.cells))}
                          title="Click to highlight this row across all views"
                        >
                          {row.cells.map((val, ci) => (
                            <td key={ci} className={flash.has(ci) ? 'is-rr-flash' : undefined}>
                              {renderVal(val)}
                              {ci === row.cells.length - 1 && row.barPct !== undefined && (
                                <div className="sql-bar-track" aria-hidden="true">
                                  <div
                                    className="sql-bar-fill"
                                    style={{ width: `${Math.max(4, Math.min(100, row.barPct))}%` }}
                                  />
                                </div>
                              )}
                            </td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* Card 3: Warm Charcoal SQL Query Card + Execution Order Strip */}
          <div className="wsq-side-card wsq-sql-side">
            <div className="wsq-result-side__head">
              <span className="wsq-result-side__title">
                <FileCode2 size={15} color="var(--accent)" />
                SQL
              </span>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                {activeExecLabel ? (
                  <span className="wsq-exec-live-pill" title="Currently executing SQL clause">
                    <span className="wsq-exec-live-dot" aria-hidden="true" />
                    {activeExecLabel}
                  </span>
                ) : (
                  <span className="wsq-engine-pill">postgres</span>
                )}
                <button
                  type="button"
                  className="wsq-mini-copy-btn"
                  onClick={copySql}
                  title="Copy SQL query"
                  aria-label="Copy SQL query"
                >
                  {copiedSql ? <Check size={11} /> : <Copy size={11} />}
                </button>
              </div>
            </div>

            <div className="code-wrap">
              <pre
                ref={sqlPreRef}
                className={`code-pre sql-code-pre ${hasActiveLines ? 'has-exec' : ''}`}
              >
                <code>
                  {displayedSqlLines.map((line, i) => {
                    const lineNum = i + 1;
                    const isActive = !isIdleNoQuery && activeLineSet.has(lineNum);
                    const tokens = tokenizeSql(line);
                    return (
                      <div
                        key={isIdleNoQuery ? `idle-${lineNum}` : lineNum}
                        className={`sql-line ${isActive ? 'is-active' : ''}`}
                        aria-current={isActive ? 'step' : undefined}
                      >
                        <span className="sql-line-num">{lineNum}</span>
                        <span className="sql-line-text">
                          {tokens.length === 0
                            ? ' '
                            : tokens.map((tok, ti) =>
                                tok.type === 'plain' ? (
                                  tok.text
                                ) : (
                                  <span key={ti} className={`tok-${tok.type}`}>
                                    {tok.text}
                                  </span>
                                )
                              )}
                        </span>
                      </div>
                    );
                  })}
                </code>
              </pre>
            </div>

            <div className="wsq-exec-order">
              {isIdleNoQuery ? (
                <span className="wsq-exec-idle">No query yet.</span>
              ) : (
                <>
                  <span>Runs as</span>
                  {execOrder.map((stage, i) => {
                    const isRunning = activeExecStages.has(stage);
                    const isDone = !isRunning && firstActiveExecIdx > 0 && i < firstActiveExecIdx;
                    return (
                      <span key={stage} className="wsq-exec-chip-wrap">
                        {i > 0 && <span className="wsq-exec-sep">›</span>}
                        <span
                          className={`wsq-exec-chip ${isRunning ? 'is-executing' : ''} ${isDone ? 'is-done' : ''}`}
                          aria-current={isRunning ? 'step' : undefined}
                        >
                          {stage}
                        </span>
                      </span>
                    );
                  })}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Horizontal Numbered Step Timeline */}
      <div className="wsq-timeline" role="tablist" aria-label="Query walkthrough steps">
        <button
          type="button"
          className="wsq-tl-arrow"
          disabled={stepIndex === 0}
          onClick={onPrevStep}
          aria-label="Previous step"
        >
          <ChevronLeft size={15} />
        </button>

        <div className="wsq-tl-track">
          {sqlLab.steps.map((s, idx) => {
            const isActive = idx === stepIndex;
            const isPast = idx < stepIndex;
            const isNextFromPlaying = isPlaying && idx === stepIndex + 1;
            return (
              <div key={idx} className="wsq-tl-seg">
                {idx > 0 && (
                  <span className={`wsq-tl-line ${isPast || isActive ? 'is-lit' : ''}`}>
                    {isNextFromPlaying && <span key={`prog-${stepIndex}`} className="wsq-tl-line-fill" />}
                  </span>
                )}
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`wsq-tl-chip ${isActive ? 'is-active' : isPast ? 'is-past' : ''} ${
                    isActive && isPlaying ? 'is-playing' : ''
                  }`}
                  onClick={() => onJumpStep(idx)}
                >
                  <span className="wsq-tl-num">{idx + 1}</span>
                  <span className="wsq-tl-label">{s.title.replace(/^\d+\.\s*/, '')}</span>
                </button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          className="wsq-tl-arrow"
          disabled={stepIndex >= totalSteps - 1}
          onClick={onNextStep}
          aria-label="Next step"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
}
