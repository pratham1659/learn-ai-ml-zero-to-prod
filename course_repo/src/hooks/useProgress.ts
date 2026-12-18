import { useCallback, useEffect, useState } from 'react';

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

  return {
    completedIds,
    lastLessonId,
    setLastLessonId,
    markComplete,
    toggleComplete,
    resetProgress,
    theme,
    toggleTheme,
  };
}
