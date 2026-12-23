import { ArrowRight, Award, BookOpen, Check, FlaskConical } from 'lucide-react';
import { countPlannedTopics } from '../data/courses/plannedSyllabus';
import { countModuleLabs, hasLessonLab } from '../utils/labMeta';
import type { Course } from '../types/course';
import { Footer } from './Footer';

interface CourseOverviewProps {
  course: Course;
  completedIds: string[];
  onSelectLesson: (lessonId: string) => void;
}

export function CourseOverview({
  course,
  completedIds,
  onSelectLesson,
}: CourseOverviewProps) {
  const doneSet = new Set(completedIds);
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
          const modDone = mod.lessons.filter((l) => doneSet.has(l.id)).length;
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
                <span className="module-card__count">
                  {modDone}/{mod.lessons.length} done
                </span>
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
                      <span className={`module-lesson-btn__check ${isDone ? 'is-done' : ''}`}>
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
            {course.plannedSyllabus.map((group) => (
              <article key={group.id} className="syllabus-group syllabus-group--card">
                <div className="syllabus-group__head">
                  <h3 className="syllabus-group__title">{group.title}</h3>
                  <span className="syllabus-group__count">{group.subtopics.length}</span>
                </div>
                <div className="syllabus-chips">
                  {group.subtopics.map((topic) => (
                    <span key={`${group.id}-${topic}`} className="syllabus-chip">
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
