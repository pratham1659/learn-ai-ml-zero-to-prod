import { useCallback, useEffect, useState } from 'react';
import { createSingleFileZip, formatZipTimestamp } from '../utils/zip';

const COMPLETED_KEY = 'lgc:completed';
const SUBTOPICS_KEY = 'lgc:completedSubtopics';
const LAST_LESSON_KEY = 'lgc:lastLesson';
const QUIZ_ANSWERS_KEY = 'lgc:quizAnswers';
const OPEN_DETAILS_KEY = 'lgc:openDetails';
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
  completedSubtopics?: string[];
  lastLessonId: string | null;
  quizAnswers?: Record<string, number>;
  openDetails?: Record<string, string[]>;
  theme: Theme;
}

export type ImportResult =
  | { ok: true; totalCompleted: number; added: number }
  | { ok: false; error: string };

export function useProgress() {
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    readJson<string[]>(COMPLETED_KEY, [])
  );
  const [completedSubtopics, setCompletedSubtopics] = useState<string[]>(() => {
    const raw = readJson<unknown>(SUBTOPICS_KEY, []);
    return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : [];
  });
  const [lastLessonId, setLastLessonId] = useState<string | null>(() =>
    readJson<string | null>(LAST_LESSON_KEY, null)
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
    const raw = readJson<unknown>(QUIZ_ANSWERS_KEY, {});
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const clean: Record<string, number> = {};
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (typeof v === 'number' && Number.isInteger(v) && v >= 0) clean[k] = v;
    }
    return clean;
  });
  const [openDetails, setOpenDetails] = useState<Record<string, string[]>>(() => {
    const raw = readJson<unknown>(OPEN_DETAILS_KEY, {});
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
    const clean: Record<string, string[]> = {};
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (Array.isArray(v)) clean[k] = v.filter((x): x is string => typeof x === 'string');
    }
    return clean;
  });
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
      localStorage.setItem(SUBTOPICS_KEY, JSON.stringify(completedSubtopics));
    } catch {
      /* ignore quota errors */
    }
  }, [completedSubtopics]);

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
    try {
      localStorage.setItem(QUIZ_ANSWERS_KEY, JSON.stringify(quizAnswers));
    } catch {
      /* ignore quota errors */
    }
  }, [quizAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem(OPEN_DETAILS_KEY, JSON.stringify(openDetails));
    } catch {
      /* ignore quota errors */
    }
  }, [openDetails]);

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

  const toggleManyComplete = useCallback((lessonIds: string[]) => {
    if (lessonIds.length === 0) return;
    setCompletedIds((prev) => {
      const set = new Set(prev);
      const allDone = lessonIds.every((id) => set.has(id));
      if (allDone) {
        return prev.filter((id) => !lessonIds.includes(id));
      }
      for (const id of lessonIds) set.add(id);
      return Array.from(set);
    });
  }, []);

  const toggleSubtopic = useCallback((subtopicId: string) => {
    setCompletedSubtopics((prev) =>
      prev.includes(subtopicId) ? prev.filter((id) => id !== subtopicId) : [...prev, subtopicId]
    );
  }, []);

  const toggleManySubtopics = useCallback((subtopicIds: string[]) => {
    if (subtopicIds.length === 0) return;
    setCompletedSubtopics((prev) => {
      const set = new Set(prev);
      const allDone = subtopicIds.every((id) => set.has(id));
      if (allDone) {
        return prev.filter((id) => !subtopicIds.includes(id));
      }
      for (const id of subtopicIds) set.add(id);
      return Array.from(set);
    });
  }, []);

  const recordQuizAnswer = useCallback((lessonId: string, optionIndex: number) => {
    setQuizAnswers((prev) =>
      prev[lessonId] === optionIndex ? prev : { ...prev, [lessonId]: optionIndex }
    );
  }, []);

  const setDetailOpen = useCallback((lessonId: string, key: string, open: boolean) => {
    setOpenDetails((prev) => {
      const current = prev[lessonId] ?? [];
      const has = current.includes(key);
      if (open === has) return prev;
      const nextList = open ? [...current, key] : current.filter((k) => k !== key);
      if (nextList.length === 0) {
        const { [lessonId]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [lessonId]: nextList };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setCompletedIds([]);
    setCompletedSubtopics([]);
    setLastLessonId(null);
    setQuizAnswers({});
    setOpenDetails({});
    try {
      localStorage.removeItem(COMPLETED_KEY);
      localStorage.removeItem(SUBTOPICS_KEY);
      localStorage.removeItem(LAST_LESSON_KEY);
      localStorage.removeItem(QUIZ_ANSWERS_KEY);
      localStorage.removeItem(OPEN_DETAILS_KEY);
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
        completedSubtopics,
        lastLessonId,
        quizAnswers,
        openDetails,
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
    [completedIds, completedSubtopics, lastLessonId, quizAnswers, openDetails, theme]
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

      if (data.quizAnswers && typeof data.quizAnswers === 'object' && !Array.isArray(data.quizAnswers)) {
        setQuizAnswers((prev) => {
          const next = { ...prev };
          for (const [k, v] of Object.entries(data.quizAnswers!)) {
            if (validLessonIds.has(k) && typeof v === 'number' && Number.isInteger(v) && v >= 0) {
              next[k] = v;
            }
          }
          return next;
        });
      }

      if (Array.isArray(data.completedSubtopics)) {
        const importedSubs = data.completedSubtopics.filter((id): id is string => typeof id === 'string');
        setCompletedSubtopics((prev) => Array.from(new Set([...prev, ...importedSubs])));
      }

      if (data.openDetails && typeof data.openDetails === 'object' && !Array.isArray(data.openDetails)) {
        setOpenDetails((prev) => {
          const next = { ...prev };
          for (const [k, v] of Object.entries(data.openDetails!)) {
            if (validLessonIds.has(k) && Array.isArray(v)) {
              const mergedKeys = new Set([...(next[k] ?? []), ...v.filter((x): x is string => typeof x === 'string')]);
              next[k] = Array.from(mergedKeys);
            }
          }
          return next;
        });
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
    completedSubtopics,
    lastLessonId,
    quizAnswers,
    openDetails,
    setLastLessonId,
    markComplete,
    toggleComplete,
    toggleManyComplete,
    toggleSubtopic,
    toggleManySubtopics,
    recordQuizAnswer,
    setDetailOpen,
    exportProgress,
    importProgress,
    resetProgress,
    theme,
    toggleTheme,
  };
}
