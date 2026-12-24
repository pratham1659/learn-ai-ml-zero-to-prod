import { ArrowRight, Award, BookOpen, Check, FlaskConical } from 'lucide-react';
import { countPlannedTopics } from '../data/courses/plannedSyllabus';
import { countModuleLabs, hasLessonLab } from '../utils/labMeta';
import type { Course } from '../types/course';
import { Footer } from './Footer';

interface CourseOverviewProps {
  course: Course;
  completedIds: string[];
  completedSubtopics: string[];
  onSelectLesson: (lessonId: string) => void;
  onToggleLesson: (lessonId: string) => void;
  onToggleModule: (lessonIds: string[]) => void;
  onToggleSubtopic: (subtopicId: string) => void;
  onToggleSubtopicGroup: (subtopicIds: string[]) => void;
}

export function CourseOverview({
  course,
  completedIds,
  completedSubtopics,
  onSelectLesson,
  onToggleLesson,
  onToggleModule,
  onToggleSubtopic,
  onToggleSubtopicGroup,
}: CourseOverviewProps) {
  const doneSet = new Set(completedIds);
  const doneSubSet = new Set(completedSubtopics);
  const allLessons = course.modules.flatMap((m) => m.lessons);
  const doneCount = allLessons.filter((l) => doneSet.has(l.id)).length;
  const firstIncomplete = allLessons.find((l) => !doneSet.has(l.id)) ?? allLessons[0];

  return (
    <main className="landing course-overview">
      <header style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 12 }}>
          <span className={`module-badge tone-${course.tone}`}>
            Track {course.order}
          </span>
          <span className={`level-badge level-badge--${course.difficulty.toLowerCase()}`}>
            {course.difficulty === 'Final' && <Award size={10} aria-hidden="true" />}
            {course.difficulty}
          </span>
          <span className="status-badge status-badge--live">Live · {course.version}</span>
          <span className="roadmap__meta">
            {doneCount}/{allLessons.length} completed
          </span>
        </div>

        <h1 className="hero__title" style={{ fontSize: 'clamp(34px, 4.4vw, 48px)', marginBottom: 12 }}>
          {course.title}
        </h1>
        <p className="hero__subtitle" style={{ marginBottom: 22 }}>
          {course.description}
        </p>

        <button
          type="button"
          className="btn-primary"
          onClick={() => firstIncomplete && onSelectLesson(firstIncomplete.id)}
        >
          {doneCount > 0 ? 'Continue Course' : 'Start Module 1'}
          <ArrowRight size={15} />
        </button>
      </header>

      <div className="module-grid">
        {course.modules.map((mod) => {
          const modLessonIds = mod.lessons.map((l) => l.id);
          const modDone = mod.lessons.filter((l) => doneSet.has(l.id)).length;
          const modAllDone = mod.lessons.length > 0 && modDone === mod.lessons.length;
          const modLabs = countModuleLabs(mod);
          return (
            <article key={mod.id} className={`module-card ${modLabs > 0 ? 'has-lab-strip' : ''}`}>
              <div className="module-card__top">
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span className={`module-badge tone-${mod.tone}`}>Module {mod.order}</span>
                  {modLabs > 0 && (
                    <span className="lab-badge" title={`${modLabs} interactive labs in this module`}>
                      <FlaskConical size={10} aria-hidden="true" />
                      {modLabs} {modLabs === 1 ? 'Lab' : 'Labs'}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className={`module-card__count module-card__count-btn ${modAllDone ? 'is-done' : ''}`}
                  onClick={() => onToggleModule(modLessonIds)}
                  title={modAllDone ? 'Click to unmark topic complete' : 'Click to mark entire topic complete'}
                  aria-label={modAllDone ? `Unmark ${mod.title} complete` : `Mark ${mod.title} complete`}
                >
                  <Check size={11} strokeWidth={2.6} aria-hidden="true" />
                  <span>{modDone}/{mod.lessons.length} done</span>
                </button>
              </div>

              <div>
                <h2 className="module-card__title">{mod.title}</h2>
                <p className="module-card__desc">{mod.description}</p>
              </div>

              <div className="module-card__lessons">
                {mod.lessons.map((lesson) => {
                  const isDone = doneSet.has(lesson.id);
                  const isLab = hasLessonLab(lesson);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      className="module-lesson-btn"
                      onClick={() => onSelectLesson(lesson.id)}
                    >
                      <span
                        role="checkbox"
                        aria-checked={isDone}
                        aria-label={isDone ? `Unmark ${lesson.shortTitle} complete` : `Mark ${lesson.shortTitle} complete`}
                        title={isDone ? 'Mark incomplete' : 'Mark complete'}
                        tabIndex={0}
                        className={`module-lesson-btn__check ${isDone ? 'is-done' : ''}`}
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
                        {isDone ? <Check size={10} strokeWidth={3} /> : null}
                      </span>
                      <span>{lesson.shortTitle}</span>
                      {isLab && (
                        <span className="lab-pill-mini" title="Interactive lab">
                          <FlaskConical size={9} aria-hidden="true" /> Lab
                        </span>
                      )}
                      <span className="module-lesson-btn__time">{lesson.duration}</span>
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>

      {course.plannedSyllabus && course.plannedSyllabus.length > 0 && (
        <section className="overview-roadmap" aria-label="Planned syllabus roadmap">
          <div className="roadmap__head" style={{ marginTop: 42, marginBottom: 16 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <BookOpen size={17} color="var(--accent-ink)" aria-hidden="true" />
              <h2 className="roadmap__title" style={{ fontSize: 21 }}>
                Planned Subtopics Roadmap
              </h2>
            </div>
            <span className="roadmap__meta">
              {course.plannedSyllabus.length} group{course.plannedSyllabus.length === 1 ? '' : 's'} ·{' '}
              {countPlannedTopics(course.plannedSyllabus)} subtopics
            </span>
          </div>

          <div className="overview-roadmap__grid">
            {course.plannedSyllabus.map((group) => {
              const groupIds = group.subtopics.map((topic) => `${course.id}::${group.id}::${topic}`);
              const groupDone = groupIds.filter((id) => doneSubSet.has(id)).length;
              const groupAllDone = groupIds.length > 0 && groupDone === groupIds.length;
              return (
                <article key={group.id} className="syllabus-group syllabus-group--card">
                  <div className="syllabus-group__head">
                    <h3 className="syllabus-group__title">{group.title}</h3>
                    <button
                      type="button"
                      className={`syllabus-group__count syllabus-group__count-btn ${groupAllDone ? 'is-done' : ''}`}
                      onClick={() => onToggleSubtopicGroup(groupIds)}
                      title={groupAllDone ? 'Unmark all subtopics in this group' : 'Mark all subtopics in this group complete'}
                    >
                      {groupDone}/{group.subtopics.length}
                    </button>
                  </div>
                  <div className="syllabus-chips">
                    {group.subtopics.map((topic) => {
                      const subId = `${course.id}::${group.id}::${topic}`;
                      const isSubDone = doneSubSet.has(subId);
                      return (
                        <button
                          key={subId}
                          type="button"
                          aria-pressed={isSubDone}
                          className={`syllabus-chip syllabus-chip--btn ${isSubDone ? 'is-done' : ''}`}
                          onClick={() => onToggleSubtopic(subId)}
                          title={isSubDone ? 'Click to unmark subtopic' : 'Click to mark subtopic complete'}
                        >
                          {isSubDone && <Check size={10} strokeWidth={3} aria-hidden="true" />}
                          <span>{topic}</span>
                        </button>
                      );
                    })}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
