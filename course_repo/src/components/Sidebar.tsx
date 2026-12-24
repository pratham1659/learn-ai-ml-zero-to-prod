import {
  Check,
  ChevronDown,
  ChevronRight,
  File,
  Folder,
  PanelLeftClose,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Course } from '../types/course';
import { hasLessonLab } from '../utils/labMeta';

interface SidebarProps {
  course: Course;
  activeLessonId: string;
  completedIds: string[];
  open: boolean;
  collapsed: boolean;
  onSelectLesson: (lessonId: string) => void;
  onToggleLesson: (lessonId: string) => void;
  onToggleModule: (lessonIds: string[]) => void;
  onCollapseDesktop: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  course,
  activeLessonId,
  completedIds,
  open,
  collapsed,
  onSelectLesson,
  onToggleLesson,
  onToggleModule,
  onCollapseDesktop,
  onCloseMobile,
}: SidebarProps) {
  const activeModId =
    course.modules.find((m) => m.lessons.some((l) => l.id === activeLessonId))?.id ??
    course.modules[0]?.id;

  const [expanded, setExpanded] = useState<Record<string, boolean>>(() =>
    activeModId ? { [activeModId]: true } : {}
  );

  // Keep the module holding the active lesson open whenever lesson/course changes
  useEffect(() => {
    if (activeModId) {
      setExpanded((prev) => (prev[activeModId] ? prev : { ...prev, [activeModId]: true }));
    }
  }, [activeModId]);

  const doneSet = new Set(completedIds);
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
  const doneLessons = course.modules.reduce(
    (acc, m) => acc + m.lessons.filter((l) => doneSet.has(l.id)).length,
    0
  );
  const pct = totalLessons > 0 ? Math.round((doneLessons / totalLessons) * 100) : 0;

  const toggleMod = (id: string) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${open ? 'is-open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />
      <aside
        className={`sidebar ${open ? 'is-open' : ''} ${collapsed ? 'is-collapsed' : ''}`}
        aria-label="Course curriculum"
      >
        <div className="sidebar__header">
          <div className="sidebar__header-left">
            <Folder size={17} strokeWidth={1.9} color="var(--ink)" aria-hidden="true" />
            <span className="sidebar__course-title">Course</span>
            <span className="sidebar__lesson-total">{totalLessons} lessons</span>
          </div>

          <button
            type="button"
            className="sidebar__collapse-btn"
            onClick={() => {
              if (open) onCloseMobile();
              else onCollapseDesktop();
            }}
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose size={15} />
          </button>
        </div>

        <div className="sidebar__scroll">
          {course.modules.map((mod) => {
            const isOpen = Boolean(expanded[mod.id]);
            const isActiveMod = mod.id === activeModId;
            const modLessonIds = mod.lessons.map((l) => l.id);
            const doneInMod = mod.lessons.filter((l) => doneSet.has(l.id)).length;
            const modAllDone = mod.lessons.length > 0 && doneInMod === mod.lessons.length;
            const modNum = String(mod.order).padStart(2, '0');

            return (
              <div key={mod.id} className="sidebar__group">
                <button
                  type="button"
                  className={`sidebar__module-btn ${isActiveMod ? 'is-current-mod' : ''}`}
                  onClick={() => toggleMod(mod.id)}
                  aria-expanded={isOpen}
                >
                  <span className="sidebar__mod-left">
                    {isOpen ? (
                      <ChevronDown size={14} className="sidebar__chev" />
                    ) : (
                      <ChevronRight size={14} className="sidebar__chev" />
                    )}
                    <Folder
                      size={16}
                      className="sidebar__folder-icon"
                      fill={isActiveMod ? 'var(--accent)' : 'none'}
                      stroke={isActiveMod ? 'var(--accent)' : 'var(--ink-2)'}
                      strokeWidth={1.9}
                    />
                    <span className="sidebar__mod-title">
                      {modNum}. {mod.shortTitle}
                    </span>
                  </span>
                  <span
                    role="button"
                    tabIndex={0}
                    className={`sidebar__mod-count sidebar__mod-count-btn ${modAllDone ? 'is-done' : ''}`}
                    title={modAllDone ? 'Unmark topic complete' : 'Mark entire topic complete'}
                    aria-label={modAllDone ? `Unmark ${mod.shortTitle} complete` : `Mark ${mod.shortTitle} complete`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleModule(modLessonIds);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.stopPropagation();
                        onToggleModule(modLessonIds);
                      }
                    }}
                  >
                    {doneInMod}/{mod.lessons.length}
                  </span>
                </button>

                {isOpen && (
                  <ul className="sidebar__list">
                    {mod.lessons.map((lesson) => {
                      const isActive = lesson.id === activeLessonId;
                      const isDone = doneSet.has(lesson.id);
                      const isLab = hasLessonLab(lesson);

                      return (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            className={`sidebar__item ${isActive ? 'is-active' : ''} ${
                              isDone ? 'is-done' : ''
                            }`}
                            onClick={() => {
                              onSelectLesson(lesson.id);
                              onCloseMobile();
                            }}
                          >
                            <span
                              role="checkbox"
                              aria-checked={isDone}
                              tabIndex={0}
                              title={isDone ? 'Mark incomplete' : 'Mark complete'}
                              aria-label={isDone ? `Unmark ${lesson.shortTitle} complete` : `Mark ${lesson.shortTitle} complete`}
                              className="sidebar__item-icon"
                              onClick={(e) => {
                                e.stopPropagation();
                                onToggleLesson(lesson.id);
                              }}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  e.stopPropagation();
                                  onToggleLesson(lesson.id);
                                }
                              }}
                            >
                              {isDone ? (
                                <Check
                                  size={14}
                                  strokeWidth={2.4}
                                  color={isActive ? 'var(--accent-ink)' : 'var(--accent)'}
                                />
                              ) : (
                                <File
                                  size={14}
                                  strokeWidth={1.8}
                                  color={isActive ? 'var(--accent-ink)' : 'var(--muted)'}
                                />
                              )}
                            </span>
                            <span className="sidebar__item-label">{lesson.shortTitle}</span>
                            {isLab && (
                              <span className="lab-pill-mini" aria-label="Contains interactive lab">
                                Lab
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        <div className="sidebar__progress-card">
          <span className="sidebar__progress-label">Progress</span>
          <div className="sidebar__progress-track" aria-hidden="true">
            <div
              className="sidebar__progress-fill"
              style={{ width: `${pct}%`, minWidth: doneLessons > 0 ? 6 : 0 }}
            />
          </div>
          <span className="sidebar__progress-count">
            {doneLessons} / {totalLessons}
          </span>
        </div>
      </aside>
    </>
  );
}
