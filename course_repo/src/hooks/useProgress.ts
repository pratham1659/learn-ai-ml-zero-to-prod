import { useCallback, useEffect, useState } from 'react';
import { createSingleFileZip, formatZipTimestamp } from '../utils/zip';

const COMPLETED_KEY = 'lgc:completed';
const LAST_LESSON_KEY = 'lgc:lastLesson';
const THEME_KEY = 'lgc:theme';

export type Theme = 'light' | 'dark';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export interface ProgressExport {
  app: 'learn-aiml';
  version: string;
  exportedAt: string;
  completedIds: string[];
  lastLessonId: string | null;
  theme: Theme;
}

export type ImportResult =
  | { ok: true; totalCompleted: number; added: number }
  | { ok: false; error: string };

export function useProgress() {
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    readJson<string[]>(COMPLETED_KEY, [])
  );
  const [lastLessonId, setLastLessonId] = useState<string | null>(() =>
    readJson<string | null>(LAST_LESSON_KEY, null)
  );
  const [theme, setTheme] = useState<Theme>(() =>
    readJson<Theme>(THEME_KEY, 'light') === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    try {
      localStorage.setItem(COMPLETED_KEY, JSON.stringify(completedIds));
    } catch {
      /* ignore quota errors */
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      if (lastLessonId) {
        localStorage.setItem(LAST_LESSON_KEY, JSON.stringify(lastLessonId));
      }
    } catch {
      /* ignore */
    }
  }, [lastLessonId]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.dataset.theme = 'dark';
    } else {
      delete root.dataset.theme;
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#141413' : '#f5efe6');
    try {
      localStorage.setItem(THEME_KEY, JSON.stringify(theme));
    } catch {
      /* ignore */
    }
  }, [theme]);

  const markComplete = useCallback((lessonId: string) => {
    setCompletedIds((prev) => (prev.includes(lessonId) ? prev : [...prev, lessonId]));
  }, []);

  const toggleComplete = useCallback((lessonId: string) => {
    setCompletedIds((prev) =>
      prev.includes(lessonId) ? prev.filter((id) => id !== lessonId) : [...prev, lessonId]
    );
  }, []);

  const resetProgress = useCallback(() => {
    setCompletedIds([]);
    setLastLessonId(null);
    try {
      localStorage.removeItem(COMPLETED_KEY);
      localStorage.removeItem(LAST_LESSON_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const exportProgress = useCallback(
    (version: string) => {
      const now = new Date();
      const stamp = formatZipTimestamp(now);
      const payload: ProgressExport = {
        app: 'learn-aiml',
        version,
        exportedAt: now.toISOString(),
        completedIds,
        lastLessonId,
        theme,
      };
      const innerName = `learn-aiml-progress-${stamp}.json`;
      const zipBlob = createSingleFileZip(innerName, JSON.stringify(payload, null, 2), now);
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `learn-aiml-progress-${stamp}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    },
    [completedIds, lastLessonId, theme]
  );

  const importProgress = useCallback(
    (rawJson: string, validLessonIds: Set<string>): ImportResult => {
      let parsed: unknown;
      try {
        parsed = JSON.parse(rawJson);
      } catch {
        return { ok: false, error: 'File is not valid JSON.' };
      }

      if (!parsed || typeof parsed !== 'object' || !Array.isArray((parsed as Record<string, unknown>).completedIds)) {
        return { ok: false, error: 'Invalid progress file format (missing completedIds).' };
      }

      const data = parsed as Partial<ProgressExport>;
      const validImported = (data.completedIds ?? []).filter(
        (id): id is string => typeof id === 'string' && validLessonIds.has(id)
      );

      const merged = new Set(completedIds);
      let addedCount = 0;
      for (const id of validImported) {
        if (!merged.has(id)) addedCount += 1;
        merged.add(id);
      }
      setCompletedIds(Array.from(merged));

      if (typeof data.lastLessonId === 'string' && validLessonIds.has(data.lastLessonId)) {
        setLastLessonId(data.lastLessonId);
      }

      if (data.theme === 'light' || data.theme === 'dark') {
        setTheme(data.theme);
      }

      return { ok: true, totalCompleted: merged.size, added: addedCount };
    },
    [completedIds]
  );

  return {
    completedIds,
    lastLessonId,
    setLastLessonId,
    markComplete,
    toggleComplete,
    exportProgress,
    importProgress,
    resetProgress,
    theme,
    toggleTheme,
  };
}
