import { AlertTriangle, Archive, Check, Download, RotateCcw, Upload, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ImportResult } from '../hooks/useProgress';
import { readJsonFromZip } from '../utils/zip';

interface BackupDialogProps {
  open: boolean;
  completedCount: number;
  onClose: () => void;
  onExport: () => void;
  onImport: (jsonText: string) => ImportResult;
  onReset: () => void;
}

interface PendingImport {
  filename: string;
  jsonText: string;
  lessonCount: number;
}

export function BackupDialog({
  open,
  completedCount,
  onClose,
  onExport,
  onImport,
  onReset,
}: BackupDialogProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pendingImport, setPendingImport] = useState<PendingImport | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    if (open) {
      setPendingImport(null);
      setConfirmReset(false);
      setStatus(null);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleExport = () => {
    onExport();
    setPendingImport(null);
    setConfirmReset(false);
    setStatus({
      kind: 'ok',
      text: `Downloaded timestamped .zip backup (${completedCount} lesson${completedCount === 1 ? '' : 's'}).`,
    });
  };

  const handlePickFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setStatus(null);
    setConfirmReset(false);

    try {
      const text = file.name.toLowerCase().endsWith('.zip')
        ? await readJsonFromZip(file)
        : await file.text();

      const parsed = JSON.parse(text) as { completedIds?: unknown };
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.completedIds)) {
        setStatus({ kind: 'err', text: 'Invalid backup file (missing completedIds).' });
        return;
      }

      setPendingImport({
        filename: file.name,
        jsonText: text,
        lessonCount: parsed.completedIds.length,
      });
    } catch (err) {
      setStatus({
        kind: 'err',
        text: err instanceof Error ? err.message : 'Could not read the selected file.',
      });
    }
  };

  const handleConfirmImport = () => {
    if (!pendingImport) return;
    const res = onImport(pendingImport.jsonText);
    setPendingImport(null);
    if (res.ok) {
      setStatus({
        kind: 'ok',
        text:
          res.added > 0
            ? `Imported ${res.added} new lesson(s). Total completed: ${res.totalCompleted}.`
            : `Already up to date (${res.totalCompleted} total).`,
      });
    } else {
      setStatus({ kind: 'err', text: res.error });
    }
  };

  const handleConfirmReset = () => {
    onReset();
    setConfirmReset(false);
    setStatus({ kind: 'ok', text: 'Local progress cleared.' });
  };

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="backup-dialog-title"
    >
      <div className="backup-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="backup-dialog__head">
          <div className="backup-dialog__title-wrap">
            <Archive size={16} color="var(--accent-ink)" aria-hidden="true" />
            <h2 id="backup-dialog-title" className="backup-dialog__title">
              Progress Backup
            </h2>
          </div>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close backup dialog">
            <X size={14} />
          </button>
        </div>

        <p className="backup-dialog__desc">
          Your progress (<strong>{completedCount}</strong> completed lesson
          {completedCount === 1 ? '' : 's'}) is stored locally in this browser with no backend.
          Export a timestamped <code>.zip</code> to move or back it up.
        </p>

        {!pendingImport && !confirmReset && (
          <div className="backup-dialog__actions">
            <button type="button" className="btn-primary backup-action-btn" onClick={handleExport}>
              <Download size={15} />
              Export Backup (.zip)
            </button>

            <button
              type="button"
              className="btn-secondary backup-action-btn"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload size={15} />
              Import Backup (.zip / .json)
            </button>

            {completedCount > 0 && (
              <button
                type="button"
                className="btn-secondary backup-action-btn backup-action-btn--danger"
                onClick={() => {
                  setStatus(null);
                  setConfirmReset(true);
                }}
              >
                <RotateCcw size={14} />
                Reset Local Progress
              </button>
            )}
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".zip,.json,application/zip,application/json"
          style={{ display: 'none' }}
          onChange={handlePickFile}
        />

        {pendingImport && (
          <div className="backup-confirm">
            <div className="backup-confirm__head">
              <Check size={15} color="var(--accent-ink)" />
              <span>Confirm Import</span>
            </div>
            <p className="backup-confirm__text">
              Merge <strong>{pendingImport.lessonCount}</strong> lesson entry(ies) from{' '}
              <code>{pendingImport.filename}</code> into your local progress?
            </p>
            <div className="backup-confirm__btns">
              <button type="button" className="btn-primary" style={{ height: 34, fontSize: 13 }} onClick={handleConfirmImport}>
                Confirm Import
              </button>
              <button type="button" className="btn-secondary" style={{ height: 34, fontSize: 13 }} onClick={() => setPendingImport(null)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {confirmReset && (
          <div className="backup-confirm backup-confirm--danger">
            <div className="backup-confirm__head">
              <AlertTriangle size={15} color="var(--err-ink)" />
              <span>Confirm Reset</span>
            </div>
            <p className="backup-confirm__text">
              Clear all <strong>{completedCount}</strong> completed lessons from this browser? You
              can export a backup first.
            </p>
            <div className="backup-confirm__btns">
              <button type="button" className="btn-danger" onClick={handleConfirmReset}>
                Yes, Reset
              </button>
              <button type="button" className="btn-secondary" style={{ height: 34, fontSize: 13 }} onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {status && (
          <div
            className={`sync-note ${status.kind === 'ok' ? 'sync-note--ok' : 'sync-note--err'}`}
            style={{ marginTop: 14 }}
            role="status"
          >
            {status.text}
          </div>
        )}
      </div>
    </div>
  );
}
