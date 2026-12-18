import { Check, ChevronDown, ChevronRight, Grid } from 'lucide-react';
import { useState } from 'react';
import type { Course } from '../types/course';

interface SidebarProps {
  course: Course;
  liveCourses: Course[];
  activeLessonId: string;
  completedIds: string[];
  open: boolean;
  onSelectLesson: (lessonId: string) => void;
  onSwitchCourse: (courseId: string) => void;
  onGoHome: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  course,
  liveCourses,
  activeLessonId,
  completedIds,
  open,
  onSelectLesson,
  onSwitchCourse,
  onGoHome,
  onCloseMobile,
}: SidebarProps) {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const doneSet = new Set(completedIds);

  const toggleMod = (id: string) => {
    setCollapsed((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${open ? 'is-open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside className={`sidebar ${open ? 'is-open' : ''}`} aria-label="Course curriculum">
        <div className="sidebar__header">
          <span>
            {course.shortTitle} · {course.version}
          </span>
          <button
            type="button"
            className="btn-secondary"
            style={{ height: 26, padding: '0 8px', fontSize: 11 }}
            onClick={onGoHome}
          >
            <Grid size={12} /> All
          </button>
        </div>

        <div className="sidebar__switcher" role="tablist" aria-label="Switch live course">
          {liveCourses.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={c.id === course.id}
              className={`switcher-pill ${c.id === course.id ? 'is-active' : ''}`}
              onClick={() => onSwitchCourse(c.id)}
            >
              {c.shortTitle}
            </button>
          ))}
        </div>

        {course.modules.map((mod) => {
          const isCollapsed = Boolean(collapsed[mod.id]);
          const doneInMod = mod.lessons.filter((l) => doneSet.has(l.id)).length;

          return (
            <div key={mod.id} className="sidebar__group">
              <button
                type="button"
                className="sidebar__module-btn"
                onClick={() => toggleMod(mod.id)}
                aria-expanded={!isCollapsed}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  {isCollapsed ? <ChevronRight size={13} /> : <ChevronDown size={13} />}
                  {mod.order}. {mod.shortTitle}
                </span>
                <span>
                  {doneInMod}/{mod.lessons.length}
                </span>
              </button>

              {!isCollapsed && (
                <ul className="sidebar__list">
                  {mod.lessons.map((lesson) => {
                    const isActive = lesson.id === activeLessonId;
                    const isDone = doneSet.has(lesson.id);

                    return (
                      <li key={lesson.id}>
                        <button
                          type="button"
                          className={`sidebar__item ${isActive ? 'is-active' : ''}`}
                          onClick={() => {
                            onSelectLesson(lesson.id);
                            onCloseMobile();
                          }}
                        >
                          <span className={`sidebar__dot ${isDone ? 'is-done' : ''}`}>
                            {isDone ? <Check size={10} strokeWidth={3} /> : lesson.order}
                          </span>
                          <span>{lesson.shortTitle}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </aside>
    </>
  );
}
