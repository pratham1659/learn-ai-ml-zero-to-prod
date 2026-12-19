import { Check, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Course, Lesson } from '../types/course';

interface CommandPaletteProps {
  open: boolean;
  courses: Course[];
  completedIds: string[];
  onClose: () => void;
  onSelectLesson: (lessonId: string) => void;
}

interface FlatItem {
  lesson: Lesson;
  courseTitle: string;
  moduleTitle: string;
  moduleOrder: number;
}

export function CommandPalette({
  open,
  courses,
  completedIds,
  onClose,
  onSelectLesson,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<FlatItem[]>(
    () =>
      courses
        .filter((c) => c.status === 'live')
        .flatMap((course) =>
          course.modules.flatMap((m) =>
            m.lessons.map((lesson) => ({
              lesson,
              courseTitle: course.shortTitle,
              moduleTitle: m.shortTitle,
              moduleOrder: m.order,
            }))
          )
        ),
    [courses]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      ({ lesson, courseTitle, moduleTitle }) =>
        lesson.title.toLowerCase().includes(q) ||
        lesson.tagline.toLowerCase().includes(q) ||
        courseTitle.toLowerCase().includes(q) ||
        moduleTitle.toLowerCase().includes(q) ||
        lesson.analogy.title.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        onSelectLesson(filtered[activeIdx].lesson.id);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIdx, onClose, onSelectLesson]);

  if (!open) return null;

  const done = new Set(completedIds);

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Search lessons">
      <div className="palette" onClick={(e) => e.stopPropagation()}>
        <div className="palette__input-wrap">
          <Search size={16} color="var(--muted)" />
          <input
            ref={inputRef}
            className="palette__input"
            placeholder="Search SQL, Generative AI & Agentic AI lessons..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIdx(0);
            }}
          />
          <button type="button" className="btn-icon" onClick={onClose} aria-label="Close search">
            <X size={14} />
          </button>
        </div>

        <div className="palette__list">
          {filtered.length === 0 ? (
            <div className="palette__empty">No live lessons match “{query}”.</div>
          ) : (
            filtered.map(({ lesson, courseTitle, moduleTitle, moduleOrder }, idx) => (
              <button
                key={lesson.id}
                type="button"
                className={`palette__item ${idx === activeIdx ? 'is-selected' : ''}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  onSelectLesson(lesson.id);
                  onClose();
                }}
              >
                <div>
                  <div className="palette__item-title">{lesson.title}</div>
                  <div className="palette__item-mod">
                    {courseTitle} · M{moduleOrder} {moduleTitle} · {lesson.duration}
                  </div>
                </div>
                {done.has(lesson.id) && <Check size={15} color="var(--ok-ink)" />}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
